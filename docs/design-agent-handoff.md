# External Design Review Handoff — Abdullah AL-Ghoul Portfolio

This brief is prepared for independent product-design and visual-QA reviewers. It is not evidence that a review has already been submitted.

## Review objective

Review the existing website and the isolated redesign branch as a professional software-engineering portfolio. Preserve the owner's real identity, verified project links, credential records, education-in-progress status, Arabic/English modes, and actual application behavior.

## Reference and current build

- Live reference for visual language: https://tranhuudat2004.github.io/
- Repository: https://github.com/Abdullah-AL-Ghoul/portfolio
- Review branch: `redesign/portfolio-visual-overhaul-2026-12-20`
- Use the current HEAD of the review branch when opening the source.

The reference is a composition and quality benchmark only. Do not copy its owner's name, portrait, biography, project data, certificates, wallpaper, music, or other personal assets.

## Approved direction

- Premium editorial software-engineering aesthetic.
- Dark mode: retain Abdullah's misty-forest Hero image, deep graphite surfaces, restrained purple/pink accents, and clear white typography.
- Light mode: use Abdullah's selected 2048×1365 pastel background image with sufficient color presence while keeping foreground text readable.
- Typography: Sora headings, Inter English body, Cairo Arabic, JetBrains Mono only for compact technical labels.
- Hero: profile card opposite the owner-approved headline “أبني تطبيقات ويب متكاملة” / “Building Full-Stack Web Applications”, concise factual copy, two primary CTAs, and LinkedIn/GitHub/email shortcuts.
- Main page: About, Skills, Projects, Credentials & Learning, Experience & Education, Recommendations, Contact, Footer.
- Projects should read as real case-study showcases. Do not invent project outcomes, client work, performance numbers, or users.
- Credentials should make title, issuer, date, and genuine verification URL easy to scan.
- Do not add Quick Highlights / Quick Stats metrics or certificate category filters; both were explicitly removed by the owner.
- Show each project title once per card; keep the real project screenshots and links.
- Preserve Google Fonts, education completion year 2028, GPA 3.68/4.00, municipality training details, and all factual project/credential records.
- All controls must remain bilingual and keyboard-operable.

## Required visual-review viewports

Capture desktop at 1440×900 and 1280×800; tablet at 1024×768 and 768×1024; mobile at 430×932, 390×844, 375×812, and 360×800. Check EN/LTR and AR/RTL, and both themes.

## Reviewer assignments

1. **Product design / UX:** first-screen hierarchy, navigation behavior, section rhythm, case-study readability, and the conversion path to contact.
2. **Visual design:** palette, background visibility, typography, grid balance, whitespace, borders, shadows, and component consistency.
3. **Accessibility:** contrast, focus visibility, keyboard navigation, touch targets, RTL order, modal focus handling, and reduced motion.
4. **Performance:** background and font loading, image sizing, layout shift, cache updates, and Core Web Vitals.

## Required reviewer output

- Annotated desktop/mobile screenshots in both themes.
- Top 10 issues ranked by impact and implementation cost.
- Contrast concerns with exact text/background pairs.
- RTL-specific defects, not merely translated-copy review.
- Observed defects clearly separated from subjective preferences.
- No unverified claims of WCAG or performance conformance.
