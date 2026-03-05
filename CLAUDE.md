# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal Link Dashboard — a browser new-tab page that organizes links into categories with full CRUD.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Flask 3.1 + SQLAlchemy + Flask-Migrate + Flasgger |
| Database | SQLite (`dashboard.db` dev, `:memory:` tests) |
| API Docs | Swagger UI at `/apidocs` |
| Frontend | Next.js 16 (App Router) + TypeScript + React 19 |
| UI | Bootstrap 5 + Radix UI |
| Design Pattern | Atomic Design (atoms → molecules → organisms) |
| Testing | pytest (backend), Jest 30 + React Testing Library (frontend) |

## Git Workflow

- Main branch: `master`
- Development branch: `develop`
- Work on `develop` and merge to `master` when ready.

## Common Commands

### Backend (port 5000)
```bash
cd backend && source venv/bin/activate
pytest -v                    # Run all 21 backend tests
python run.py                # Start dev server on :5000
flask --app app db migrate -m "msg"  # Create migration
flask --app app db upgrade           # Apply migrations
```

### Frontend (port 3000)
```bash
cd frontend
npx jest                     # Run all 26 frontend tests
npm run dev                  # Start dev server on :3000
npm run build                # Production build
npm run lint                 # ESLint
```

## Project Structure

```
ai-bootcamp-w1/
├── backend/
│   ├── app/
│   │   ├── __init__.py        # App factory (create_app)
│   │   ├── config.py          # Dev/Test/Prod configs
│   │   ├── extensions.py      # db, migrate singletons
│   │   ├── models/
│   │   │   ├── category.py    # Category model
│   │   │   └── link.py        # Link model
│   │   └── routes/
│   │       ├── categories.py  # /api/categories endpoints
│   │       └── links.py       # /api/links endpoints
│   ├── tests/
│   │   ├── conftest.py        # Fixtures: app, client, db_session
│   │   ├── test_models.py     # 6 model tests
│   │   ├── test_categories.py # 7 category route tests
│   │   └── test_links.py      # 8 link route tests
│   ├── migrations/            # Flask-Migrate (Alembic)
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx     # Root layout
│   │   │   ├── page.tsx       # Dashboard page
│   │   │   └── globals.css    # Bootstrap import + custom overrides
│   │   ├── components/
│   │   │   ├── ui/            # Bootstrap-styled primitives (button, card, dialog, input, label, select, badge)
│   │   │   ├── atoms/         # LinkItem, CategoryBadge, DeleteButton
│   │   │   ├── molecules/     # LinkCard, LinkForm, CategoryForm
│   │   │   └── organisms/     # CategoryGroup, Dashboard
│   │   ├── lib/
│   │   │   ├── api.ts         # Fetch wrapper (7 functions)
│   │   │   ├── types.ts       # Category, Link interfaces
│   │   │   └── utils.ts       # cn() utility (clsx only, no tailwind-merge)
│   │   └── hooks/
│   │       └── useCategories.ts  # State management hook
│   ├── __tests__/             # Mirrors src/components structure
│   ├── jest.config.ts
│   └── jest.setup.ts
└── CLAUDE.md
```

## Database Models

**Category** (`categories` table):
- `id` (PK), `name` (unique, 100 chars), `position` (int), `created_at` (datetime UTC)
- Has-many Links with `cascade="all, delete-orphan"`

**Link** (`links` table):
- `id` (PK), `name` (200 chars), `url` (2048 chars), `category_id` (FK → categories.id), `position` (int), `created_at` (datetime UTC)

## API Endpoints

| Method | Path | Description | Errors |
|--------|------|-------------|--------|
| GET | `/api/categories` | List all categories with nested links | — |
| POST | `/api/categories` | Create category `{name}` | 400 missing name, 409 duplicate |
| DELETE | `/api/categories/<id>` | Delete category + its links | 404 |
| GET | `/api/links` | List links (optional `?category_id=N`) | — |
| POST | `/api/links` | Create link `{name, url, category_id}` | 400 missing fields, 404 bad category |
| PUT | `/api/links/<id>` | Update link (partial: name, url, position) | 404 |
| DELETE | `/api/links/<id>` | Delete link | 404 |

All errors return `{"error": "message"}`. CORS enabled for `localhost:3000`.

## Architecture Notes

- Backend uses app factory pattern (`create_app(config_name)`)
- Frontend API base URL configurable via `NEXT_PUBLIC_API_URL` env var (defaults to `http://localhost:5000`)
- `useCategories` hook handles all CRUD state with automatic refresh after mutations
- Dashboard uses Bootstrap's `row`/`col` grid: `col-12` → `col-md-6` → `col-lg-4` → `col-xl-3`
- UI components use `class-variance-authority` (CVA) for variant styling with Bootstrap classes
- Jest uses a CSS mock (`__mocks__/styleMock.js`) to handle Bootstrap CSS imports
- Tests import `@testing-library/jest-dom` directly in each test file
