# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal Link Dashboard — a browser new-tab page that organizes links into categories with full CRUD.

## Tech Stack

- **Backend**: Flask + SQLAlchemy + Flask-Migrate + Flasgger (port 5000)
- **Frontend**: Next.js (App Router) + TypeScript + shadcn/ui + Tailwind CSS (port 3000)
- **Database**: SQLite (`dashboard.db` for dev, `:memory:` for tests)
- **Design Pattern**: Atomic Design (atoms → molecules → organisms)

## Common Commands

### Backend
```bash
cd backend && source venv/bin/activate
pytest -v                    # Run all 21 backend tests
python run.py                # Start dev server on :5000
```

### Frontend
```bash
cd frontend
npm test                     # Run all frontend tests (Jest + RTL)
npm run dev                  # Start dev server on :3000
```

## Git Workflow

- Main branch: `master`
- Development branch: `develop`
- Work on `develop` and merge to `master` when ready.

## Project Structure

- `backend/app/` — Flask app factory, models (Category, Link), routes, config
- `backend/tests/` — pytest tests for models and routes
- `frontend/src/components/` — Atomic Design: `atoms/`, `molecules/`, `organisms/`, `ui/` (shadcn)
- `frontend/src/lib/` — API client (`api.ts`) and TypeScript types (`types.ts`)
- `frontend/src/hooks/` — React hooks (`useCategories.ts`)
