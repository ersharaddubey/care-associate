# Care Associate Frontend Architecture

This document records the current frontend ownership boundaries and the target component rules. The root `DESIGN_SYSTEM.md` remains the visual and motion source of truth.

## Application boundaries

```text
care-associate/
├── DESIGN_SYSTEM.md                 # Visual, typography, motion and accessibility contract
├── docs/
│   └── FRONTEND_ARCHITECTURE.md     # This architecture and ownership map
└── web/
    ├── app/
    │   ├── (site)/                  # Public website route group
    │   └── (app)/                   # Patient, Associate and Admin route groups
    ├── components/
    │   ├── Shell.jsx                # Public document shell; global CSS entrypoint
    │   ├── Workspace.jsx            # Authenticated workspace orchestration
    │   ├── FeaturePages.jsx         # Workspace feature screens
    │   ├── WorkspaceParity.jsx      # Shared workflow details
    │   ├── Referrals.jsx            # Referral and payout features
    │   ├── Kyc.jsx                  # KYC UI and upload workflow
    │   └── Emergency.jsx            # Emergency affordance and dialog
    ├── src/
    │   └── site/
    │       ├── pages/               # Public page content, one JSX module per route
    │       └── partials/            # Shared public header, footer and icon sprite
    ├── lib/                         # Route registry, data and browser behavior
    ├── scripts/                    # Build-time generation and verification
    ├── tools/                      # CMS content generation and source data
    └── global.css                  # Shared token, public-site and workspace stylesheet
```

## Ownership rules

- `DESIGN_SYSTEM.md` owns visual principles, typography, color, spacing, motion and accessibility decisions.
- `web/global.css` owns the single semantic token set and shared global component styling. Do not introduce another competing palette or a page-wide CSS override file.
- `web/src/site/partials/header.jsx` and `footer.jsx` own the shared public navigation and legal/support footer content. Preserve all destinations and company disclosures.
- `web/src/site/pages/*.jsx` own route-specific content and composition. Shared patterns belong in shared components or shared CSS, not copied page-specific styles.
- `web/components/Workspace.jsx` owns workspace session and navigation orchestration. Feature modules own their domain-specific screen content; do not duplicate authentication or API logic in visual components.
- `web/lib` owns shared route/data/browser behavior. Keep DOM mutation scoped and avoid document-wide content injection.
- `web/scripts` owns repeatable source and build checks. A source check is not a substitute for rendered browser QA.

## Shared UI contract

Every shared or newly refactored component must:

1. Use semantic tokens from `:root` rather than introducing arbitrary brand colors, radii, shadows or spacing.
2. Use the same typography roles and a consistent control height, focus ring and interaction state.
3. Keep layouts content-led; avoid mechanically repeating identical centered card grids.
4. Keep images explicit in page/component source, with meaningful alt text, stable dimensions and service relevance.
5. Use motion only for a clear interaction or orientation purpose; animate transform/opacity, use the shared easing tokens and respect reduced motion.
6. Remain usable by keyboard, touch and assistive technology.
7. Reflow at narrow widths without hiding content or creating horizontal page overflow.

## Delivery sequence

1. **Foundation:** consolidate semantic tokens, typography, spacing, shared controls, surfaces and motion rules.
2. **Public shell:** normalize header, navigation, footer, emergency affordance and responsive gutters.
3. **Public pages:** refactor page families (home, service detail, directory, trust/legal, recruitment and contact) using content-specific editorial layouts.
4. **Workspace:** normalize auth, patient, Associate and admin navigation, cards, forms, tables, dialogs, empty states and feedback.
5. **Visual content:** review every image for subject relevance, duplication, aspect ratio, alt text and loading behavior.
6. **Verification:** run migration, responsive, design-system and production build checks; then review screenshots and keyboard/touch behavior at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px.

## Current implementation boundary

The repository already contains public page modules and workspace feature modules. The shared token foundation, compact navigation rules, common public controls/surfaces, and source-verifier alignment are being consolidated. This document does not claim that every route has completed visual redesign or browser QA. Track completion by route family and verify rendered output before declaring the frontend complete.
