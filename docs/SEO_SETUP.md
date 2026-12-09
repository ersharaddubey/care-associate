# SEO and company details setup

All settings live in `web-client/site.config.json`. After editing, run `bash web-client/build.sh` (Vercel does this on deploy).
`robots.txt`, `sitemap.xml`, canonical tags, social tags and structured data are generated automatically.

## 1. Fill in company details (needed before launch)
In `site.config.json` set `company.legalName`, `company.address` (line1, city, state, pincode) and `company.registrations`
(for example `{ "label": "CIN", "value": "..." }`, GSTIN, Udyam, whatever applies). The footer and the LocalBusiness
structured data show only what is filled in; empty fields are never shown. `social` can hold your real profile URLs.

## 2. Submit to Google Search Console (one-time, done by the site owner)
1. Open https://search.google.com/search-console and add a **Domain** property for `careassociate.in`.
2. Verify it with the DNS TXT record Google gives you (or paste the HTML-tag token into `googleSiteVerification`
   in `site.config.json` if you prefer a URL-prefix property).
3. Sitemaps, then add `https://careassociate.in/sitemap.xml`, then Submit.
4. After deploy, use URL Inspection on `https://careassociate.in/` and click Request indexing.

## 3. Proof numbers on the homepage
`GET /api/public/stats` returns real counts only. A figure is hidden until it reaches its minimum
(defaults: 10 completed bookings, 3 verified associates, 5 reviews; change with `PUBLIC_STATS_MIN_*` in the server env).
Until then the section stays hidden. No rating markup is added to structured data.
Showing review text publicly needs patient consent first; it is not built yet.

## 4. WhatsApp
The free number works for now. Move to the WhatsApp Business Platform (API) when message volume grows.
