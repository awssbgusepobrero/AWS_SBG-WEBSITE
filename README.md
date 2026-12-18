# AWS SBG Aquila: Official Website

Main website for **AWS Student Builder Group Aquila**: https://awssbgaquila.cloud

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS · Vercel · Supabase (Postgres, Auth, Storage) · GitHub Actions

## Quick start

```bash
npm ci
cp .env.example .env.local   # optional in Milestone 3 (no page needs Supabase yet)
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types + `tsc --noEmit` |
| `npm run build` | Production build (also validates all content) |

## Project structure

```
src/
  app/
    (public)/        Home, About, Events, Team, Partners, Join      → UI team
    (legal)/         Privacy Policy, Terms & Conditions             → Backend team
    sitemap.ts, robots.ts, not-found.tsx
  components/        site-header, site-footer, external-anchor
  content/           events.json, team.json, partners.json, posts.json + index.ts (data layer)
  lib/
    links.ts         ALL external links (Builder Center, Linktree, Mini-LMS, Ops Google Form)
    schemas.ts       Zod schemas for content
    server/          Server-only code (Supabase clients). Never import from client components.
supabase/migrations/ Database schema + Row Level Security
.github/             CI, CodeQL, Dependabot, CODEOWNERS, PR template
```

## How to update content (no code needed)

- **Add an event:** add an object to `src/content/events.json`.
- **Add a team member:** add to `src/content/team.json` (`section` + optional `track`). Only add people who agreed to be shown (`consentToPublish: true`).
- **Change a link** (e.g. new Google Form): edit `src/lib/links.ts`.

If an entry is invalid, `npm run build` fails and tells you which one and why.

> UI devs: import data from `@/content` (`getEvents()`, `getTeamGrouped()`, `getPartners()`, `getLatestPosts()`), never from the JSON files directly.

## Workflow

1. Branch from `main`: `feat/events-page`, `fix/navbar-mobile`, …
2. Open a PR → CI runs lint, typecheck, audit, secret scan, build, CodeQL → Vercel posts a preview link.
3. At least 1 review (Code Owners for backend/config paths) → squash merge → auto-deploys to production.

## Security

See [SECURITY.md](./SECURITY.md). Highlights: security headers in `next.config.ts`, RLS on every Supabase table,
service-role key server-only, secrets only in Vercel env vars (never in git).

## Disclaimer

AWS Student Builder Group Aquila is a student-led community and is not an official part of, nor endorsed by, Amazon Web Services.
