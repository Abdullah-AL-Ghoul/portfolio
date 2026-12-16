# Portfolio asset inventory

Static image and document assets used by the public portfolio.

## Root
- profile-600.jpg — profile image.
- og-cover.jpg — 1200×630 social sharing image.
- Abdullah_ALGhoul_CV.pdf — bundled CV fallback for /api/cv-download.
- dr-almasri.jpg, dr-ahmed.jpg, yazan.jpg — recommendation portraits; initials are the fallback.
- project-*.jpg — project thumbnails.

## Certificate files
Standalone legacy images include google-ai-professional.webp, ma3aarf-git-github-certificate.jpg, nvidia-ai.jpg, openai-ai-foundations.jpg, anthropic-claude101.png, anthropic-claude-code-101.png, claude-code-in-action.jpg, icdl.jpg, hp-data-science.jpg, hp-critical-thinking.jpg, google-ai-fundamentals.jpg, saylor-cs101.jpg, and fa03448a.jpg. Some remain only for historic CMS/seed compatibility and are not shown as separate current gallery credentials.

## Certificate gallery sprite
The new text-first gallery records use credentials-preview-sprite.part1 followed by credentials-preview-sprite.part2. Concatenated, they form an 800×532 WebP with a 4×4 grid of sixteen 200×133 thumbnails. These are visual previews, not readable high-resolution certificate scans.

The modal intentionally hides Download for these sprite-backed records and displays an explanation. Do not expose these thumbnail crops as original certificate downloads. Re-upload the original certificate archive to create individual full-resolution files.

| Tile | Credential |
|---:|---|
| 0 | Google Crash Course on Python |
| 1 | Anthropic AI Fluency: Framework & Foundations |
| 2 | Claude with the Anthropic API |
| 3 | SkillQuest Generative AI Literacy |
| 4 | ITC / Go Digital Palestine — Introduction to AI for Digital Freelancers |
| 5 | TAQAT AI Coding — Beginner |
| 6 | Avatar — Digital Presence & Professional Visibility on LinkedIn |
| 7 | Avatar — AI-Powered Productivity, Automation & Digital Workflows |
| 8 | Avatar — Freelancing & Remote Work Enablement |
| 9 | HP LIFE — Artificial Intelligence for Beginners |
| 10 | HP LIFE — Introduction to Digital Business Skills |
| 11 | M3aarf — Advanced HTML |
| 12 | ICDL — Computer Essentials |
| 13 | ICDL — Internet & Email Essentials |
| 14 | ICDL — Word Processing |
| 15 | ICDL — Excel Spreadsheets |

Google AI Professional has its own standalone parent-certificate image; its component courses are nested beneath it. Saylor CS101 is not shown as a verified credential because the supplied completion PDF could not be validated; its legacy asset remains for compatibility.

## Fallbacks
- A missing profile image uses the built-in monogram.
- A missing recommendation portrait uses initials.
- An unavailable certificate image shows the modal fallback.
- CV download uses configured storage when available, otherwise the bundled CV.
- Without Supabase, static content remains available; CMS is skipped and contact falls back to the visitor's email client when server submission is unavailable.

Do not place private identifiers or unredacted personal documents in public assets.

## Hero background attribution

The hero background is a locally optimized WebP rendition of the original photograph by **John Towner** on Unsplash. The original image source is [Unsplash image photo-1482192596544-9eb780fc7f66](https://images.unsplash.com/photo-1482192596544-9eb780fc7f66). The source is downloaded and self-hosted as two responsive variants:
- `assets/hero-forest-1920.webp` — desktop, 94,178 bytes.
- `assets/hero-forest-960.webp` — small screens, 28,668 bytes.

The page no longer requests this image from Unsplash at runtime.
