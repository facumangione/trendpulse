# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-06-14

### Added
- Project scaffolding: pipeline/ and dashboard/ structure
- HackerNews ingestion module fetching top 100 stories asynchronously
- Pandas processing: keyword extraction, domain aggregation, daily stats
- SQLAlchemy models: stories, keywords, daily_stats
- Prefect pipeline flow with fetch, process, and load tasks
- FastAPI server with endpoints: /keywords, /domains, /stats, /stories
- React dashboard with Recharts: keywords bar chart, domains pie chart, activity line chart
- Zustand store for dashboard state with auto-refresh every 5 minutes
- Summary cards: total stories, avg score, top keyword, top source
- Top stories list with score, domain, and author
