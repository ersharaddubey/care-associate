#!/usr/bin/env bash
# Builds the whole website (public pages + /dashboard + /admin) into <repo>/dist
# Vercel runs:  bash web-client/build.sh   with output directory "dist"  (settings live in the Vercel project)
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$(cd .. && pwd)"
DIST="$ROOT/dist"

npm install --no-audit --no-fund
node tools/render-pages.mjs
# Public legal pages, including refund-cancellation, are generated from shared-layout templates.

rm -rf "$DIST"
mkdir -p "$DIST"
cp home.html "$DIST/index.html"
cp icon.svg favicon.svg logo-icon.png og-image.png robots.txt sitemap.xml global.css site.js slider-dots-fix.css theme-polish.css cinematic-slider.css "$DIST/"
cp -R pages/* "$DIST/"
cp privacy-policy.html terms.html refund-cancellation.html "$DIST/"
cp content.default.json "$DIST/content.json"
cp -R assets "$DIST/assets"
mkdir -p "$DIST/company" && cp company.html "$DIST/company/index.html" && cp src/admin-sidebar-match.css "$DIST/company/auth.css"

VITE_API_URL="${VITE_API_URL:-https://server-beryl-three-35.vercel.app}" \
  npx vite build --base=/dashboard/ --outDir "$DIST/dashboard" --emptyOutDir

# /admin is the same app, opened in admin-console mode (admin sign-in + website content editor)
mkdir -p "$DIST/admin"
cp "$DIST/dashboard/index.html" "$DIST/admin/index.html"

node tools/verify-build.mjs

echo "Done. Deploy the folder: $DIST"
