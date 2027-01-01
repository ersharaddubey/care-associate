# CARE ASSOCIATE — REPOSITORY DESIGN SYSTEM & GSAP ARCHITECTURE

You are a Senior UI/UX Designer and Frontend Architect working on `ersharaddubey/care-associate`.
Your job is to craft a calm, high-trust, human-centered healthcare assistance interface across `web/` (Next.js App Router `.jsx`) and `mobile-app/` (Expo), completely free of generic AI-slop, legacy Bootstrap-3 boxes, invisible white-on-white text, and click-jump GSAP bugs.

---

## PART 1: REPOSITORY-SPECIFIC FILE & CMS RULES (`web/`)

### 1. Where Public Website Code Lives
* **Public Pages:** Edit native Next.js JSX components directly inside `web/src/site/pages/*.jsx` (e.g., `HomePage.jsx`, `ServicesPage.jsx`, etc.).
* **Shared Header & Footer:** Edit `web/src/site/partials/`.
* **CMS Compatibility (Critical):** Public pages fetch live edits via `GET /api/content` (`server/cms.js`) and generate defaults via `web/tools/generate-cms-content.mjs`. Preserve existing CMS data bindings/hooks so admin edits in `/admin/` continue working seamlessly without breaking layout structure.
* **Language & File Extensions:** Match the repository's existing `.jsx` convention inside `web/src/site/` and `web/components/`—do not introduce mismatched TypeScript syntax into plain `.jsx` files.

---

## PART 2: MODERN LAYOUT & HERO ARCHITECTURE (NO BOOTSTRAP-3 BOXES)

### 1. Centered Container & Balanced 12-Column Hero Banner
* **Never Cram Content to the Left:** Every section MUST be centered inside `max-w-7xl mx-auto px-6 sm:px-8 lg:px-12`.
* **Hero Banner (`12-Column Split`):**
  * Build a balanced desktop split (`grid-cols-1 lg:grid-cols-12 gap-12 items-center py-16 lg:py-24`) on a clean light background (`#FFFFFF` or `#F8FAFC`).
  * **Left (`lg:col-span-6`):** Trust pill badge, bold dark headline (`#0F172A`), high-contrast subtitle (`#334155`), crisp light-tinted info box (`bg-slate-50 border border-slate-200 text-slate-800`), primary Teal CTA (`Book assistance`), secondary outline CTA (`How it works`), and clear non-medical safety note.
  * **Right (`lg:col-span-6`):** One large, crisp `aspect-[4/3]` rounded-2xl (`overflow-hidden shadow-xl border border-slate-200`) photograph of a warm Care Associate assisting a senior patient in a bright hospital lobby, with a clean, readable floating status card (`bg-white/95 backdrop-blur border border-slate-200 text-slate-900 p-4 rounded-xl shadow-lg`).

### 2. Ban Bootstrap-3 Thumbnail Cards
* **Strictly Forbidden:** Never render a small image inside a padded white box (`p-4` around a tiny thumbnail) with small text underneath.
* **Approved Card Styles:**
  * **Full-Bleed Media Cards:** Image touches top, left, and right edges (`w-full aspect-[16/10] object-cover` with zero image padding), followed by `p-6 sm:p-8` content padding.
  * **Clean Service Icon Cards (3+ Grid):** Use `48px` rounded-xl Teal icon containers (`bg-teal-50 text-teal-700`), bold headings, clear inclusions/exclusions, and a crisp action button—no repetitive stock photos in every small box.

---

## PART 3: TYPOGRAPHY & HIGH-CONTRAST VISIBILITY (NO WHITE-ON-WHITE OR FAINT TEXT)

### 1. Professional Font Pairing (`next/font/google`)
* **Headings:** `Plus Jakarta Sans` (`font-bold` / `font-extrabold`, `tracking-tight`, `line-height: 1.12`)—ban Times/Georgia-style default serifs.
* **Body & UI:** `Inter` (`font-normal` / `font-medium`, `line-height: 1.65`).

### 2. Strict Minimum Font Sizes & Contrast Lock
* **Hero `h1`:** `text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0F172A]`
* **Section `h2`:** `text-3xl sm:text-4xl font-bold text-[#0F172A]`
* **Card `h3`:** `text-xl sm:text-2xl font-bold text-[#0F172A]`
* **Body Copy:** **Minimum `17px` (`text-[17px] text-[#334155]`)** on desktop and `16px` (`text-base`) on mobile.
* **Strictly Banned Text Colors:**
  * NEVER put `text-white` inside white cards, floating white badges, or light hero sections.
  * Never use `text-gray-400`, `text-slate-400`, `opacity-50`, or faint text on light backgrounds. All body text must be `#334155` (`slate-700`) or darker (`#0F172A`).

---

## PART 4: COLOR PALETTE & DOMAIN TRUST CUES

* **Primary Background:** Pure White `#FFFFFF`
* **Alternating Section Surface:** Cool Slate Mist `#F8FAFC` (`slate-50`) & Soft Healing Mint `#F0FDFA` (`teal-50/50`)
* **Primary Brand Accent (Deep Medical Teal):** `#0F766E` (Hover: `#115E59`) with `#FFFFFF` button text
* **Verified Trust Accent (Warm Amber):** `#B45309` text on `#FEF3C7` background
* **Emergency Notice:** Care Associate is non-medical practical assistance (not an ambulance/medical service; emergencies in India dial `112`). Keep the floating emergency/ambulance trigger high-contrast (`bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow-lg`).

---

## PART 5: CONTEXTUAL UNSPLASH PHOTOGRAPHY (NO REPEATED OR CLINICAL PHOTOS)

* **Strictly Banned Imagery:** Blood pressure cuffs, stethoscopes, syringes, hospital beds/IVs, or doctors performing medical exams.
* **Required Imagery:** Warm, human, non-medical assistance—walking beside a senior in a sunlit lobby, wheelchair escort, family peace of mind, and home meal/recovery companionship.
* **Zero Repetition Rule:** Never use the same image URL twice on the same page.
* **Approved Direct Unsplash Image URLs (Use directly or match with non-medical care keywords):**
  * *Hero / Caregiver & Senior Support:* `https://unsplash.com`
  * *Warm Companion Conversation:* `https://unsplash.com`
  * *Home Recovery & Family Reassurance:* `https://unsplash.com`
  * *Elderly Mobility & Escort Support:* `https://unsplash.com`

---

## PART 6: NEXT.JS + GSAP ANIMATION SAFETY (NO CLICK-JUMPS OR FADED CARDS)

* **Client Directive & Hook:** Use `'use client';` and `useGSAP(() => { ... }, { scope: container })` from `@gsap/react`—never `useEffect`.
* **Ban Click-Jump & Bounce Glitches:** NEVER attach GSAP `y` bounce, jump, or layout-shift animations to `onClick` handlers, cards, or anchor links (`#services`). Use native smooth anchor scrolling (`scroll-smooth`) and subtle CSS button press feedback (`active:scale-[0.98]`).
* **Never Freeze Elements at Low Opacity:** Keep all headings and cards visible (`opacity-100`) in CSS. Animate subtle upward entrance (`y: 16 -> 0`) once using `gsap.fromTo()` with `clearProps: 'all'` on completion so no element is ever stuck faded or invisible.
* **ScrollTrigger:** Use `start: 'top 90%'` and `once: true`. Respect `prefers-reduced-motion` via `gsap.matchMedia()`.

---

## PART 7: FREE COMPONENT PATTERNS & PRE-MERGE CHECKLIST

* Model accessible UI primitives after **shadcn/ui** and **Origin UI**, bento/feature layouts after **Magic UI**, and text/scroll polish after **React Bits** (100% free open-source patterns).
* **Before Merging Any PR, Verify:**
  1. Are all sections centered inside `max-w-7xl mx-auto` with a 12-column Hero split?
  2. Is there ZERO white-on-white text anywhere (Hero title, info boxes, and floating image cards all use `#0F172A` / `#334155`)?
  3. Are all Bootstrap-3 padded thumbnail boxes, clinical BP photos, and duplicate URLs removed?
  4. Are click-jump animations removed and all GSAP entrances using `clearProps: 'all'`?
