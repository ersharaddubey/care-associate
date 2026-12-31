/** Builds a page's <main> from its JSX as real React elements, adding the CMS keys. */
import { Children, Fragment, cloneElement, createElement, isValidElement } from 'react';
import AfterBook from '../src/site/partials/after-book.jsx';

const TEXT_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'p', 'li', 'summary', 'b', 'strong', 'small', 'span', 'div', 'a', 'td', 'th', 'label']);
const SKIP = new Set(['script', 'style', 'svg', 'button']);
const KEY_SCOPE = { home: 'home2', about: 'about2', contact: 'contact2' };
const INCLUDE = /^\{\{>\s*after-book\s*\}\}$/;

// Expand components and fragments; merge neighbouring strings the way an HTML parser does.
function flatten(children, out = []) {
  for (const c of Children.toArray(children)) {
    if (typeof c === 'string' || typeof c === 'number') {
      const text = String(c);
      if (INCLUDE.test(text.trim())) flatten(createElement(AfterBook), out);
      else if (typeof out.at(-1) === 'string') out[out.length - 1] += text;
      else out.push(text);
    } else if (isValidElement(c)) {
      if (c.type === Fragment) flatten(c.props.children, out);
      else if (typeof c.type === 'function') flatten(c.type(c.props), out);
      else if (c.type !== 'ca-comment') out.push(c);
    }
  }
  return out;
}

function walk(node, scope, counters) {
  if (!isValidElement(node)) return node;
  const after = node.props.id === 'after-book';
  if (after) scope = 'global.after3';
  const extra = {};
  for (const [k, v] of Object.entries(node.props)) if (k.startsWith('data-') && v === true) extra[k] = '';
  const { type, props } = node;
  const kids = flatten(props.children);
  const elements = kids.filter(isValidElement);
  if (SKIP.has(type) || (type === 'nav' && props.className === 'crumbs')) return cloneElement(node, extra);
  const texts = kids.filter((k) => typeof k === 'string' && k.trim());
  if (TEXT_TAGS.has(type) && texts.length === 1 && elements.every((e) => e.type === 'svg') && !/^\d{1,3}$/.test(texts[0].trim())) {
    counters[scope] = (counters[scope] || 0) + 1;
    extra['data-cms'] = `${scope}.${props['data-cms-key'] || counters[scope]}`;
    extra['data-cms-key'] = undefined;
    return cloneElement(node, extra, ...kids);
  }
  if (!elements.length) return cloneElement(node, extra);
  return cloneElement(node, extra, ...kids.map((k) => walk(k, scope, counters)));
}

export default async function nativeMain(slug) {
  const name = slug.replace(/\.html$/, '') || 'home';
  const { default: Body } = await import(`../src/site/pages/${name}.jsx`);
  const counters = {};
  return flatten(createElement(Body)).map((n) => walk(n, KEY_SCOPE[name] || name, counters));
}
