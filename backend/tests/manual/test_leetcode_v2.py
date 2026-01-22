import httpx
import asyncio
import json

LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql"
USER_PUBLIC_PROFILE_QUERY = """
query userPublicProfile($username: String!) {
  matchedUser(username: $username) {
    username
    githubUrl
    twitterUrl
    profile {
      websites
      skillTags
    }
  }
}
"""

async def test():
    async with httpx.AsyncClient() as client:
        response = await client.post(
            LEETCODE_GRAPHQL_URL,
            json={
                "query": USER_PUBLIC_PROFILE_QUERY,
                "variables": {"username": "boscochanam"}
            }
        )
        print(json.dumps(response.json(), indent=2))

if __name__ == "__main__":
    asyncio.run(test())
