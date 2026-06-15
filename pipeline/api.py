from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from models.database import SessionLocal, Story, Keyword, DailyStats
from sqlalchemy import desc, func
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="TrendPulse API", version="0.1.0")

CLIENT_URL = os.getenv("CLIENT_URL", "http://localhost:5173")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[CLIENT_URL, "http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}


@app.get("/api/keywords")
def get_keywords(limit: int = Query(20, ge=1, le=50), days: int = Query(7, ge=1, le=30)):
    db = SessionLocal()
    try:
        since = (datetime.utcnow() - timedelta(days=days)).strftime("%Y-%m-%d")
        keywords = (
            db.query(Keyword.word, func.sum(Keyword.count).label("total"))
            .filter(Keyword.date >= since)
            .group_by(Keyword.word)
            .order_by(desc("total"))
            .limit(limit)
            .all()
        )
        return {"data": [{"word": k.word, "count": int(k.total)} for k in keywords]}
    finally:
        db.close()


@app.get("/api/domains")
def get_domains(limit: int = Query(10, ge=1, le=20)):
    db = SessionLocal()
    try:
        domains = (
            db.query(Story.domain, func.count(Story.id).label("count"))
            .filter(Story.domain.isnot(None))
            .group_by(Story.domain)
            .order_by(desc("count"))
            .limit(limit)
            .all()
        )
        return {"data": [{"domain": d.domain, "count": int(d.count)} for d in domains]}
    finally:
        db.close()


@app.get("/api/stats")
def get_stats():
    db = SessionLocal()
    try:
        stats = db.query(DailyStats).order_by(desc(DailyStats.date)).limit(30).all()
        return {
            "data": [
                {
                    "date": s.date,
                    "total_stories": s.total_stories,
                    "avg_score": s.avg_score,
                    "top_domain": s.top_domain,
                    "top_keyword": s.top_keyword,
                }
                for s in reversed(stats)
            ]
        }
    finally:
        db.close()


@app.get("/api/stories")
def get_stories(limit: int = Query(20, ge=1, le=50)):
    db = SessionLocal()
    try:
        stories = db.query(Story).order_by(desc(Story.score)).limit(limit).all()
        return {
            "data": [
                {
                    "id": s.id,
                    "title": s.title,
                    "url": s.html_url if hasattr(s, 'html_url') else f"https://news.ycombinator.com/item?id={s.hn_id}",
                    "domain": s.domain,
                    "score": s.score,
                    "comments": s.comments,
                    "author": s.author,
                    "story_type": s.story_type,
                    "fetched_at": s.fetched_at.isoformat() if s.fetched_at else None,
                }
                for s in stories
            ]
        }
    finally:
        db.close()
