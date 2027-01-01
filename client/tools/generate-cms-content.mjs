import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { parse } from 'node-html-parser';
const slides = JSON.parse(fs.readFileSync(new URL('./slides.defaults.json', import.meta.url), 'utf8'));

const root = process.cwd();
const temp = path.join(root, '.generated-cms');
const render = async (kind, name) => {
  const input = path.join(root, 'src/site', kind, name + '.jsx');
  const output = path.join(temp, kind, name + '.mjs');
  fs.mkdirSync(path.dirname(output), { recursive: true });
  await build({ entryPoints: [input], outfile: output, bundle: true, format: 'esm', jsx: 'automatic', external: ['react', 'react/*'], logLevel: 'error' });
  const mod = await import(pathToFileURL(output).href + '?v=' + Date.now());
  return renderToStaticMarkup(createElement(mod.default))
    .replace(/<link rel="preload" as="image"[^>]*>/g, '')
    .replace(/<ca-comment[^>]*><\/ca-comment>/g, '')
    .replace(/\{\{&gt;\s*after-book\s*\}\}/g, '<!--CA_AFTER_BOOK-->')
    .replace(/&#x27;/g, "'");
};

const TAGS = new Set(['H1','H2','H3','H4','P','LI','SUMMARY','B','STRONG','SMALL','SPAN','DIV','A','TD','TH','LABEL']);
const SKIP = new Set(['SCRIPT','STYLE','SVG','BUTTON']);
const fields = {};
const counters = {};
function tagRegion(node, scope, page) {
  const visit = (el) => {
    for (const child of el.childNodes || []) {
      if (child.nodeType !== 1) continue;
      const tag = child.tagName;
      if (SKIP.has(tag) || (tag === 'NAV' && child.getAttribute('class') === 'crumbs')) continue;
      const elements = child.childNodes.filter((n) => n.nodeType === 1);
      const texts = child.childNodes.filter((n) => n.nodeType === 3 && n.text.trim());
      if (TAGS.has(tag) && texts.length === 1 && elements.every((n) => n.tagName === 'SVG') && !/^\d{1,3}$/.test(texts[0].text.trim())) {
        const n = counters[scope] = (counters[scope] || 0) + 1;
        const key = scope + '.' + (child.getAttribute('data-cms-key') || n);
        child.removeAttribute('data-cms-key');
        child.setAttribute('data-cms', key);
        fields[key] = { page, tag: tag.toLowerCase(), text: texts[0].text.trim() };
      } else if (elements.length) visit(child);
    }
  };
  visit(node);
}
const content = { version: 1, pages: [{ id: 'global', name: 'Header, footer & steps (all pages)' }], fields, sliders: {} };
tagRegion(parse(await render('partials', 'header')), 'global.head', 'global');
const footer = parse(await render('partials', 'footer'));
// The call-to-action and brand row are not CMS fields; the site tags only the block below them.
footer.querySelector('.ft-lead')?.remove();
tagRegion(footer, 'global.ftr', 'global');
tagRegion(parse(await render('partials', 'after-book')), 'global.after3', 'global');

const pageFiles = fs.readdirSync(path.join(root, 'src/site/pages')).filter((f) => f.endsWith('.jsx')).sort();
for (const file of pageFiles) {
  const slug = file.slice(0, -4);
  if (slug === '404' || slug === 'dashboard') continue;
  const dom = parse(await render('pages', slug));
  dom.querySelector('#after-book')?.remove();
  const scope = ({ home: 'home2', about: 'about2', contact: 'contact2' })[slug] || slug;
  tagRegion(dom, scope, slug);
  const label = slug === 'home' ? 'Home' : slug.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join(' ');
  content.pages.push({ id: slug, name: label });
  content.sliders[slug] = [slides.first[slug] || slides.first.home, ...slides.common, slides.last];
}
content.pages.sort((a, b) => a.id === 'global' ? -1 : b.id === 'global' ? 1 : a.id === 'home' ? -1 : b.id === 'home' ? 1 : a.name.localeCompare(b.name));
fs.writeFileSync(path.join(root, 'content.default.json'), JSON.stringify(content, null, 1));
fs.rmSync(temp, { recursive: true, force: true });
console.log('Generated CMS defaults: ' + Object.keys(fields).length + ' editable text fields across ' + (content.pages.length - 1) + ' public pages.');
