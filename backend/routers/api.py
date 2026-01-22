from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone
from sqlalchemy import func
from database.local_db import get_db, UserStats, ActivityLog
from services.leetcode import leetcode_service
from services.github import github_service
from services.engine import calculate_xp, calculate_rank, check_decay_risk
from models.schemas import SyncResponse
import json
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/users", response_model=Dict[str, Any])
async def create_user(username: str, db: Session = Depends(get_db)):
    # Check if user already exists
    user = db.query(UserStats).filter(UserStats.username == username).first()
    if user:
        return {
            "id": user.id,
            "username": user.username,
            "current_rank": user.current_rank,
            "total_xp": user.total_xp,
            "lc_rating": user.lc_rating,
            "global_rank": user.lc_global_rank,
            "github_url": user.github_url,
            "last_activity": user.last_activity.isoformat() if user.last_activity else None,
            "created_at": user.created_at.isoformat()
        }
    
    # Create new user
    new_user = UserStats(
        username=username,
        current_rank="Iron",
        total_xp=0,
        created_at=datetime.now(timezone.utc)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {
        "id": new_user.id,
        "username": new_user.username,
        "current_rank": new_user.current_rank,
        "total_xp": new_user.total_xp,
        "lc_rating": new_user.lc_rating,
        "global_rank": None,
        "github_url": new_user.github_url,
        "last_activity": None,
        "created_at": new_user.created_at.isoformat()
    }

@router.get("/users/{username}/stats")
async def get_user_stats(username: str, db: Session = Depends(get_db)):
    user = db.query(UserStats).filter(UserStats.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check for decay risk
    rank_at_risk = False
    if user.last_activity:
        rank_at_risk = check_decay_risk(user.last_activity)
    
    # Prioritize real LeetCode global rank, fallback to internal rank if not top-tier
    display_rank = user.lc_global_rank
    if not display_rank:
        if user.lc_rating is not None:
            internal_rank = db.query(func.count(UserStats.id))\
                .filter(UserStats.lc_rating > user.lc_rating)\
                .scalar() + 1
            if internal_rank <= 1000:
                display_rank = internal_rank
    
    return {
        "id": user.id,
        "username": user.username,
        "current_rank": user.current_rank,
        "total_xp": user.total_xp,
        "lc_rating": user.lc_rating,
        "global_rank": display_rank,
        "github_url": user.github_url,
        "last_activity": user.last_activity.isoformat() if user.last_activity else None,
        "rank_at_risk": rank_at_risk,
    }

@router.get("/leaderboard")
async def get_leaderboard(db: Session = Depends(get_db)):
    """Get top 1000 users by LC rating"""
    users = db.query(UserStats)\
        .filter(UserStats.lc_rating != None)\
        .order_by(UserStats.lc_rating.desc())\
        .limit(1000)\
        .all()
    
    return [
        {
            "rank": idx + 1,  # 1-indexed global rank
            "username": u.username,
            "lc_rating": u.lc_rating,
            "current_rank": u.current_rank
        }
        for idx, u in enumerate(users)
    ]

@router.post("/activity/sync", response_model=SyncResponse)
async def sync_activity(username: str, db: Session = Depends(get_db)):
    # 1. Fetch user from DB
    user = db.query(UserStats).filter(UserStats.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # 2. Fetch from LeetCode
    lc_stats = await leetcode_service.get_user_stats(username)
    if not lc_stats:
        raise HTTPException(status_code=500, detail="Failed to fetch LeetCode stats")
    
    # Update GitHub URL if found
    github_url = lc_stats.get("matchedUser", {}).get("githubUrl")
    if github_url:
        user.github_url = github_url

    submissions = await leetcode_service.get_recent_submissions(username)
    if not submissions:
        submissions = []
    
    xp_gained = 0
    synced_count = 0
    
    for sub in submissions:
        if sub["statusDisplay"] == "Accepted":
            # Check if this title is already synced for this user at this timestamp
            ts = datetime.fromtimestamp(int(sub["timestamp"]), timezone.utc)
            existing = db.query(ActivityLog).filter(
                ActivityLog.user_id == user.id,
                ActivityLog.problem_title == sub["title"],
                ActivityLog.timestamp == ts.replace(tzinfo=None) # SQLite stores naive
            ).first()
            
            if existing:
                continue

            # Fetch actual difficulty for this problem
            difficulty = await leetcode_service.get_question_difficulty(sub["titleSlug"])
            if not difficulty:
                difficulty = "Medium"
                
            points = calculate_xp(f"leetcode_{difficulty.lower()}")
            xp_gained += points
            synced_count += 1
            
            # Log activity
            new_log = ActivityLog(
                user_id=user.id,
                activity_type=f"leetcode_{difficulty.lower()}",
                points_earned=points,
                problem_title=sub["title"],
                difficulty=difficulty,
                timestamp=ts.replace(tzinfo=None)
            )
            db.add(new_log)

    # 4. Update user stats
    user.total_xp += xp_gained
    ranking_info = lc_stats.get("userContestRanking", {})
    lc_rating = ranking_info.get("rating", 0) if ranking_info else 0
    
    # Prioritize the contest global ranking as clarified by the user
    lc_global_rank = ranking_info.get("globalRanking") if ranking_info else None
    
    user.lc_rating = lc_rating
    user.lc_global_rank = lc_global_rank
    user.current_rank = calculate_rank(lc_rating)
    user.last_activity = datetime.now(timezone.utc).replace(tzinfo=None)
    
    db.commit()
    db.refresh(user)
    
    return SyncResponse(
        username=username,
        xp_gained=xp_gained,
        new_total_xp=user.total_xp,
        new_rank=user.current_rank,
        activities_synced=synced_count
    )

@router.get("/activity/feed/{username}")
async def get_activity_feed(username: str, db: Session = Depends(get_db)):
    user = db.query(UserStats).filter(UserStats.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    activities = db.query(ActivityLog).filter(ActivityLog.user_id == user.id).order_by(ActivityLog.timestamp.desc()).limit(10).all()
    
    return [
        {
            "id": str(a.id),
            "type": a.activity_type,
            "title": a.problem_title,
            "xp": a.points_earned,
            "timestamp": a.timestamp.isoformat() + "Z"
        } for a in activities
    ]

@router.get("/users/{username}/heatmap")
async def get_heatmap_data(username: str, db: Session = Depends(get_db)):
    user = db.query(UserStats).filter(UserStats.username == username).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 1. Get LeetCode Heatmap
    lc_calendar = await leetcode_service.get_user_calendar(username)
    lc_data = {}
    if lc_calendar and lc_calendar.get("submissionCalendar"):
        try:
            raw_cal = json.loads(lc_calendar["submissionCalendar"])
            for ts, count in raw_cal.items():
                # LeetCode timestamps are in seconds
                date_str = datetime.fromtimestamp(int(ts), timezone.utc).strftime('%Y-%m-%d')
                lc_data[date_str] = count
        except Exception as e:
            logger.error(f"Error parsing LC calendar for {username}: {e}")

    # 2. Get GitHub Heatmap
    github_data = []
    if user.github_url:
        try:
            github_username = user.github_url.split('/')[-1]
            github_data = await github_service.get_contributions(github_username)
        except Exception as e:
            logger.error(f"Error fetching GitHub contributions for {username}: {e}")

    return {
        "leetcode": lc_data,
        "github": github_data
    }

