# Deploying whiteforge-site (Cloudflare Workers Static Assets)

Infra/deploy notes only — not website content. Hosting decision: **Cloudflare** (Workers Static Assets).

## What's configured
- `wrangler.json` — assets-only Worker serving `./dist`, `html_handling: auto-trailing-slash`
  (clean directory URLs, matching the old GitHub Pages behaviour), `not_found_handling: 404-page`
  (serves `dist/404.html`).
- `public/_headers` → `dist/_headers` — security headers for all routes (nosniff, `X-Frame-Options: DENY`,
  Referrer-Policy, HSTS, Permissions-Policy, COOP) + immutable caching for `/_astro/*` and `/fonts/*`.
  CSP is deferred to payment cutover (final third-party origins unknown until Polar is wired).
- Astro generates `sitemap-index.xml` + `robots.txt`; `404.html`, canonical/OG/JSON-LD are in the build.

## Build + validate (safe, no deploy)
```
npm run build                 # → dist/ (Astro)
npx wrangler deploy --dry-run  # validates config + assets; contacts no account
```
Last validated: reads 181 files from `dist`, no bindings, exits — config OK.

## Deploy (GATED — requires explicit approval)
Production deploy is an approval checkpoint (see WHITEFORGE-PROGRAMME.md §D). When approved:
1. **Auth to the Whiteforge Cloudflare account** (NOT the personal one): either
   `export CLOUDFLARE_ACCOUNT_ID=<Whiteforge account id>` + a scoped API token (Workers Scripts + Account Read),
   or `wrangler login` and select the Whiteforge account.
2. `npx wrangler deploy` → creates/updates the `whiteforge-site` Worker + uploads `dist`.
3. **Custom domain** (apex `whiteforgetech.co.uk`) requires moving nameservers to Cloudflare —
   a **separate, gated DNS cutover**. Preserve the MX/SPF/DMARC + Google-site-verification TXT records
   exactly (see WHITEFORGE-INFRASTRUCTURE.md §1.3 / §2d).
- **Rollback:** Workers retains prior deployments — promote a previous version in the dashboard.

## Do NOT (without explicit approval)
Production deploy · nameserver/DNS changes · anything affecting live email records.
