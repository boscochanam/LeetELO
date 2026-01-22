import httpx
import re
import logging
from typing import Dict, List, Optional, Any
from datetime import datetime

logger = logging.getLogger(__name__)

class GitHubService:
    def __init__(self):
        self.client = httpx.AsyncClient()

    async def get_contributions(self, username: str) -> List[Dict[str, Any]]:
        try:
            url = f"https://github.com/users/{username}/contributions"
            response = await self.client.get(url)
            response.raise_for_status()
            
            # Scrape contribution data using regex
            # Format: data-date="2024-01-22" data-level="1"
            matches = re.findall(r'data-date="(\d{4}-\d{2}-\d{2})".*?data-level="(\d+)"', response.text)
            
            contributions = []
            for date_str, level in matches:
                contributions.append({
                    "date": date_str,
                    "count": int(level) # Level 0-4
                })
            
            return contributions
        except Exception as e:
            logger.error(f"Error scraping GitHub contributions for {username}: {e}")
            return []

    async def close(self):
        await self.client.aclose()
        logger.info("GitHub client closed.")

github_service = GitHubService()

def get_github_service():
    return github_service
