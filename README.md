# AI Tools Website (Next.js + Tailwind)

Production-ready starter project for an AI tools website.

## Included tools
- Business Name Generator
- Instagram Bio Generator
- YouTube Title Generator
- Startup Name Generator
- Slogan Generator

## Tech stack
- Next.js (App Router)
- Tailwind CSS
- API route for AI generation (`/api/generate`)
- Ready for Vercel deployment

## Project structure
- `app/` - pages, layout, SEO routes, API routes
- `app/tools/[slug]/page.jsx` - dynamic tool pages
- `app/sitemap.js` and `app/robots.js` - SEO technical files
- `components/` - reusable UI components
- `lib/tools.js` - tool config and prompts
- `lib/demoOutput.js` - local fallback generation

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create env file:
   ```bash
   cp .env.example .env.local
   ```
3. Add your API key in `.env.local`.
4. Start dev server:
   ```bash
   npm run dev
   ```

## API configuration
The API route in `app/api/generate/route.js` supports:
- `OPENAI_API_KEY`
- Optional: `OPENAI_MODEL` (default `gpt-4.1-mini`)
- Optional: `NEXT_PUBLIC_SITE_URL` (used for metadata/sitemap canonical URLs)

If OpenAI is unavailable (missing key, quota, or API error), the app automatically falls back to local demo generation so users can keep testing the full flow.

## Vercel deployment
1. Push this project to GitHub.
2. Import the repo in Vercel.
3. Add environment variables:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (optional)
   - `NEXT_PUBLIC_SITE_URL` (your production URL)
4. Deploy.

No extra Vercel configuration is required.