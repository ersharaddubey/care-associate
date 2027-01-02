/** Builds public page content as native React elements and applies stable CMS text keys. */
import { Children, Fragment, cloneElement, createElement, isValidElement } from 'react';
import AfterBook from '../src/site/partials/after-book.jsx';
import BannerCards from '../components/BannerCards.jsx';
import { pageComponents } from './site-pages.generated.js';

const TEXT_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'p', 'li', 'summary', 'b', 'strong', 'small', 'span', 'div', 'a', 'td', 'th', 'label']);
const SKIP = new Set(['script', 'style', 'svg', 'button']);
const KEY_SCOPE = { home: 'home2', about: 'about2', contact: 'contact2' };
const INCLUDE = /^\{\{>\s*after-book\s*\}\}$/;

function flatten(children, out = []) {
  for (const child of Children.toArray(children)) {
    if (typeof child === 'string' || typeof child === 'number') {
      const value = String(child);
      if (INCLUDE.test(value.trim())) flatten(createElement(AfterBook), out);
      else if (typeof out.at(-1) === 'string') out[out.length - 1] += value;
      else out.push(value);
    } else if (isValidElement(child)) {
      if (child.type === Fragment) flatten(child.props.children, out);
      else if (typeof child.type === 'function') {
        // Server components are inlined so their text can be CMS-tagged. A
        // client component throws when called on the server; keep it as an
        // opaque leaf instead (its content renders on the client).
        try {
          flatten(child.type(child.props), out);
        } catch {
          out.push(child);
        }
      }
      else if (child.type !== 'ca-comment') out.push(child);
    }
  }
  return out;
}
function walk(node, scope, counters) {
  if (!isValidElement(node)) return node;
  const nextScope = node.props.id === 'after-book' ? 'global.after3' : scope;
  const extra = {};
  for (const [key, value] of Object.entries(node.props)) if (key.startsWith('data-') && value === true) extra[key] = '';
  const { type, props } = node;
  const kids = flatten(props.children);
  const elements = kids.filter(isValidElement);
  if (SKIP.has(type) || (type === 'nav' && props.className === 'crumbs')) return cloneElement(node, extra);
  const texts = kids.filter((value) => typeof value === 'string' && value.trim());
  if (TEXT_TAGS.has(type) && texts.length === 1 && elements.every((element) => element.type === 'svg') && !/^\d{1,3}$/.test(texts[0].trim())) {
    counters[nextScope] = (counters[nextScope] || 0) + 1;
    extra['data-cms'] = `${nextScope}.${props['data-cms-key'] || counters[nextScope]}`;
    extra['data-cms-key'] = undefined;
    return cloneElement(node, extra, ...kids);
  }
  if (!elements.length) return cloneElement(node, extra);
  return cloneElement(node, extra, ...kids.map((child) => walk(child, nextScope, counters)));
}
export function tagCmsContent(children, scope) {
  const counters = {};
  return flatten(children).map((node) => walk(node, scope, counters));
}
// Every inner-page banner shows the same service cards as the homepage banner.
// Added after CMS tagging so existing CMS text keys keep their numbers.
function withBannerCards(node) {
  if (!isValidElement(node) || node.type !== 'section' || !String(node.props.className).split(' ').includes('hero')) return node;
  return cloneElement(node, {}, ...Children.toArray(node.props.children), createElement(BannerCards, { key: 'banner-cards' }));
}
// Legal and grievance pages have no photo of their own: show one below their banner.
const PAGE_PHOTOS = {
  'privacy-policy': 'photo-1450101499163-c8848c66ca85',
  terms: 'photo-1454165804606-c3d57bc86b40',
  'refund-cancellation': 'photo-1554224155-6726b3ff858f',
  grievance: 'photo-1521791136064-7986c2920216',
};
export default async function nativeMain(slug) {
  const name = slug.replace(/\.html$/, '') || 'home';
  const Body = pageComponents[name];
  if (!Body) throw new Error(`Unknown public site page: ${name}`);
  const nodes = tagCmsContent(createElement(Body), KEY_SCOPE[name] || name).map(withBannerCards);
  if (PAGE_PHOTOS[name]) nodes.splice(1, 0, createElement('img', { key: 'page-photo', className: 'page-photo', src: `https://images.unsplash.com/${PAGE_PHOTOS[name]}?auto=format&fit=crop&q=80&w=1200`, alt: '', loading: 'lazy' }));
  return nodes;
}
