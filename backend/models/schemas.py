from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ActivityBase(BaseModel):
    activity_type: str
    points_earned: int
    difficulty: Optional[str] = None
    problem_title: Optional[str] = None

class UserStats(BaseModel):
    username: str
    current_rank: str = "Iron"
    total_xp: int = 0
    lc_rating: Optional[int] = None
    github_url: Optional[str] = None
    last_activity: Optional[datetime] = None

class SyncResponse(BaseModel):
    username: str
    xp_gained: int
    new_total_xp: int
    new_rank: str
    activities_synced: int
