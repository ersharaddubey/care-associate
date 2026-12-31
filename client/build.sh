#!/usr/bin/env bash
# Builds the whole website (public pages + /dashboard + /admin) into client/dist
# Vercel project "website": Root Directory = client, build command = bash build.sh, output = dist (see client/vercel.json, docs/DEPLOY.md)
set -euo pipefail
cd "$(dirname "$0")"
# One API URL for everything: client/site.config.json "apiUrl" (override with VITE_API_URL).
export VITE_API_URL="${VITE_API_URL:-$(node -p "JSON.parse(require('fs').readFileSync('site.config.json','utf8')).apiUrl")}"
DIST="$PWD/dist"

npm install --no-audit --no-fund
npx tailwindcss -i tailwind.src.css -o tailwind.css --minify
node tools/render-pages.mjs
# Public legal pages, including refund-cancellation, are generated from shared-layout templates.

rm -rf "$DIST"
mkdir -p "$DIST"
mkdir -p "$DIST/.well-known"
cp .well-known/assetlinks.json "$DIST/.well-known/assetlinks.json"
cp home.html "$DIST/index.html"
cp 404.html "$DIST/404.html"
cp icon.svg favicon.svg logo-icon.png og-image.png robots.txt sitemap.xml global.css site.js theme-polish.css menu.css service.css polish.css footer-design.css site-design.css tailwind.css "$DIST/"
cp -R pages/* "$DIST/"
cp privacy-policy.html terms.html refund-cancellation.html "$DIST/"
cp content.default.json "$DIST/content.json"
cp -R assets "$DIST/assets"

npx vite build --base=/dashboard/ --outDir "$DIST/dashboard" --emptyOutDir

# /admin is the same app, opened in admin-console mode (admin sign-in + website content editor)
mkdir -p "$DIST/admin"
cp "$DIST/dashboard/index.html" "$DIST/admin/index.html"

node tools/verify-build.mjs

echo "Done. Deploy the folder: $DIST"
