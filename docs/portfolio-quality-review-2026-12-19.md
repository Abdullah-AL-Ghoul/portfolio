# Portfolio Quality Review — 2026-12-19

## Scope and evidence

Reviewed the static portfolio source on `preview/certificate-modal-refresh-2026-12-19`, baseline commit `4e0a5f40b2c04a15b3cc22c322907b7a36422edb`. This is a preview-branch review only; production and `main` were not changed.

Browser checks used Chromium + Playwright against a local static preview, with axe-core accessibility scans.

| View | Viewport | Language / direction | Theme | axe violations | Horizontal overflow |
|---|---:|---|---|---:|---|
| Desktop | 1440×1000 | English / LTR | Dark | 0 | No |
| Desktop | 1440×1000 | English / LTR | Light | 0 | No |
| Desktop | 1440×1000 | Arabic / RTL | Light | 0 | No |
| Mobile | 390×844 | Arabic / RTL | Light | 0 | No |
| Tablet | 768×1024 | Arabic / RTL | Light, reduced motion | 0 | No |

Each axe run reported 50 passing rules and zero violations (250 rule-passes across five snapshots; this is not a claim of complete WCAG conformance). All 16 certificate preview buttons were opened; each modal image loaded, Escape closed the modal, focus moved to the close control on open and returned to the invoking button on close. The complete-page image pass found 40 images, all loaded, with no broken image resources. No page errors or failed network requests were observed in the local browser run. Theme/language persistence and mobile navigation expanded state were also checked.

The static local harness stubbed the Vercel-only `/api/content` and `/api/track` routes. Therefore these results do **not** validate production environment variables, Supabase policies, Vercel serverless runtime, real contact delivery, production headers, field Core Web Vitals, or search-engine indexing. Lighthouse was not run in this pass.

## Changes made

1. **Accessible recommendation cards:** removed a generic `aria-label` that masked the visible quotation and author from assistive technologies. The card's visible text now forms its accessible name.
2. **Stable text contrast during reveal:** scroll-reveal and stagger effects no longer fade text opacity. They retain a small translate-in motion while keeping text fully opaque.
3. **Navigation contrast:** the floating navigation no longer fades opacity during its entrance; it remains visually off-canvas until translated into view.

## Improvement roadmap

### P0 — Trust and factual integrity
- Keep education status explicit as “Computer Science Student”; never imply graduation or invent dates, outcomes, client relationships, or employment durations.
- Distinguish shipped functionality from prototypes, concepts, and coursework. Label the Smart University Virtual Lab as a concept proposal wherever it appears.
- For every credential, verify issuer, exact title, date only when shown by the source, high-resolution preview, and individual verification URL when one exists. Do not present a generic issuer landing page as proof of an individual credential.
- Keep contact and CV actions functional, with a clear fallback if the serverless contact endpoint is not configured.

### P1 — Performance and Core Web Vitals
- Measure real-user LCP, INP, and CLS at the 75th percentile, segmented by mobile and desktop. Targets: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1.
- Identify the actual LCP element on mobile and desktop. Preload only the critical hero asset when confirmed; avoid preloading all forest variants or below-the-fold images.
- Provide responsive image variants (`srcset`/`sizes`) for large project and credential imagery. Keep intrinsic `width`/`height`; use AVIF/WebP when quality and browser support justify it.
- Lazy-load below-the-fold images, but not the true above-the-fold LCP image. Decode non-critical images asynchronously.
- Review font loading: subset Arabic/Latin fonts, use `font-display: swap`, and avoid unused weights.
- Recheck the service-worker cache list whenever assets change; version cache names and verify stale-client recovery after deploy.

### P1 — Accessibility and bilingual UX
- Target WCAG 2.2 AA: test text contrast, visible focus, keyboard operation, target sizing, labels, landmarks, dialog semantics, and reduced-motion behavior.
- Test Arabic RTL and English LTR with long headings, mixed Latin technology names, email addresses, and code tokens.
- Ensure every modal traps focus while open, closes with Escape, restores focus, and exposes an accessible name and description. The certificate modal keyboard path passed this browser pass.
- Keep pointer targets at least 24×24 CSS px where WCAG 2.2 AA applies; prefer 44×44 px where layout permits.
- Re-run automated checks after content changes; axe does not replace manual screen-reader and keyboard testing.

### P1 — SEO and discoverability
- Keep one descriptive page title, one primary H1, a concise unique meta description, canonical URL, and consistent Open Graph/Twitter metadata.
- Validate `Person` structured data against visible facts and consistent public profile links. Do not add unsupported awards, employers, titles, or graduate status.
- Verify sitemap URLs, robots directives, canonical host, and `hreflang` mappings against deployed routes. Submit the sitemap in Search Console and inspect actual indexing.
- Use descriptive alt text for informative project and credential images; decorative images should have empty alt text.
- Keep internal links crawlable and external links pointed at canonical destinations.

### P1 — Security and privacy
- Review production response headers after deployment, not only `vercel.json`. Retain a restrictive CSP and test required script, font, image, API, and analytics origins before tightening it.
- Remove deprecated headers such as `X-XSS-Protection` if the live header review confirms it is emitted; rely on CSP and output encoding instead.
- Verify service-role credentials exist only in server-side Vercel environment variables and never appear in client bundles, source maps, logs, or public API responses.
- Confirm Supabase RLS for every public read/write table, server-side validation, rate limits, honeypot behavior, and graceful fallback. Local tests did not exercise these services.
- Publish a short privacy notice explaining analytics, coarse geolocation, contact-form storage, retention, and user rights. Avoid collecting raw IP addresses or unnecessary personal data.

### P2 — Portfolio storytelling and conversion
- Turn project entries into concise case studies: problem, personal role, constraints, architecture/decisions, implementation, verified result, stack, and source/demo links. Separate individual contributions from team contributions.
- Prioritize 3–5 strongest projects over a long undifferentiated gallery. Feature full-stack and AI-integrated work only when implementation is real and demonstrable.
- Add concrete proof points only when substantiated.
- Make the primary CTA unambiguous: projects, CV, or contact. Avoid competing hero CTAs.
- Keep “currently learning” and student status transparent.

### P2 — Maintainability and release quality
- Add repeatable CI checks for HTML validation, JavaScript syntax, broken local asset references, JSON-LD parsing, link targets, service-worker precache references, and accessibility smoke tests.
- Add a deployment checklist: preview URL, mobile/desktop visual comparison, both languages, both themes, certificate modals, CV route, contact fallback, console/network errors, security headers, and cache update.
- Store screenshots and audit artifacts per release for visual regression comparison.
- Keep production deployment separate from preview validation; merge only after preview acceptance.

## Acceptance gates before production

1. Integrate the full certificate asset refresh and visually inspect all 16 scans on desktop and mobile.
2. Test contact submission and CV download against the real Vercel environment, including unconfigured fallback and rate limiting.
3. Record Lighthouse or equivalent lab runs for mobile and desktop; review field data when sufficient traffic exists.
4. Inspect production response headers and CSP on the deployed URL.
5. Complete a human keyboard and screen-reader pass for navigation, filters, certificate dialogs, and contact form.
6. Approve the preview branch explicitly before any merge to `main` or production deployment.

## References
- Core Web Vitals: https://web.dev/articles/vitals
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Image SEO: https://developers.google.com/search/docs/appearance/google-images
- OWASP Secure Headers: https://secure-headers-project.owasp.org/response-headers/
