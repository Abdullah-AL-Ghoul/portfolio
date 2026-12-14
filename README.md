# Abdullah Ayman AL-Ghoul — Portfolio

Bilingual (EN/AR) personal portfolio.
Vanilla HTML/CSS/JS with no build step, PWA/offline support, dark and light
themes, privacy-conscious first-party analytics, and an optional Supabase CMS.

**Live:** https://abdullah-portfolio26.vercel.app

## How it runs

The public site is fully static and works with or without a backend:

- **No Supabase configured** — the site ships its static content, the contact
  form falls back to `mailto:`, and nothing breaks.
- **With Supabase** — the same site becomes CMS-driven (projects, skills,
  certifications, services and freelance profiles come from Postgres) and the
  contact form stores submissions server-side.

## Local preview

No build, no `npm install`:

```bash
python -m http.server
# open http://localhost:8000
```

## Layout

| Path | Purpose |
|------|---------|
| `index.html`, `styles.css`, `script.js` | The public site |
| `cms.js` | Binds Supabase content into the DOM (graceful degradation) |
| `analytics.js` | Privacy-preserving, cookie-less analytics |
| `sw.js`, `manifest.webmanifest` | PWA offline shell |
| `api/` | Vercel serverless functions (`/api/content`, `/api/contact`, `/api/track`, `/api/cv-download`) |
| `supabase/migrations/` | Postgres schema, storage and RLS policies (`0001`–`0003`) |
| `assets/` | CV, certificates, icons and imagery |
| `vercel.json` | Headers, caching and clean-URL config |

## Deployment

Deployed on Vercel as a static site with optional serverless/Supabase integration.
When Supabase environment variables are configured, the CMS and server-side
contact storage can be enabled; otherwise the static portfolio and mailto contact
fallback remain available. See `.env.example` for the supported variables.