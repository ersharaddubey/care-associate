# Care Associate — Security & Dependency Review

_Generated as part of the full-site audit. Branch: `arena/cb1913fc-care-associate`._

## 1. Application architecture

- The Next.js app (`web/`) is a **frontend shell**. It holds no API routes of its
  own and stores no credentials client-side.
- All dynamic data (CMS content, emergency requests, dashboard) is served by an
  **external backend** configured via `NEXT_PUBLIC_API_URL`.
- Admin edits (`CmsPage.jsx`) authenticate with a signed-in admin token passed
  from the backend; there is **no password or secret embedded in the bundle**.
- `process.env.NEXT_PUBLIC_API_URL` is baked into the client bundle at build
  time (Next.js `NEXT_PUBLIC_*` behaviour). In production this is the deployed
  backend origin, not a secret.

## 2. Findings — low / informational

### 2.1 `dangerouslySetInnerHTML` in `jobs.jsx`
A small inline `<script>` uses `dangerouslySetInnerHTML` to wire a client-side
job-search filter. The injected HTML is a **hard-coded, static string** — it does
not consume any user or network input, so it is **not an XSS vector**.
**Recommendation:** keep, but prefer moving this to a normal external module or
`onInput` handler in `site-behaviour.js` for consistency and to avoid the
`dangerouslySetInnerHTML` flag entirely. No immediate risk.

### 2.2 Inline Google Fonts `@import`
`web/global.css` line 1 loads fonts via a Google Fonts `@import`. This is
standard and not a security issue. **Recommendation (perf):** preconnect/preload
the font origin from the site layout to shave first-paint latency.

### 2.3 External images (Unsplash)
Inner-page hero/service images use `https://images.unsplash.com/...` URLs.
No integrity issue, but it adds a third-party dependency to the critical path.
**Recommendation:** see the image-cleanup note — pin to the local
`web/assets/slides/` set or a pinned CDN with `integrity` where practical.

## 3. Dependency audit (`npm audit`)

**6 vulnerabilities, all transitive, all requiring `--force` to fix.**

| Package    | Severity | Source                 | Advisory summary                                                               |
|------------|----------|------------------------|---------------------------------------------------------------------------------|
| `css-what` | high     | `node-html-parser`     | CSS injection in selectors + deeply-nested selector call-stack overflow (3)     |
| `domutils` | high     | `node-html-parser`     | Excessive CPU / call-stack overflow on deeply-nested or wide documents (5)      |
| `postcss`  | high     | `next` → `postcss`     | PostCSS vulnerability in the Next.js dependency chain                          |

**Why not auto-fixed:**
- `node-html-parser@9.1.0` (which would clear `css-what`/`domutils`) is a
  **breaking major** upgrade with API changes; `CmsPage.jsx` relies on the
  current parser behaviour.
- The `postcss` fix would pull `next@16.5.3`, a **major Next.js upgrade** that
  requires its own migration pass and cannot be safely applied mid-audit.

**Exposure assessment:** these advisories are DoS-class (parser stack / CPU
exhaustion on malicious input). The site's parser use (`CmsPage.jsx`) only
parses CMS-authored content, not untrusted public input, so **practical risk is
low**. Treat as a scheduled upgrade, not a blocking fix.

**Recommended action (tracked, not applied now):**
1. Schedule a `node-html-parser` major upgrade in a dedicated PR; run the full
   Playwright suite + `npm run build` against it.
2. Plan the Next.js 16 migration separately.
3. Re-run `npm audit` after each; confirm 0 vulns.

## 4. Build / config hygiene

- `npm run build` **passes** (52 routes) with the required inline env:
  `NEXT_PUBLIC_API_URL=... NEXT_PUBLIC_SITE_URL=...`.
- The `verify-next-migration.mjs` guard passes (single Manrope typeface,
  token-based design system).
- No `.env` file is committed; env is injected at build/run time.

## 5. Summary

| Area                        | Status        | Action |
|-----------------------------|---------------|--------|
| Hardcoded secrets           | ✅ None       | —      |
| App API routes / auth      | ✅ External backend | —  |
| XSS (`dangerouslySetInnerHTML`) | ✅ Static string, low risk | Refactor later |
| Dependency vulnerabilities | ⚠️ 6 transitive | Scheduled upgrade (breaking) |
| Build / config             | ✅ Passing    | —      |

**Bottom line:** the frontend is clean — no secrets, no real injection surface,
build green. The only open items are transitive dependency advisories that need
a scheduled major-upgrade PR rather than a force-fix.
