# Deploying (Vercel)

The repository contains two independently deployed services. Each Vercel project must use its own **Root Directory** and configuration.

| Project | Root Directory | Config | Build | Output |
|---|---|---|---|---|
| Website (careassociate.in) | `web` | `web/vercel.json` | `npm run build` | Next.js default |
| API (server-beryl-three-35) | `server` | `server/vercel.json` | none (Express entry) | n/a |

Leave "Include source files outside of the Root Directory" at its default (on).

## Environment

- Website: set `NEXT_PUBLIC_API_URL` only when the API URL differs from `apiUrl` in `web/site.config.json`.
- API: see `server/.env.example` and the root README.

## Changing the API domain

Update `apiUrl` in `web/site.config.json`, `expo.extra.apiUrl` in `mobile-app/app.json`, and the `connect-src` entry in `web/vercel.json`.

## Deployment checks

After deploying, verify:

- Website: `/`, a public service page, `/dashboard/` and `/admin/`.
- API: `/api/health`.
- Website-to-API requests use the expected `NEXT_PUBLIC_API_URL` or the configured `site.config.json` default.

The website is a native Next.js App Router application. Do not configure the old `client/` directory or the former HTML-renderer build commands.
