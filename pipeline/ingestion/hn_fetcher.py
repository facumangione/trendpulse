import httpx
import asyncio
from datetime import datetime
from urllib.parse import urlparse
import os
from dotenv import load_dotenv

load_dotenv()

HN_API = "https://hacker-news.firebaseio.com/v0"
FETCH_LIMIT = int(os.getenv("FETCH_LIMIT", 100))


async def fetch_item(client: httpx.AsyncClient, item_id: int) -> dict | None:
    try:
        response = await client.get(f"{HN_API}/item/{item_id}.json", timeout=10.0)
        if response.status_code == 200:
            return response.json()
    except Exception:
        pass
    return None


async def fetch_top_stories() -> list[dict]:
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{HN_API}/topstories.json", timeout=15.0)
        response.raise_for_status()
        story_ids = response.json()[:FETCH_LIMIT]

        tasks = [fetch_item(client, sid) for sid in story_ids]
        items = await asyncio.gather(*tasks)

    stories = []
    for item in items:
        if item and item.get("type") in ("story", "job", "ask", "show"):
            domain = None
            if item.get("url"):
                try:
                    parsed = urlparse(item["url"])
                    domain = parsed.netloc.replace("www.", "")
                except Exception:
                    pass

            stories.append({
                "hn_id": item["id"],
                "title": item.get("title", ""),
                "url": item.get("url"),
                "domain": domain,
                "score": item.get("score", 0),
                "comments": item.get("descendants", 0),
                "author": item.get("by"),
                "story_type": item.get("type", "story"),
                "created_at": datetime.fromtimestamp(item["time"]) if item.get("time") else None,
                "fetched_at": datetime.utcnow(),
            })

    print(f"✅ Fetched {len(stories)} stories from HackerNews")
    return stories
