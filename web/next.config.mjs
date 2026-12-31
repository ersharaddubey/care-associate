import fs from 'node:fs';

const site = JSON.parse(fs.readFileSync(new URL('./site.config.json', import.meta.url)));
const old = JSON.parse(fs.readFileSync(new URL('./redirects-headers.json', import.meta.url)));

export default {
  trailingSlash: true,
  env: { NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || site.apiUrl },
  redirects: async () => old.redirects,
  headers: async () => (process.env.NODE_ENV === 'production' ? old.headers : []),
};
