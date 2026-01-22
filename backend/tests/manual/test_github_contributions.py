import httpx
import asyncio
import re

async def test():
    username = "boscochanam"
    url = f"https://github.com/users/{username}/contributions"
    async with httpx.AsyncClient() as client:
        response = await client.get(url)
        # Look for the calendar data in the response
        # GitHub renders the contributions as an SVG or in a grid
        # We can look for <td class="ContributionCalendar-day" data-date="2024-01-22" data-level="1">
        days = re.findall(r'data-date="(\d{4}-\d{2}-\d{2})".*?data-level="(\d+)"', response.text)
        print(f"Found {len(days)} days of contributions.")
        if days:
            print(f"First 5: {days[:5]}")

if __name__ == "__main__":
    asyncio.run(test())
