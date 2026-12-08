# VEYRA University of Engineering & Technology — Deployment & Architecture Guide

## Architecture Overview

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router v7 + Recharts (`client/`)
- **Backend**: Express 5 REST API + JWT HTTP-only Cookie Auth + Scrypt Password Hashing + Role-Based Access Control + Multer Media Uploads + Administrative Audit Logging (`server/`)
- **Database**:
  - **Local Zero-Config**: Built-in Node SQLite (`server/data/veyra.db`) auto-seeded with all 17 engineering branches, 17 faculty profiles, 8 demonstration recruiters, internships, research projects, events, notices, interviews, and RBAC accounts.
  - **Production PostgreSQL / Supabase**: Complete 24-table relational SQL schema provided in `database/schema.postgres.sql`.

---

## Quick Start (Local Unified Mode)

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```
2. **Build the frontend**:
   ```bash
   npm run build
   ```
3. **Start the unified full-stack server** (serves both `/api/*` and the React app at `http://localhost:3000`):
   ```bash
   npm start
   ```

### Development Mode (Hot Reload)
Run in two terminals:
```bash
npm run dev:server   # API at http://localhost:3000
npm run dev:client   # Vite dev server at http://localhost:5173 (proxies /api & /uploads)
```

---

## Demo Portal Credentials (Prototype)

| Role | Email / ID | Password | Portal URL |
|------|-----------|----------|------------|
| **Administrator** | `admin@veyra.edu` | `Admin@1234` | `/admin/login` |
| **Faculty (Demo)** | `faculty@veyra.edu` | `Faculty@1234` | `/faculty/login` |
| **Student (Demo)** | `student@veyra.edu` or `VEY-2024-CSE-0142` | `Student@1234` | `/student/login` |

> **Institutional Security Gate**: Newly registered student and faculty accounts are created with `status = 'pending_approval'`. Sign in to `/admin/login` → **Approvals & Users** to approve or reject them.

---

## Deploying to Production (PostgreSQL / Supabase + Render / Railway / VPS)

1. Create a PostgreSQL database (Supabase, Neon, or RDS).
2. Run `database/schema.postgres.sql` against your database.
3. Configure environment variables (see `.env.example`):
   - `NODE_ENV=production`
   - `PORT=3000`
   - `JWT_SECRET=<strong-random-64-char-secret>`
   - `DATABASE_URL=<postgres-connection-string>`
   - `CORS_ORIGIN=https://your-university-domain.edu`
4. Run `npm run install:all && npm run build && npm start`.
5. Replace all prototype demonstration faculty profiles, demo companies, and placeholder statistics with verified institutional records via `/admin/dashboard`.
