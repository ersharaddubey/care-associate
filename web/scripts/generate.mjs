import fs from 'node:fs';
import { execSync } from 'node:child_process';

execSync('npx tailwindcss -i tailwind.src.css -o tailwind.css --minify', { stdio: 'inherit' });
await import('../tools/generate-cms-content.mjs');

fs.rmSync('public', { recursive: true, force: true });
fs.mkdirSync('public/.well-known', { recursive: true });
for (const file of ['icon.svg', 'favicon.svg', 'logo-icon.png', 'og-image.png', 'robots.txt', 'sitemap.xml', 'global.css', 'theme-polish.css', 'menu.css', 'service.css', 'polish.css', 'footer-design.css', 'site-design.css', 'tailwind.css']) {
  fs.copyFileSync(file, `public/${file}`);
}
fs.cpSync('assets', 'public/assets', { recursive: true });
fs.copyFileSync('.well-known/assetlinks.json', 'public/.well-known/assetlinks.json');
fs.copyFileSync('content.default.json', 'public/content.json');
