# TrendPulse

A real-time news trend analysis pipeline. Ingests top stories from HackerNews, processes them with Pandas, stores results in PostgreSQL, and visualizes trends in a live dashboard.

> 🚧 **Active development** — see [CHANGELOG](./CHANGELOG.md) for progress.

---

## Features

- **Automated pipeline** — Fetches top 100 HackerNews stories on schedule with Prefect
- **Keyword extraction** — Identifies trending topics from story titles
- **Source analysis** — Tracks most active domains
- **Live dashboard** — Charts for keywords, sources, and daily activity
- **REST API** — FastAPI endpoints to serve processed data

---

## Tech Stack

| Layer | Technology |
|---|---|
| Ingestion | Python, httpx, HackerNews API |
| Processing | Pandas |
| Orchestration | Prefect |
| Storage | PostgreSQL, SQLAlchemy |
| API | FastAPI |
| Dashboard | React 18, TypeScript, Vite, Tailwind, Recharts |

---

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 20+
- PostgreSQL

### Pipeline setup

```bash
cd pipeline
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your DATABASE_URL

# Initialize database
python models/database.py

# Run pipeline once
python pipeline.py

# Start API server
uvicorn api:app --reload --port 8000
```

### Dashboard setup

```bash
cd dashboard
npm install
cp .env.example .env
npm run dev
```

---

## Project Structure

```
trendpulse/
├── pipeline/
│   ├── ingestion/       # HackerNews fetcher
│   ├── processing/      # Pandas transformations
│   ├── models/          # SQLAlchemy models
│   ├── pipeline.py      # Prefect flow
│   └── api.py           # FastAPI server
└── dashboard/           # React app
    └── src/
        ├── components/  # Charts
        ├── pages/       # Dashboard page
        └── store/       # Zustand state
```

---

## License

MIT
