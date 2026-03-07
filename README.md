# AI Tools Hub (Next.js + Tailwind)

Production-grade AI tools website with resilient generation, SEO setup, and telemetry.

## Included tools
- Business Name Generator
- Instagram Bio Generator
- YouTube Title Generator
- Startup Name Generator
- Slogan Generator

## What is implemented
- Next.js App Router + Tailwind UI
- Dynamic tool pages (`/tools/[slug]`)
- Robust generation API (`/api/generate`)
  - Zod payload validation
  - Origin guard + bot filter + rate limiting
  - OpenAI timeout/retry
  - Automatic demo fallback when provider fails
- SEO
  - Metadata, canonical URLs, Open Graph, Twitter
  - JSON-LD on home and tool pages
  - `robots.txt` + `sitemap.xml`
- UX enhancements
  - Style variants: balanced/creative/professional/direct
  - Regenerate action
  - Copy output
  - Local history per tool
  - Loading skeletons and polished motion
- Telemetry
  - Client event intake: `POST /api/events`
  - Generation metrics and live/demo ratio: `GET /api/telemetry`

## Project structure
- `app/` pages, metadata, SEO routes, API routes
- `components/` reusable UI blocks
- `lib/ai/` provider client
- `lib/generation/` orchestration service
- `lib/security/` guards and rate limiting
- `lib/schemas/` zod schemas
- `lib/telemetry/` telemetry store
- `lib/tools.js` tool config

## Environment variables
- `OPENAI_API_KEY` (required for live mode)
- `OPENAI_MODEL` (optional, default `gpt-4.1-mini`)
- `NEXT_PUBLIC_SITE_URL` (required for correct canonical/sitemap URLs)
- `TELEMETRY_ADMIN_KEY` (recommended to protect `/api/telemetry`)

## Local setup
1. Install:
   ```bash
   npm install
   ```
2. Configure env:
   ```bash
   cp .env.example .env.local
   ```
3. Run:
   ```bash
   npm run dev
   ```

## Deployment (Vercel)
1. Push repo to GitHub.
2. Import into Vercel.
3. Configure all env variables for Production/Preview/Development.
4. Deploy.

## Notes
- If OpenAI quota is unavailable, generation remains functional in demo mode.
- For stable analytics, connect telemetry events to an external store in a later phase (Postgres/ClickHouse/Datadog).