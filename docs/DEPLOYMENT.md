# Deployment

## Overview
- Project: svlab-online-web (SV Lab marketing site)
- Environments: production
- Deploy branch: `main`
- Deploy trigger: CI on push to `main` (also `workflow_dispatch`)
- CI on the Studio's Forgejo: `.forgejo/workflows/check.yml`, the same gate as the `build` script, nightly at 22:00 UTC
  (23:00 Europe/Warsaw) and on dispatch, no deploy step ([decision D-2](decisions.md)). It needs a Forgejo runner with
  the label `linux-light` that serves `ssheleg` repositories.

## Platforms / targets
| Env | Platform | App / service | Region | Notes |
|-----|----------|---------------|--------|-------|
| production | GitHub Pages | `ssheleg/svlab-online-web` | — | Apex `svlab.online` via `public/CNAME`; DNS on Cloudflare |

## Pre-deploy gate
Commands that must pass before deploying:
- Type check + build: `npm run build` (runs `npm test`, `astro check`, `astro build`, then `scripts/check-site.mjs`; `prebuild` regenerates OG PNGs)
- Lint: none configured
- Tests: `npm test` — `node --test tests/*.test.mjs` (analytics client), also run inside `npm run build`
- `check-site.mjs` fails the build if the Aptabase App Key placeholder was not replaced (see [`analytics.md`](analytics.md))

## Deploy steps
1. Ensure working tree is clean on `main` with all release commits.
2. `git push origin main`
3. GitHub Actions workflow `.github/workflows/deploy.yml` runs:
   - `build` — `withastro/action@v3` (Node `^22.23.4`, the floor Astro 7 enforces; npm)
   - `deploy` — `actions/deploy-pages@v4` to the `github-pages` environment
4. Wait for the workflow to finish green (`gh run watch`).

## Environment variables / secrets
- Stored in: none required for the static build
- GitHub Pages / Actions use built-in `pages: write` and `id-token: write` permissions from the workflow

## Migrations / release-phase commands
- None (static site)

## Post-deploy verification
- Health check URL: `https://svlab.online/` → expected HTTP 200 and updated footer/content
- Analytics: open `https://svlab.online/`, then `scripts/stats.sh 1 "SV Lab"` in `sshlg-analytics` shows `release.events` > 0 (see [`analytics.md`](analytics.md)); growth's `events.list` for app `svlab` (production) shows `page_view` installs > 0
- CI: workflow name `Deploy site to GitHub Pages` — `gh run list --workflow=deploy.yml --limit 3`
- Forgejo CI: workflow `Check`, runs listed at `/repos/ssheleg/svlab-online-web/actions/runs` of the Forgejo API
- Custom domain: GitHub Pages settings should show published at `https://svlab.online`

## Rollback
1. `git revert <bad-sha>` on `main` (or reset only if the bad commit was never pushed and user explicitly allows)
2. `git push origin main`
3. Wait for the deploy workflow to republish the previous site

## Contacts / ownership
- Owner: Siarhei Sheleh (`contact@svlab.online`)

## Bridge: Cloudflare Worker while GitHub Actions is locked (since 2026-12-02)

GitHub Actions on the `ssheleg` account refuses to start jobs ("account is locked due to a billing issue", run
`46523400013`, 2026-11-30), so the Pages workflow cannot publish. The zone `svlab.online` is proxied by Cloudflare, so the
built site is served as static assets of the Worker `svlab-online-web` ([wrangler.jsonc](../wrangler.jsonc)) on the route
`svlab.online/*`, in front of the GitHub Pages origin. `www.svlab.online` still reaches GitHub Pages, which redirects to
the apex.

Credentials, by name only (Observatory vault, issued 2026-12-02 through `tools/cloudflare.py`, 30 days):
`svlab-online-web/prod/CLOUDFLARE_API_TOKEN` (Workers Scripts Write on the account) and
`svlab-online-web/prod/CF_WORKERS_ROUTES_TOKEN` (Workers Routes Write on the zone only).

Deploy (build on the Mac Studio, where installs are allowed):

1. A clean install and `npm run build` (tests, `astro check`, `check-site`) must pass.
2. `npx --yes wrangler@4 deploy` with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment, the token
   taken through `use_secret.py run --env prod svlab-online-web CLOUDFLARE_API_TOKEN -- ...` and never printed.
3. The route `svlab.online/*` to `svlab-online-web` exists once; create it with the routes token
   (`POST /zones/{zone}/workers/routes`) only if it is missing.
4. Verify: `curl -sI https://svlab.online/products/` answers 200 and the page reads as built.

Leaving the bridge, once GitHub billing is cleared: run the Pages workflow on `main`, confirm it is green, then delete the
route (`DELETE /zones/{zone}/workers/routes/{id}`) and the Worker. While the route exists, a Pages deploy is NOT what
visitors of the apex see: every change must also go through the bridge deploy above.
