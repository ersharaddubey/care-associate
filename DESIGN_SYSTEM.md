# CARE ASSOCIATE — STRICT UI & CODE RULES (`web/`)

## 1. ROOT CAUSE CLEANUP (MANDATORY BEFORE CODING)
* **Delete Conflicting Legacy Styles & Click Handlers:** Inspect existing CSS files (`globals.css`, `site.css`, or module CSS) and JSX in `web/src/site/`. Remove any legacy rules forcing `color: #fff` on light sections, remove all Bootstrap-3 `.thumbnail` padded boxes, and delete all `onClick` GSAP jump/bounce handlers.
* **Preserve CMS Bindings:** Keep existing `/api/content` (`server/cms.js`) data props intact inside `web/src/site/pages/*.jsx` and `web/src/site/partials/`.

## 2. EXACT COLOR & CONTRAST LOCK (NO WHITE-ON-WHITE TEXT)
* **Page Background:** `#FFFFFF` (Pure White) and `#F8FAFC` (Slate-50) alternating sections.
* **Every Heading (`h1, h2, h3`):** MUST explicitly have `color: #0F172A` (`text-slate-900`).
* **Every Paragraph & Card Text (`p, li, span`):** MUST explicitly have `color: #334155` (`text-slate-700`).
* **White Text (`#FFFFFF`) Allowed ONLY Inside:** Solid Teal buttons (`bg-[#0F766E]`), Dark Navy footer/banner (`bg-[#0F172A]`), and the Red Ambulance pill (`bg-rose-600`). Nowhere else.

## 3. TYPOGRAPHY & SIZING (`next/font/google`)
* **Fonts:** `Plus Jakarta Sans` for headings (`font-bold tracking-tight`), `Inter` for body (`font-normal leading-relaxed`). Ban Times/serif fonts.
* **Sizes:** `h1`: `text-4xl lg:text-5xl` | `h2`: `text-3xl` | `h3`: `text-xl` | Body `p`: minimum `17px` (`text-[17px]`).

## 4. LAYOUT & IMAGES (12-COLUMN SPLIT + FULL-BLEED CARDS)
* **Container:** Wrap every section in `max-w-7xl mx-auto px-6 lg:px-10`.
* **Hero Section:** `grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-16`. Left (`lg:col-span-6`) = dark text + Teal CTA button. Right (`lg:col-span-6`) = `aspect-[4/3] rounded-2xl overflow-hidden` photo + white floating badge (`bg-white text-slate-900 border border-slate-200 p-4 rounded-xl shadow-md`).
* **Cards:** Full-bleed edge-to-edge images (`w-full aspect-[16/10] object-cover` with zero outer image padding) + `p-6` text body.
* **Images (Non-Medical Care Only — No BP cuffs/syringes, No Duplicate URLs):**
  * Hero: `https://unsplash.com`
  * Hospital Escort: `https://unsplash.com`
  * Home Support: `https://unsplash.com`

## 5. SAFE GSAP RULES (NEVER HIDE TEXT OR JUMP ON CLICK)
* **No Click Animations:** Never attach GSAP animations to `onClick` events or anchor links (`#services`). Use CSS `scroll-smooth` on `<html>` and CSS `active:scale-[0.98]` on buttons.
* **No Opacity Zero:** Never set `opacity: 0` or `autoAlpha: 0` in CSS or `gsap.from()`. Keep everything `opacity: 1` by default. Only animate a subtle `y: 12 -> 0` entrance once on mount using `useGSAP()` with `clearProps: 'transform'`.
