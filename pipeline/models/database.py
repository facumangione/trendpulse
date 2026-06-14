from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text, Float
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/trendpulse_db")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()


class Story(Base):
    __tablename__ = "stories"

    id = Column(Integer, primary_key=True)
    hn_id = Column(Integer, unique=True, nullable=False)
    title = Column(String(500), nullable=False)
    url = Column(Text, nullable=True)
    domain = Column(String(255), nullable=True)
    score = Column(Integer, default=0)
    comments = Column(Integer, default=0)
    author = Column(String(255), nullable=True)
    story_type = Column(String(50), default="story")
    fetched_at = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, nullable=True)


class Keyword(Base):
    __tablename__ = "keywords"

    id = Column(Integer, primary_key=True)
    word = Column(String(100), nullable=False)
    count = Column(Integer, default=1)
    date = Column(String(10), nullable=False)  # YYYY-MM-DD
    updated_at = Column(DateTime, default=datetime.utcnow)


class DailyStats(Base):
    __tablename__ = "daily_stats"

    id = Column(Integer, primary_key=True)
    date = Column(String(10), unique=True, nullable=False)
    total_stories = Column(Integer, default=0)
    avg_score = Column(Float, default=0.0)
    top_domain = Column(String(255), nullable=True)
    top_keyword = Column(String(100), nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow)


def init_db():
    Base.metadata.create_all(engine)
    print("✅ Database tables created")


if __name__ == "__main__":
    init_db()
