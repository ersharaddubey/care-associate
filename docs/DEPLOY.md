# Deploying (Vercel)

One repo, two Vercel projects. Each project has its own **Root Directory** and its own `vercel.json`.

| Project | Root Directory | Config | Build | Output |
|---|---|---|---|---|
| Website (careassociate.in) | `client` | `client/vercel.json` | `bash build.sh` | `dist` |
| API (server-beryl-three-35) | `server` | `server/vercel.json` | none (Express entry) | n/a |

Leave "Include source files outside of the Root Directory" at its default (on).

## Environment
- Website: nothing required. The API URL is `apiUrl` in `client/site.config.json` (override with `VITE_API_URL`).
- API: see `server/.env.example` / README. Optional flags: `ENABLE_COMPANY_PANEL=1`.

## Changing the API domain
Update `apiUrl` in `client/site.config.json`, `expo.extra.apiUrl` in `mobile-app/app.json`, and the `connect-src` entry of the CSP in `client/vercel.json`.

## Cut-over from the old layout (root `vercel.json`)
1. Website project -> Settings -> General -> Root Directory = `client` (leave Build/Output overrides empty so `client/vercel.json` is used).
2. API project -> Root Directory = `server`.
3. Redeploy both and check `/`, `/dashboard/`, `/admin/` and `/api/health`.
4. Then delete the root `vercel.json` (it is kept only so the old layout keeps working until step 1 is done).
