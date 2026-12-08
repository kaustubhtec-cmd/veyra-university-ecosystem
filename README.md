# VEYRA University of Engineering & Technology

> **"Think Beyond. Engineer the Future."**

A complete, full-stack digital university ecosystem built with **React 19 + TypeScript + Tailwind CSS + Recharts** and **Express 5 + Node SQLite / PostgreSQL (Supabase) + JWT RBAC**.

## Key Features

- **Luxury Black-and-Gold Design System**: Cinematic campus hero, custom VEYRA crest, video showcase player, 360° Campus Virtual Tour, and `Ctrl+K` Global Search.
- **17 Dedicated Engineering Branch Pages** (`/departments/:slug`): Complete A–J sections including Vision/Mission, interactive 8-semester syllabus tabs, downloadable syllabi, labs, faculty, projects, careers, branch placements, news, and enquiry forms.
- **Faculty Directory & Profiles** (`/academics/faculty`): Searchable/filterable directory with individual 15-point profiles, publications, patents, and dual video players.
- **Placement & Career Portal** (`/placements`): Interactive Recharts comparisons, 17-branch placement matrix, Company Directory & detail pages, internships, CDC, alumni, and downloadable reports.
- **Role-Based Portals & CMS**:
  - **Student Portal** (`/student/*` — 18 routes)
  - **Faculty Portal** (`/faculty/*` — 13 routes)
  - **Admin Control Panel** (`/admin/*` — 17 routes with account approval workflow & Audit Logs)

## Local Quick Start

```bash
npm run install:all
npm run build
npm start
```

Open **http://localhost:3000**

## Demo Credentials

| Role | Email / ID | Password | Portal |
|------|-----------|----------|--------|
| Admin | `admin@veyra.edu` | `Admin@1234` | `/admin/login` |
| Faculty | `faculty@veyra.edu` | `Faculty@1234` | `/faculty/login` |
| Student | `student@veyra.edu` | `Student@1234` | `/student/login` |

## Full-Stack Cloud Deployment

> **Note on GitHub Pages:** GitHub Pages only serves static files and cannot run the Express API or database. To deploy the **full working platform** (backend + database + logins), push this repo to GitHub and deploy using the included `render.yaml` on **Render** (free tier) or **Railway**.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for PostgreSQL / Supabase setup.
