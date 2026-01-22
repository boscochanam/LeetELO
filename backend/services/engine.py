from datetime import datetime, timezone
from typing import Dict, Any, Optional

XP_VALUES: Dict[str, int] = {
    "leetcode_easy": 20,
    "leetcode_medium": 50,
    "leetcode_hard": 150,
    "commit": 10
}

def calculate_xp(activity_type: str) -> int:
    """
    Calculate XP earned for a specific activity type.
    """
    return XP_VALUES.get(activity_type.lower(), 0)

def calculate_rank(rating: int) -> str:
    """
    Map LeetCode contest rating to an in-app rank tier.
    """
    # Elite compression: 2600+ is Radiant (Top 0.1% of LC)
    if rating < 1200:
        return "Iron 1"
    elif rating < 1300:
        return "Iron 2"
    elif rating < 1400:
        return "Iron 3"
    elif rating < 1480:
        return "Bronze 1"
    elif rating < 1560:
        return "Bronze 2"
    elif rating < 1640:
        return "Bronze 3"
    elif rating < 1720:
        return "Silver 1"
    elif rating < 1800:
        return "Silver 2"
    elif rating < 1880:
        return "Silver 3"
    elif rating < 1940:
        return "Gold 1"
    elif rating < 2000:
        return "Gold 2"
    elif rating < 2060:
        return "Gold 3"
    elif rating < 2120:
        return "Platinum 1"
    elif rating < 2180:
        return "Platinum 2"
    elif rating < 2240:
        return "Platinum 3"
    elif rating < 2300:
        return "Diamond 1"
    elif rating < 2360:
        return "Diamond 2"
    elif rating < 2420:
        return "Diamond 3"
    elif rating < 2460:
        return "Ascendant 1"
    elif rating < 2500:
        return "Ascendant 2"
    elif rating < 2540:
        return "Ascendant 3"
    elif rating < 2560:
        return "Immortal 1"
    elif rating < 2580:
        return "Immortal 2"
    elif rating < 2600:
        return "Immortal 3"
    else:
        return "Radiant"

def check_decay_risk(last_hard_or_commit: Optional[datetime]) -> bool:
    """
    Determine if a user is at risk of rank decay based on their last high-value activity.
    Returns True if more than 48 hours have passed.
    """
    if not last_hard_or_commit:
        return False
    
    # Use timezone-aware comparison
    now = datetime.now(timezone.utc)
    # Ensure last_hard_or_commit is timezone-aware if it's not
    if last_hard_or_commit.tzinfo is None:
        last_hard_or_commit = last_hard_or_commit.replace(tzinfo=timezone.utc)
        
    delta = now - last_hard_or_commit
    return delta.total_seconds() > 48 * 3600
