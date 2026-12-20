# Portfolio Visual Redesign — Audit & QA Record

**Branch:** `redesign/portfolio-visual-overhaul-2026-12-20`  
**Starting point:** `2a6da9a39e46e9833e67252bfb3ec8f84b9b91e4`  
**Preview access:** shared separately by the repository owner; no deployment URL or bypass token is stored in this repository.
**Production:** untouched; no change to `main` or Production.

## Verified baseline

- The portfolio is a static vanilla HTML/CSS/JavaScript application. There is no `package.json` or framework build step.
- Project and credential content is presented directly in its relevant sections; the Quick Highlights metrics strip has been removed by owner decision.
- The original Hero already followed the reference's two-column composition (profile card plus large introduction). The redesign retains it and improves the typography, background treatment, spacing, surfaces, and CTAs rather than replacing the site with a generic template.
- The baseline CSS applied the forest image in both themes. The Light theme therefore did not use the separately selected background.
- The selected asset `portfolio-light-background.webp` is 2048×1365 and is now loaded in Light Mode. Dark Mode retains the misty-forest photo.
- The Service Worker cache is `abdullah-portfolio-v39`; styling is consolidated into `styles.css` and the removed metrics script is no longer cached.

## Implemented

1. A coherent dark graphite and pastel editorial Light design system, retaining the restrained purple/pink accent identity.
2. Sora display headings, Inter English body text, Cairo Arabic text, and JetBrains Mono for technical labels.
3. Restored the selected independent Light Mode background for the Hero and page canvas. The forest remains the Dark Mode Hero image.
4. Set the Hero headline to the owner-approved wording: “أبني تطبيقات ويب متكاملة” / “Building Full-Stack Web Applications”.
5. Removed Quick Highlights metrics and certificate category filters; retained the separate show-all credentials disclosure.
6. Removed repeated project titles from the showcase panel so each project card has one primary title.
7. Fixed Light Hero background layers and clipped decorative shapes, and removed the doubled Light navigation surface.
8. Consolidated the visual refinement layer into `styles.css`; removed the extra stylesheet and metrics script.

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

### Fresh Preview verification — correction build

The correction build was deployed as a Vercel Preview from commit `c0947d30f825ec4a91c8e85f05b227f5fa956159` and reached READY.

- Protected Preview fetch: HTTP 200; page title and EN/LTR metadata correct.
- Hero heading: English `Building Full-Stack Web Applications`; Arabic `أبني تطبيقات ويب متكاملة`, with RTL direction verified.
- Quick Highlights and certificate category filter markup are absent from the deployed HTML.
- Project cards expose one primary project heading each; the duplicate showcase title rows are absent.
- The show-all credentials disclosure expands the credential list and changes its label to “Show fewer credentials”; the filter controls remain absent.
- Mobile viewport 390px: measured document scroll width 375px against 390px inner width; no horizontal overflow. The mobile navigation opens and returns to its closed state after navigation.
- Light Hero computed background uses the selected image with `no-repeat` and `cover`; decorative blurred shapes are hidden in Light Mode. The floating header has a transparent outer shell and one visible inner pill surface in CSS. The screenshot-level visual judgment of the reported lower-edge artifact remains a manual review item.
- Career facts checked in the rendered page: expected graduation 2028, GPA 3.68/4.00, and Gaza Municipality trainee dates July 2026–15 October 2026.
- The contact form was not submitted. Lighthouse, Core Web Vitals, final Axe, and modal keyboard tests were not run on this correction build and remain open QA items.


- No formal WCAG conformance claim is made; the remaining incomplete Axe checks need manual inspection.
- The independent reviewer handoff remains a brief only; no completed external review is claimed.
- Canva URL import was attempted previously but failed because the Preview URL could not be fetched by Canva; no Canva review is claimed.
- No independent external agents were dispatched. The reviewer split and expected outputs are documented in `docs/design-agent-handoff.md`.

## Scope guard

All code and documents are isolated on `redesign/portfolio-visual-overhaul-2026-12-20`. No merge to `main`, no Production promotion, and no Production deployment were performed.
