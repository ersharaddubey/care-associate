# Care Associate — Anti-Slop Design Audit & Delivery Plan

Branch: `design/anti-slop-refresh`
Base: `main`
Status: Initial source audit; visual/browser QA still required.

## Product direction

- Character: calm, dependable, human, practical healthcare coordination.
- World: real hospital visits, family coordination, bedside companionship, home recovery logistics.
- Palette: retain the established Care Associate blue identity; use restrained teal only as a supporting accent. Avoid generic neon gradients and decorative glass everywhere.
- Typography: establish one sans-serif family for UI/body and one restrained display family for editorial headings; remove conflicting font declarations after checking logo/brand assets.
- Signature detail: a clear "care pathway" motif (numbered steps / thin route line) used sparingly in booking and service explanations.
- Motion: short, purposeful transitions; no motion that delays content or changes layout unexpectedly.

## Findings (source-level, not yet visual-browser verified)

### P0 — structural / robustness
1. `web/components/HealthcareVisuals.jsx`
   - `useEffect` queries and mutates arbitrary page DOM, moves all hero children into a new wrapper, inserts images with `document.createElement`, and observes the entire body subtree with `MutationObserver`.
   - Risk: React/DOM ownership conflicts, duplicate work on mutation-heavy pages, incorrect image selection based on heading keywords, and layout shifts.
   - Direction: remove global DOM enhancement. Render page-specific image components in JSX; only use a narrowly scoped observer when a genuine requirement cannot be expressed declaratively.
2. `web/src/site/partials/header.jsx`
   - Ten top-level navigation links plus a separate CTA. Responsive source verifier currently enforces a five-column/two-row phone nav.
   - Risk: tall mobile navigation, crowded tap targets, poor focus/reading order.
   - Direction: accessible mobile menu button with expanded state, Escape handling, focus visibility, and no JavaScript-only navigation; preserve desktop navigation.
3. `web/global.css`
   - 4,074 lines and 524 occurrences of `!important` at audit time.
   - Repeated definitions exist for high-impact selectors including `:root`, `html`, `body`, `.hero`, `.btn`, `.sitehead`, `.sitefoot`, `.ca-main`, `.ca-workspace`, and several app/admin selectors.
   - Repeated selectors are not automatically defects: media-query and state overrides may be intentional. Consolidate only after tracing cascade, specificity, and page usage.
   - Multiple competing token groups redefine ink, muted, paper, teal/blue, spacing and radius values. Establish canonical tokens and compatibility aliases before deleting legacy values.
4. `web/scripts/verify-responsive-layout.mjs`
   - Source checks explicitly require inline mobile navigation and a two-row five-column layout. These assertions must be updated alongside any accessible mobile-menu implementation; do not weaken unrelated overflow/footer/admin checks.
5. `web/components/Shell.jsx`
   - Mounts `HealthcareVisuals` globally on all public/workspace routes. Remove global auto-injection after replacing its intended visuals with explicit page components.

### P1 — visual consistency
6. `web/src/site/pages/home.jsx`
   - Homepage already contains explicit hero and service imagery. Keep meaningful images, review each image against its card topic, add stable aspect ratios and object-position, and avoid duplicate auto-injected images.
   - Hero content contains a price statement and booking/call actions; maintain clear hierarchy and emergency disclaimer.
7. `web/src/site/partials/footer.jsx`
   - Footer information architecture is useful but dense: multiple navigation columns, contact strip, office/legal details. Improve grouping, readable line lengths, spacing, mobile stacking, and contact action affordance without removing legal/company details.
8. `web/src/site/partials/icons.jsx` and SVG references
   - Audit icon consistency and accessible names. Prefer one coherent stroke/filled style; decorative icons should be hidden from assistive technology.
9. `web/package.json`
   - Existing stack is Next.js 15, React 19, Tailwind CSS 4, and `lottie-react`; Motion / Animate UI are not currently dependencies. Avoid adding a component framework migration solely for animations.

## Reference mapping

- Landdding / Recent: page hierarchy, hero composition, section rhythm, editorial restraint; inspiration only, not copied layouts.
- Footer.design: footer information architecture and responsive column patterns.
- 60fps / Motionin: small interaction references; use only where interaction feedback improves comprehension.
- Iconly: coherent icon family, not a mixed set of unrelated pictograms.
- Font in Logo: identify logo font inspiration, then select licensed, available fonts suitable for web use.
- Backgrounds Supply: restrained background textures/gradients behind content, never at the expense of contrast.
- SecVibe Code: Build → Protect → Run workflow; use code review, dependency/security checks and isolated tests before release.

## Ordered delivery passes

1. Audit: page inventory, component inventory, CSS cascade map, responsive screenshots and issue register.
2. Direction: tokens, typography, imagery rules, component principles and motion principles.
3. Spacing: normalize container widths, section rhythm, card padding and responsive gutters.
4. Color: consolidate semantic tokens and verify WCAG contrast.
5. Icons: one icon style and accessible labels.
6. Copy: clear, specific, non-clinical service language; preserve emergency and scope disclaimers.
7. Type: consistent font loading, scale, weights and line lengths.
8. Layout: hero, service grids, forms, header, footer, workspace/admin responsive layouts.
9. Details: borders, radii, shadows, focus, hover, empty/loading/error states.
10. Visuals: explicitly authored, service-relevant images with alt text, dimensions, aspect ratio and no DOM injection.
11. Motion: reduced-motion support, short transitions, no layout shift, avoid animating every element.
12. Security + verification: dependency audit, inspect auth/forms/links, migration and responsive verifiers, production build, Playwright browser tests at 320/375/390/430/768/1024/1280/1440/1920 widths.
13. Story video: only after browser QA; square video under 10 seconds using Playwright capture and FFmpeg, with no patient-identifiable content.

## Acceptance criteria

- No unexplained horizontal overflow at supported viewport widths.
- No duplicate auto-injected hero/card imagery.
- Mobile navigation works by keyboard, touch and screen reader.
- Buttons, links, forms, dialogs and booking paths remain functional.
- One documented source of truth for design tokens and shared components.
- No broad CSS deletion based only on repeated selector text.
- `npm run verify:migration`, `npm run verify:responsive`, and `npm run build` pass.
- Playwright screenshots and test results are reviewed before merge.
- Security/dependency findings are triaged; no blind `npm audit fix --force`.

## Important limits

This initial audit is based on repository source. A real visual audit, local production build, Playwright run, security scan and video render must be executed in the project runtime before claiming completion. Do not merge this branch until those checks pass.
