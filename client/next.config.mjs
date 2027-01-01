import fs from 'node:fs';

const site = JSON.parse(fs.readFileSync(new URL('./site.config.json', import.meta.url)));
const old = JSON.parse(fs.readFileSync(new URL('./redirects-headers.json', import.meta.url)));

export default {
  trailingSlash: true,
  env: { NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || site.apiUrl },
  redirects: async () => old.redirects,
  headers: async () => (process.env.NODE_ENV === 'production' ? old.headers : []),
  // pages.js reads these JSX files at runtime to build the public page index.
  // Include them in Vercel's serverless function trace so /dashboard and
  // other routes that load the shared page module do not fail with ENOENT.
  outputFileTracingIncludes: {
    '/*': ['./src/site/pages/**/*.jsx'],
  },
};
