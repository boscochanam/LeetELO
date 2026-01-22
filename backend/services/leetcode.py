import httpx
import logging
from typing import Dict, Any, Optional, List

logger = logging.getLogger(__name__)

LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql"

USER_PUBLIC_PROFILE_QUERY = """
query userPublicProfile($username: String!) {
  matchedUser(username: $username) {
    username
    githubUrl
    profile {
      ranking
    }
    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
  userContestRanking(username: $username) {
    rating
    globalRanking
  }
}
"""

RECENT_SUBMISSION_QUERY = """
query recentSubmissionList($username: String!, $limit: Int) {
  recentSubmissionList(username: $username, limit: $limit) {
    title
    titleSlug
    timestamp
    statusDisplay
    lang
  }
}
"""

QUESTION_DIFFICULTY_QUERY = """
query questionDifficulty($titleSlug: String!) {
  question(titleSlug: $titleSlug) {
    difficulty
  }
}
"""



class LeetCodeService:
    def __init__(self):
        self.client = httpx.AsyncClient()

    async def get_user_stats(self, username: str) -> Optional[Dict[str, Any]]:
        try:
            response = await self.client.post(
                LEETCODE_GRAPHQL_URL,
                json={
                    "query": USER_PUBLIC_PROFILE_QUERY,
                    "variables": {"username": username}
                }
            )
            response.raise_for_status()
            data = response.json()
            if "errors" in data:
                return None
            return data["data"]
        except Exception as e:
            logger.error(f"Error fetching LeetCode stats for {username}: {e}")
            return None

    async def get_recent_submissions(self, username: str, limit: int = 20) -> Optional[List[Dict[str, Any]]]:
        try:
            response = await self.client.post(
                LEETCODE_GRAPHQL_URL,
                json={
                    "query": RECENT_SUBMISSION_QUERY,
                    "variables": {"username": username, "limit": limit}
                }
            )
            response.raise_for_status()
            data = response.json()
            if "errors" in data:
                return None
            return data["data"]["recentSubmissionList"]
        except Exception as e:
            logger.error(f"Error fetching recent submissions for {username}: {e}")
            return None

    async def get_question_difficulty(self, title_slug: str) -> Optional[str]:
        try:
            response = await self.client.post(
                LEETCODE_GRAPHQL_URL,
                json={
                    "query": QUESTION_DIFFICULTY_QUERY,
                    "variables": {"titleSlug": title_slug}
                }
            )
            response.raise_for_status()
            data = response.json()
            if "errors" in data or not data["data"]["question"]:
                return "Medium" # Default fallback
            return data["data"]["question"]["difficulty"]
        except Exception as e:
            logger.error(f"Error fetching question difficulty for {title_slug}: {e}")
            return "Medium"

    async def get_user_calendar(self, username: str) -> Optional[Dict[str, Any]]:
        calendar_query = """
        query userCalendar($username: String!) {
          matchedUser(username: $username) {
            userCalendar {
              submissionCalendar
            }
          }
        }
        """
        try:
            response = await self.client.post(
                LEETCODE_GRAPHQL_URL,
                json={
                    "query": calendar_query,
                    "variables": {"username": username}
                }
            )
            response.raise_for_status()
            data = response.json()
            if "errors" in data or not data["data"]["matchedUser"]:
                return None
            return data["data"]["matchedUser"]["userCalendar"]
        except Exception as e:
            logger.error(f"Error fetching LeetCode calendar for {username}: {e}")
            return None

    async def close(self):
        await self.client.aclose()
        logger.info("LeetCode client closed.")

leetcode_service = LeetCodeService()

def get_leetcode_service():
    return leetcode_service
