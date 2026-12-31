# Care Associate — Next.js + Tailwind

Pure **Next.js 15 (App Router)** + **Tailwind CSS v4**.
No static HTML templates, no `polish.css` / `glass.css` / `global.css` component styles.

## Stack

- Next.js 15 + React 19
- Tailwind v4 (`@import "tailwindcss"` + `@theme` tokens only in `app/globals.css`)
- TypeScript

## Commands

```bash
cd web
npm install
npm run dev    # http://localhost:3000
npm run build
```

## Design rules

- **One CSS file:** `app/globals.css` (tokens only)
- All UI: Tailwind utility classes in TSX
- Brand: `#1A66B8` / `#0F4C8A` / `#2B7DE0`

## Migration status

| Area | Status |
|------|--------|
| Layout, Header, Footer, Home | Done |
| Services index, Contact, How it works | Done |
| Remaining marketing pages (~45) | Port from `client/src/site/pages/*` |
| Dashboard SPA (`main.jsx`) | Placeholder → port as client components |
| Old Vite static pipeline | Keep in `client/` until cutover |

## Vercel

Point a new project (or switch root) to **`web/`**.
Keep the old `client/` project until full page parity.
