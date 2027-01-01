# Wishora cloud (Cloudflare Pages + KV)

Public address: **https://wishora-app.pages.dev**

## What is here

| Path | Purpose |
|---|---|
| `wrangler.toml` | Pages project `wishora-app`, KV binding `WISHORA_KV` (`6725a236c8e542459622c06591270e54`) |
| `functions/api/[[route]].js` | Wish API: `POST /api/wish`, `GET /api/wish/<id>`, `POST /api/wish/<id>/claim`. Geo analytics: `POST /api/geo/track` (anonymous install id + coarse edge location), `GET /api/geo/report` (anonymised list) |
| `public/` | A copy of the wishora web app that gets deployed |

## Geo analytics

- `wishora/js/core/geo.js` creates a random anonymous install id (`wishora.vid` in local storage) and posts it to `/api/geo/track` **at most once every 72 hours per device** (skipped when Do Not Track is set or cloud is off). Shared-card opens (`W.geo.trackCard()`) are counted locally (`wishora.geo.cards`) and ride along as `cards` in the next report, so they cost no extra KV writes. `/api/geo/card` is kept only for older installed apps.
- The backend reads the coarse location Cloudflare already attaches to the request (`request.cf`: city, region, country, rounded lat/lon, timezone/colo), keeps a counter per install id under `geo:u:<vid>` in `WISHORA_KV`, and never stores the IP address or precise GPS coordinates.
- A public dashboard HTML file lives on GitHub at `sid209/sid209.github.io` → `wishora/index.html` (served at `https://dreamersanddoersdevs.com/wishora/`) and reads `GET /api/geo/report` live. Set an optional `GEO_KEY` secret on the Pages project to require `?key=` on the report endpoint.
- Delete records: `wrangler kv key delete --namespace-id 6725a236c8e542459622c06591270e54 --remote "geo:u:<vid>"`.

## KV free-tier budget (1,000 writes, 1,000 lists, 100,000 reads per day)

The free plan starts returning 429 for KV operations once a daily limit is reached. The API is written to stay well under it:

- **Report**: every visitor record is stored as KV key metadata on `geo:u:<vid>`, so `GET /api/geo/report` is a single `list()` call (metadata comes back with the keys) instead of a list plus one `get()` per visitor, and no shared key gets rewritten (KV allows 1 write/second per key). Records written before metadata existed are read in parallel batches and get their metadata backfilled (at most 40 writes per rebuild, a one-time migration), after which they cost nothing either. The response is cached at the edge for 5 minutes (`REPORT_MAX_AGE`), so the dashboard's 60-second polling normally costs zero KV operations.
- **Wishes**: `GET /api/wish/<id>` is a direct KV read with `Cache-Control: no-store` (one read per link open, well inside the 100,000/day read limit). It is deliberately not cached anywhere, so a `claim` or an edit by the sender is visible immediately in every location.
- **Writes**: a device writes its `geo:u:<vid>` key once every 3 days instead of on every app open, and the server additionally skips rewriting a record written within the last 20 hours, so older installed clients still cost at most about one write per device per day; wishes received from a shared link are never re-uploaded (they live on the device only); identical crash reports within 10 minutes are not rewritten. With the ~365 devices seen so far that is roughly 120 analytics writes per day (worst case ~1.2 per device per day if every device only ran an old client), far below the 1,000/day limit.
- If traffic grows past the free tier, the paid Workers plan removes these limits (KV included).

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
