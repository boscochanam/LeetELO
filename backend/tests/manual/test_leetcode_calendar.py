import httpx
import asyncio
import json

LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql"
CALENDAR_QUERY = """
query userCalendar($username: String!, $year: Int) {
  matchedUser(username: $username) {
    userCalendar(year: $year) {
      activeYears
      streak
      totalActiveDays
      dccBadges {
        timestamp
        badge {
          name
          icon
        }
      }
      submissionCalendar
    }
  }
}
"""

async def test():
    async with httpx.AsyncClient() as client:
        response = await client.post(
            LEETCODE_GRAPHQL_URL,
            json={
                "query": CALENDAR_QUERY,
                "variables": {"username": "boscochanam"}
            }
        )
        print(json.dumps(response.json(), indent=2))

if __name__ == "__main__":
    asyncio.run(test())
