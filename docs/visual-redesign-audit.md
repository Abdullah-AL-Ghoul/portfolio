# Portfolio Visual Redesign — Audit & QA Record

**Branch:** `redesign/portfolio-visual-overhaul-2026-12-20`  
**Starting point:** `2a6da9a39e46e9833e67252bfb3ec8f84b9b91e4`  
**Latest frontend commit:** `1f99f12dfbe7e344a34a8f81dd137917461e6179`  
**Preview deployment:** `dpl_6BBdMJKWncekLFv9uMGGUkgcfPtN`  
**Preview URL:** https://abdullah-portfolio-dj1l2o0bh-abdallhalghoul200-1055s-projects.vercel.app/  
**Production:** untouched; no change to `main` or Production.

## Verified baseline

- The portfolio is a static vanilla HTML/CSS/JavaScript application. There is no `package.json` or framework build step.
- The rendered content currently contains 8 project cards, 10 credential-category cards, and 28 technology chips. The Quick Highlights strip reads these counts from the DOM; it does not hardcode project or skill totals.
- The original Hero already followed the reference's two-column composition (profile card plus large introduction). The redesign retains it and improves the typography, background treatment, spacing, surfaces, and CTAs rather than replacing the site with a generic template.
- The baseline CSS applied the forest image in both themes. The Light theme therefore did not use the separately selected background.
- The selected asset `portfolio-light-background.webp` is 2048×1365 and is now loaded in Light Mode. Dark Mode retains the misty-forest photo.
- The Service Worker cache is `abdullah-portfolio-v38` and includes the new CSS, enhancement script, and Light Mode image.

## Implemented

1. A coherent dark graphite and pastel editorial Light design system, retaining the restrained purple/pink accent identity.
2. Sora display headings, Inter English body text, Cairo Arabic text, and JetBrains Mono for technical labels.
3. Restored the selected independent Light Mode background for the Hero and page canvas. The forest remains the Dark Mode Hero image.
4. Refined the Hero headline to “Building Digital / Experiences” and the Arabic equivalent, without changing the user's factual professional status.
5. Added a DOM-derived Quick Highlights strip: Projects, Credential categories, Technologies & tools.
6. Improved navigation, section surfaces, skills, project showcase panels, credential cards, timeline, contact form surfaces, controls, focus rings, and responsive spacing.
7. Dark project panels now use theme-aware surfaces and readable foreground colors, including the feature-list text.
8. Added this audit and a separate product-design / visual-QA handoff brief.

## QA evidence on the deployed Preview

### Browser smoke matrix

| Configuration | HTTP | Language / direction | Theme | Horizontal overflow | JS errors | Broken loaded images |
|---|---:|---|---|---:|---:|---:|
| Desktop 1440×900 | 200 | EN / LTR | Dark | 0 px | 0 | 0 |
| Desktop 1440×900 | 200 | EN / LTR | Light | 0 px | 0 | 0 |
| Desktop 1440×900 | 200 | AR / RTL | Light | 0 px | 0 | 0 |
| Mobile 390×844 | 200 | AR / RTL | Light | 0 px | 0 | 0 |

Additional responsive smoke checks on the immediately preceding frontend iteration covered 768px tablet / Arabic / Dark, 390px mobile / English / Dark, and 360px narrow mobile / Arabic / Light; these had no horizontal overflow or JavaScript errors. The later frontend changes were limited to display capitalization and project-panel colors.

### Accessibility automation

Axe was run against the latest frontend deployment for the four configurations above using WCAG 2.0, 2.1, and 2.2 A/AA tags.

- **Detected violations:** 0 in all four configurations.
- **Passing rules:** 34 in each configuration.
- **Caveat:** Axe marked some checks as incomplete (including contrast checks on complex backgrounds). This is not a WCAG conformance certification; manual review of all image-backed and interactive states remains necessary.

### Functional smoke checks

- Project Case Study modal opens and closes with Escape.
- Certificate preview modal opens and closes with Escape; its preview image loads.
- Theme menu changes the active theme.
- Language toggle changes between Arabic RTL and English LTR.
- Mobile navigation opens, follows a section link, and closes afterward.
- No JavaScript page errors were observed in those smoke checks.

### Asset / platform verification

- The selected Light Mode image loads at its natural size of 2048×1365.
- Service Worker version reports `abdullah-portfolio-v38` and includes the selected Light Mode image.
- `/api/content` returns HTTP 200 with `{"enabled":false}`; the CMS is not active in this Preview configuration. Static portfolio content still renders.
- The contact API was not separately tested in this redesign pass.

## Not run / not claimed

- Lighthouse and field Core Web Vitals were **not run** after this redesign.
- No formal WCAG conformance claim is made; the remaining incomplete Axe checks need manual inspection.
- No external review was actually submitted to MagicPath or Product Design. Their connection state was confirmed by the user, but their design actions were not exposed as callable tools in this execution session. The review brief is ready for those tools.
- Canva was not connected in this session and no design was sent there.
- No independent external agents were dispatched. The reviewer split and expected outputs are documented in `docs/design-agent-handoff.md`.

## Scope guard

All code and documents are isolated on `redesign/portfolio-visual-overhaul-2026-12-20`. No merge to `main`, no Production promotion, and no Production deployment were performed.
