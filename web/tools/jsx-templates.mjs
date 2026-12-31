/** Renders the React components in src/site to static HTML (keeps SEO and CMS keys). */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

export async function loadTemplates(root) {
  const tmp = path.join(root, '.generated-jsx');
  const out = {};
  try {
    for (const kind of ['pages', 'partials']) {
      out[kind] = {};
      for (const file of fs.readdirSync(path.join(root, 'src/site', kind)).filter((f) => f.endsWith('.jsx')).sort()) {
        const outfile = path.join(tmp, kind, file.replace('.jsx', '.mjs'));
        await build({ entryPoints: [path.join(root, 'src/site', kind, file)], outfile, bundle: true, format: 'esm', jsx: 'automatic', external: ['react', 'react/*'], logLevel: 'error' });
        const mod = await import(pathToFileURL(outfile).href);
        out[kind][file.slice(0, -4)] = renderToStaticMarkup(createElement(mod.default))
          .replace(/<link rel="preload" as="image"[^>]*>/g, '')
          .replace(/<ca-comment data-v="([^"]*)"><\/ca-comment>/g, (_, v) => `<!--${v.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')}-->`)
          .replace(/\{\{&gt;/g, '{{>')
          .replace(/(\sdata-[\w-]+)="true"/g, '$1=""')
          .replace(/&#x27;/g, "'");
      }
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return out;
}
