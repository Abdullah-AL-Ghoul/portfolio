# External Design Review Handoff — Abdullah AL-Ghoul Portfolio

This brief is prepared for independent product-design and visual-QA reviewers. It is not evidence that a review has already been submitted.

## Review objective

Review the existing website and the isolated redesign branch as a professional software-engineering portfolio. Preserve the owner's real identity, verified project links, credential records, education-in-progress status, Arabic/English modes, and actual application behavior.

## Reference

- Live reference for visual language: https://tranhuudat2004.github.io/
- Abdullah's current preview baseline: https://abdullah-portfolio-21w77j14s-abdallhalghoul200-1055s-projects.vercel.app/
- Repository: https://github.com/Abdullah-AL-Ghoul/portfolio

The reference is a composition and quality benchmark only. Do not copy its owner's name, portrait, biography, project data, certificates, wallpaper, music, or other personal assets.

## Approved direction

- Premium editorial software-engineering aesthetic.
- Dark mode: keep the existing misty-forest hero background, deep graphite surfaces, restrained purple/pink accents, clear white typography.
- Light mode: use Abdullah's selected 2048×1365 pastel background image, with enough color presence to be clearly visible while text remains readable.
- Typography: Sora headings, Inter English body, Cairo Arabic, JetBrains Mono only for compact technical labels.
- Hero composition: a compact profile card opposite a large two-line headline, short factual introduction, two primary CTAs, and LinkedIn/GitHub/email links.
- Main page: About, Skills, Projects, Credentials & Learning, Experience & Education, Recommendations, Contact, Footer.
- Projects should read as real case-study showcases; do not invent project outcomes, client work, performance numbers, or user counts.
- Credentials should make title, issuer, date, and genuine verification URL easy to scan.
- All controls must remain bilingual and keyboard-operable.

## Required visual-review viewports

Capture desktop at 1440×900 and 1280×800; tablet at 1024×768 and 768×1024; mobile at 430×932, 390×844, 375×812, and 360×800. Check both EN/LTR and AR/RTL, and both theme modes.

## Reviewer assignments

1. **Product design / UX:** inspect first-screen hierarchy, nav behavior, section rhythm, project case-study readability, and conversion path to contact.
2. **Visual design:** inspect palette, background visibility, typography, grid balance, whitespace, borders, shadows, and component consistency.
3. **Accessibility:** inspect contrast, focus visibility, keyboard navigation, touch targets, RTL order, modal focus handling, and reduced motion.
4. **Performance:** inspect background and font loading, image sizing, layout shift, cache updates, and Core Web Vitals.

## Required reviewer output

- Annotated screenshots for desktop/mobile and both themes.
- Top 10 issues ranked by impact and implementation cost.
- Contrast concerns with exact text/background pairs.
- RTL-specific defects, not merely translated copy review.
- Clear separation of observed defects from subjective preference.
- No unverified claims of passing WCAG or performance targets.

