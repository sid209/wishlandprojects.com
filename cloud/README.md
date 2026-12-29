# Wishora cloud (Cloudflare Pages + KV)

Public address: **https://wishora-app.pages.dev**

## What is here

| Path | Purpose |
|---|---|
| `wrangler.toml` | Pages project `wishora-app`, KV binding `WISHORA_KV` (`6725a236c8e542459622c06591270e54`) |
| `functions/api/[[route]].js` | Wish API: `POST /api/wish`, `GET /api/wish/<id>`, `POST /api/wish/<id>/claim`. Geo analytics: `POST /api/geo/track` (anonymous install id + coarse edge location), `GET /api/geo/report` (anonymised list) |
| `public/` | A copy of the wishora web app that gets deployed |

## Geo analytics

- `wishora/js/core/geo.js` creates a random anonymous install id (`wishora.vid` in local storage) and posts it once per app open to `/api/geo/track` (skipped when Do Not Track is set or cloud is off).
- The backend reads the coarse location Cloudflare already attaches to the request (`request.cf`: city, region, country, rounded lat/lon, timezone/colo), keeps a counter per install id under `geo:u:<vid>` in `WISHORA_KV`, and never stores the IP address or precise GPS coordinates.
- A public dashboard HTML file lives on GitHub at `sid209/sid209.github.io` → `wishora/index.html` (served at `https://dreamersanddoersdevs.com/wishora/`) and reads `GET /api/geo/report` live. Set an optional `GEO_KEY` secret on the Pages project to require `?key=` on the report endpoint.
- Delete records: `wrangler kv key delete --namespace-id 6725a236c8e542459622c06591270e54 --remote "geo:u:<vid>"`.

The app side lives in `wishora/js/cloud-config.js` (public base URL) and `wishora/js/core/cloud.js` (publish / fetch / claim).

## How sharing works

1. Saving a wish publishes it to KV under its unguessable 128-bit id.
2. The share link / QR points at `https://wishora-app.pages.dev/#/w/<id>`.
3. The receiver's app (or any browser) fetches it, keeps a local copy, and - after the PIN (if any) - calls `claim`, which deletes the photos/voice/music from the cloud copy to save storage. The text stays.

## Redeploy after changing the web app

```powershell
robocopy "..\wishora" public /E /XD tests
wrangler pages deploy public --project-name wishora-app --branch main
```

## Recreate the infrastructure from scratch

```powershell
wrangler kv namespace create WISHORA_KV        # paste the id into wrangler.toml
wrangler pages project create wishora-app --production-branch main
wrangler pages deploy public --project-name wishora-app --branch main
```
