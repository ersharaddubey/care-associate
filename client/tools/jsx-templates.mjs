/** Renders the React components in src/site to static HTML at build time (keeps SEO and CMS keys). */
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

export async function loadTemplates(root) {
  const vite = await createServer({ root, optimizeDeps: { noDiscovery: true }, configFile: false, appType: 'custom', logLevel: 'error', plugins: [react()], server: { middlewareMode: true, hmr: false, watch: null } });
  const out = {};
  try {
    for (const kind of ['pages', 'partials']) {
      out[kind] = {};
      for (const file of fs.readdirSync(path.join(root, 'src/site', kind)).filter((f) => f.endsWith('.jsx')).sort()) {
        const mod = await vite.ssrLoadModule(`/src/site/${kind}/${file}`);
        out[kind][file.slice(0, -4)] = renderToStaticMarkup(createElement(mod.default))
          .replace(/<link rel="preload" as="image"[^>]*>/g, '') // React 19 adds these; the templates had none
          .replace(/<ca-comment data-v="([^"]*)"><\/ca-comment>/g, (_, v) => `<!--${v.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')}-->`)
          .replace(/\{\{&gt;/g, '{{>') // keep {{> partial}} includes
          .replace(/(\sdata-[\w-]+)="true"/g, '$1=""')
          .replace(/&#x27;/g, "'");
      }
    }
  } finally {
    await vite.close();
  }
  return out;
}
