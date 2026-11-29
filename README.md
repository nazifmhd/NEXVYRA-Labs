# NEXVYRA Labs — corporate website

Engineering Intelligence. Building Tomorrow.

Built to the *Website Master Development Blueprint v2.0*: Next.js (App Router) + React + TypeScript + Tailwind CSS v4.

**Going live?** Follow [LAUNCH.md](LAUNCH.md) — domain, Vercel, Google Workspace, Resend and the go-live checklist.

## Getting started

Requires **Node.js 20.9+**.

```bash
npm install
cp .env.example .env.local   # then fill in values (never commit this file)
npm run dev                  # http://localhost:3000
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run typecheck` | TypeScript check |
| `npm test` | End-to-end suite in Edge: pages, forms, navigation, accessibility (WCAG 2.2 AA), links, share images, mobile |
| `npm run test:screens` | Full-page screenshots of every route at 3 sizes → `screenshots/` |
| `npm run eval:assistant` | Assistant quality evaluation against the running site (~1 US cent; needs `ANTHROPIC_API_KEY`) |

GitHub Actions runs typecheck, build and the test suite on every push ([.github/workflows/ci.yml](.github/workflows/ci.yml)).

## Where things live

```
src/
  app/                 routes, metadata, sitemap/robots, share images (og/), API routes
    api/contact        project enquiries      api/talent      talent pool
    api/assistant      site assistant (Claude Haiku 5.5, answers from site content only)
  components/          layout, sections, motion, visuals, forms, projects, assistant
  config/site.ts       brand name, contact details, socials, navigation — single source of truth
  content/             services, solutions, industries, projects, insights, process,
                       commitments, engagements, careers, readiness, architecture
  lib/                 validation, email, rate limit, SEO, share images, assistant knowledge
evals/assistant/       assistant evaluation cases and runner
tests/e2e/             Playwright tests
```

## Editing content

- **Contact details / socials**: `src/config/site.ts` — `null` values stay hidden, so nothing unverified is shown.
- **Case studies**: `src/content/projects.ts`. Client names are confidential; publish delivery facts, not unmeasured impact claims. Screenshots go in `public/projects/<slug>/`.
- **Articles**: `src/content/insights.ts`. **Industries**: `src/content/industries.ts`. **Open roles**: `src/content/careers.ts`.
- The assistant's knowledge is built automatically from these files — no separate update needed. Run `npm run eval:assistant` after changing it.
- **Legal**: set `legal.reviewed = true` in `site.ts` after qualified review to remove the draft notice.

## Content rules

No invented clients, testimonials, metrics, certifications or history. Client names and the company's location are not published. See the blueprint and `src/content/projects.ts` for details.
