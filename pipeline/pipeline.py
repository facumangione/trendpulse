import asyncio
from ingestion.hn_fetcher import fetch_top_stories
from processing.transformer import process_stories
from models.database import SessionLocal, Story, Keyword, DailyStats, init_db
from datetime import datetime


def load_to_database(data: dict) -> None:
    if not data:
        return

    db = SessionLocal()
    try:
        for story_data in data.get("stories", []):
            existing = db.query(Story).filter_by(hn_id=story_data["hn_id"]).first()
            if existing:
                existing.score = story_data["score"]
                existing.comments = story_data["comments"]
            else:
                db.add(Story(**story_data))

        for kw in data.get("keywords", []):
            existing = db.query(Keyword).filter_by(
                word=kw["word"], date=kw["date"]
            ).first()
            if existing:
                existing.count = kw["count"]
                existing.updated_at = datetime.utcnow()
            else:
                db.add(Keyword(**kw))

        stats = data.get("daily_stats")
        if stats:
            existing = db.query(DailyStats).filter_by(date=stats["date"]).first()
            if existing:
                existing.total_stories = stats["total_stories"]
                existing.avg_score = stats["avg_score"]
                existing.top_domain = stats["top_domain"]
                existing.top_keyword = stats["top_keyword"]
                existing.updated_at = datetime.utcnow()
            else:
                db.add(DailyStats(**stats))

        db.commit()
        print(f"✅ Loaded {len(data.get('stories', []))} stories to database")
    except Exception as e:
        db.rollback()
        raise e
    finally:
        db.close()


def run_pipeline():
    print("🚀 Starting TrendPulse pipeline...")
    init_db()
    stories = asyncio.run(fetch_top_stories())
    data = process_stories(stories)
    load_to_database(data)
    print("✅ Pipeline completed successfully")


if __name__ == "__main__":
    run_pipeline()