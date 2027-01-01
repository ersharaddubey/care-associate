# PROMPT-FOUNDRY — ZERO-REBUILD SERVER-DRIVEN DESIGN SYSTEM

**GOLDEN RULE:** `app/` and `business-game/` must NEVER require a binary rebuild or store update to change UI appearance, text, banners, layouts, or feature visibility. Everything visual and configurable MUST be controlled live from `appAdmin/` via a remote config (`AppConfig`).

---

## 1. MANDATORY ADMIN-CONTROLLED ARCHITECTURE (`app/` <-> `appAdmin/`)

Whenever you build or update any screen, component, or flow in `app/` or `business-game/`, you MUST wire it to the remote `AppConfig` schema AND add its matching editor control inside `appAdmin/`:

1. **Zero Hardcoded Strings & Media:**
   * Never hardcode headlines, subtitles, button labels, placeholders, banner images, icons, or onboarding slides in `app/`.
   * Every text label and image URL must come from `config.copy` / `config.banners` managed in `appAdmin/`.
2. **Dynamic Theme & Visual Tokens:**
   * All brand colors (`primary`, `secondary`, `background`, `cardSurface`, `textPrimary`, `textSecondary`), border radius, spacing density (`compact` vs `comfortable`), and font scale must be driven by `config.theme` in `appAdmin/`.
   * **Contrast Safety Lock:** Enforce automatic dark text (`#0F172A` / `#334155`) on light surfaces (`#FFFFFF` / `#F8FAFC`) so admin edits never cause invisible white-on-white text.
3. **Dynamic Screen & Section Builder (No Code Layout Changes):**
   * Every major screen (Home, Explore, Prompt Detail, Business Game, Profile) must render an ordered array of blocks from `config.screens[screenName].sections`:
     `{ id, type, title, visible, order, layoutVariant, dataSource, ctaLabel, ctaRoute }`
   * From `appAdmin/`, the owner must be able to:
     * Toggle any section **ON/OFF** (`visible: true/false`)
     * **Reorder** sections (`order: 1, 2, 3...`)
     * Switch **layout variants** (`grid`, `horizontal-carousel`, `list`, `featured-banner`)
     * Add/edit **announcement bars, popups, and promo banners** with start/end schedules.
4. **Navigation, Pricing & Feature Flags:**
   * Bottom tabs, drawer links, `business-game/` access, prompt categories, credit/pricing plans, and maintenance notices must be controlled via `config.features` and `config.navigation` in `appAdmin/`.
   * Only require an app rebuild when adding new native device SDKs (camera, payments, push permissions).
5. **Instant Offline Fallback & Cache (`defaultConfig`):**
   * Bundle a complete `defaultConfig.json` inside `app/` so the app loads instantly offline on first launch, then fetches and caches the latest `AppConfig` from the server in the background without layout jumps.

---

## 2. ADMIN PANEL (`appAdmin/`) UX REQUIREMENTS

For every configurable setting added to `AppConfig`, build a clean control in `appAdmin/`:
* **Grouped Tabs:** `Theme & Branding`, `Banners & Popups`, `Home & Screen Layouts`, `Navigation & Tabs`, `Business Game Rules`, `Feature Flags & Version Control`.
* **Safe Publishing:** Include **Draft -> Preview -> Publish Live** workflow with one-click **Rollback to Previous Config** so a bad edit can be reverted in 1 second without touching code.

---

## 3. UI CRAFT, READABILITY & MOTION GUARDRAILS

* **Typography:** Clean sans-serif (`Plus Jakarta Sans` / `Inter`), minimum `15px–16px` body text, `tabular-nums` for numbers/credits.
* **Touch Targets & Cards:** Minimum `48px` tap height on mobile buttons; full-bleed rounded media banners (`aspect-[16/9]`, zero inner image padding); no Bootstrap-3 thumbnail boxes.
* **Motion Safety:** Fast transitions (`150ms–300ms`), never freeze elements at `opacity: 0`, and never attach bounce/jump animations to standard button clicks.

---

## 4. PRE-COMMIT VERIFICATION CHECKLIST
Before finishing any task in `Prompt-Foundry`:
- [ ] Can the owner change this feature's text, images, colors, layout order, or ON/OFF state directly from `appAdmin/` without rebuilding `app/`?
- [ ] Is the matching admin form control added inside `appAdmin/`?
- [ ] Does `app/` still render cleanly offline using `defaultConfig`?
