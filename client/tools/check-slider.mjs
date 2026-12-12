/**
 * Lightweight automation checks for the public cinematic slider.
 * Exit 1 on failure so CI can block a broken build.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

function must(cond, msg) {
  if (!cond) errors.push(msg);
}

const css = fs.readFileSync(path.join(root, 'cinematic-slider.css'), 'utf8');
must(css.includes('100dvh') || css.includes('100vh'), 'cinematic-slider.css must use full viewport height');
must(css.includes('object-fit'), 'cinematic-slider.css must set image fit');

const site = fs.readFileSync(path.join(root, 'site.js'), 'utf8');
must(site.includes('setInterval'), 'site.js must autoplay slides with setInterval');
must(site.includes('initSlider'), 'site.js must define initSlider');
must(!/matches\(':hover'\)/.test(site), 'autoplay must not stop only because the mouse is hovering');

const pages = [
  'home.html',
  'pages/services/index.html',
  'pages/about/index.html',
  'pages/contact/index.html',
];
for (const rel of pages) {
  const file = path.join(root, rel);
  must(fs.existsSync(file), `missing ${rel}`);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  must(html.includes('data-slider'), `${rel} must include a data-slider section`);
  must(html.includes('cinematic-slider.css'), `${rel} must load cinematic-slider.css`);
}

if (errors.length) {
  console.error('Slider checks failed:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}
console.log('Slider checks passed (' + pages.length + ' pages, CSS + autoplay).');
