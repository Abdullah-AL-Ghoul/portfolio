# Portfolio asset inventory

Static image and document assets used by the public portfolio.

## Root
- profile-600.jpg — profile image.
- og-cover.jpg — 1200×630 social sharing image.
- Hero background — photograph by John Towner, [original Unsplash photo](https://unsplash.com/photos/89PFnHKg8HE) (`photo-1482192596544-9eb780fc7f66`). The local WebP derivatives are used to avoid third-party image requests at runtime.
- Abdullah_ALGhoul_CV.pdf — bundled CV fallback for /api/cv-download.
- dr-almasri.jpg, dr-ahmed.jpg, yazan.jpg — recommendation portraits; initials are the fallback.
- project-*.jpg — project thumbnails.

## Certificate files
Standalone legacy images include google-ai-professional.webp, ma3aarf-git-github-certificate.jpg, nvidia-ai.jpg, openai-ai-foundations.jpg, anthropic-claude101.png, anthropic-claude-code-101.png, claude-code-in-action.jpg, icdl.jpg, hp-data-science.jpg, hp-critical-thinking.jpg, google-ai-fundamentals.jpg, saylor-cs101.jpg. Some remain only for historic CMS/seed compatibility and are not shown as separate current gallery credentials.

## Certificate gallery previews

The gallery uses sixteen independent WebP thumbnails in the certs/previews directory, each 200×133px and loaded with native lazy loading. These are visual previews, not readable high-resolution certificate scans. Each thumbnail is a separate request/cache entry so a missing image affects only its own card; the card retains a localized text fallback.

The earlier sprite was chosen to reduce request count and the combined preview payload. It required two binary parts, runtime concatenation, object-URL lifetime handling, canvas cropping, and created a single failure point for all sixteen previews. Since the original archive is not available in this repository checkout, the current assets remain the exact 200×133 thumbnail crops; this change improves loading isolation and maintainability without implying that they are original full-resolution evidence.

**Review rationale:** the sprite minimized request count, but its runtime assembly and shared failure mode outweighed that benefit for this small set of thumbnails. Separate lazy WebP files allow browser caching and independent fallbacks.

| File index | Credential |
|---:|---|
| 00 | Google Crash Course on Python |
| 01 | Anthropic AI Fluency: Framework & Foundations |
| 02 | Claude with the Anthropic API |
| 03 | SkillQuest Generative AI Literacy |
| 04 | ITC / Go Digital Palestine — Introduction to AI for Digital Freelancers |
| 05 | TAQAT AI Coding — Beginner |
| 06 | Avatar — Digital Presence & Professional Visibility on LinkedIn |
| 07 | Avatar — AI-Powered Productivity, Automation & Digital Workflows |
| 08 | Avatar — Freelancing & Remote Work Enablement |
| 09 | HP LIFE — Artificial Intelligence for Beginners |
| 10 | HP LIFE — Introduction to Digital Business Skills |
| 11 | M3aarf — Advanced HTML |
| 12 | ICDL — Computer Essentials |
| 13 | ICDL — Internet & Email Essentials |
| 14 | ICDL — Word Processing |
| 15 | ICDL — Excel Spreadsheets |
