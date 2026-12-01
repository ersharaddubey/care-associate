#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/web-client"
npm install --no-audit --no-fund
mkdir -p "$ROOT/dist"
cp home.html "$ROOT/dist/index.html"
cp icon.svg favicon.svg site.css site.js "$ROOT/dist/"
mkdir -p "$ROOT/dist"
cp -R pages/* "$ROOT/dist/"
VITE_API_URL="${VITE_API_URL:-https://server-beryl-three-35.vercel.app}" npx vite build --base=/app/ --outDir "$ROOT/dist/app" --emptyOutDir
