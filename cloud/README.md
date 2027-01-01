# Wishora cloud (Cloudflare Pages + KV)

Public address: **https://wishora-app.pages.dev**

## What is here

| Path | Purpose |
|---|---|
| `wrangler.toml` | Pages project `wishora-app`, KV binding `WISHORA_KV` (`6725a236c8e542459622c06591270e54`) |
| `functions/api/[[route]].js` | Wish API: `POST /api/wish`, `GET /api/wish/<id>`, `POST /api/wish/<id>/claim`. Geo analytics: `POST /api/geo/track` (anonymous install id + coarse edge location), `GET /api/geo/report` (anonymised list) |
| `public/` | A copy of the wishora web app that gets deployed |

## Geo analytics

- `wishora/js/core/geo.js` creates a random anonymous install id (`wishora.vid` in local storage) and posts it to `/api/geo/track` **at most once every 7 days (168 hours) per device** (skipped when Do Not Track is set or cloud is off). Shared-card opens (`W.geo.trackCard()`) are counted locally (`wishora.geo.cards`) and ride along as `cards` in the next report, so they cost no extra KV writes. `/api/geo/card` is kept only for older installed apps.
- The backend reads the coarse location Cloudflare already attaches to the request (`request.cf`: city, region, country, rounded lat/lon, timezone/colo), keeps a counter per install id under `geo:u:<vid>` in `WISHORA_KV`, and never stores the IP address or precise GPS coordinates.
- A public dashboard HTML file lives on GitHub at `sid209/sid209.github.io` → `wishora/index.html` (served at `https://dreamersanddoersdevs.com/wishora/`) and reads `GET /api/geo/report` live. Set an optional `GEO_KEY` secret on the Pages project to require `?key=` on the report endpoint.
- Delete records: `wrangler kv key delete --namespace-id 6725a236c8e542459622c06591270e54 --remote "geo:u:<vid>"`.

## KV free-tier budget (1,000 writes, 1,000 lists, 100,000 reads per day)

The free plan starts returning 429 for KV operations once a daily limit is reached. The API is written to stay well under it:

- **Report**: every visitor record is stored as KV key metadata on `geo:u:<vid>`, so `GET /api/geo/report` is a single `list()` call (metadata comes back with the keys) instead of a list plus one `get()` per visitor, and no shared key gets rewritten (KV allows 1 write/second per key). Records written before metadata existed are read in batches (read-only - never rewritten), so a rebuild spends **zero writes**. The response is cached at the edge for 5 minutes (`REPORT_MAX_AGE`), so the dashboard's 60-second polling normally costs zero KV operations.
- **Wishes**: `GET /api/wish/<id>` is a direct KV read with `Cache-Control: no-store` on the first fetch, then cached in the Cache API for 30 seconds (per data center), so repeated opens of the same link don't spend KV reads; a `claim` or an edit by the sender becomes visible within ~30 seconds.
- **Writes**: a device writes its `geo:u:<vid>` key once every 7 days instead of on every app open, and the server additionally skips rewriting a record written within the last 60 hours, so older installed clients still cost at most about one write per device every 2-3 days. A wish carrying `received: true` (the recipient's local copy) is never stored again, a `claim` on a wish with no media skips its write, and identical crash reports within 10 minutes are not rewritten. With the ~365 devices seen so far that is well under 60 analytics writes per day, far below the 1,000/day limit.
- **Per-user daily limit**: a device may create at most 3 new wishes (cards) per day (client-side in `wishora/js/core/wishes.js`); a 4th new wish in the same day is rejected with `{ok:false, error:"daily limit"}`. Received wishes (a shared link opened locally) are not new creations, so they are not subject to the limit.
- **Quota errors**: if the daily KV write quota is ever reached, the API answers `503 {"error":"busy","retry":true}` (JSON, no-store) instead of Cloudflare's HTML exception page; clients treat it as a normal failed publish/claim.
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

## Secondary deployment (wishora-aj6.pages.dev)

The Pages project `wishora` serves the same app at the **domain root** (no
`/wishora/` path) and uses itself as both the API base and the receiver-link
domain. It shares the same `WISHORA_KV` namespace, so wishes and analytics are
common to both deployments.

```powershell
powershell -ExecutionPolicy Bypass -File deploy-mirror.ps1
```

The script copies `../wishora` (without `tests`) and `functions/` into
`.mirror/`, points `cloud-config.js` at `https://wishora-aj6.pages.dev`, writes
the Pages config with the shared KV binding, and runs
`wrangler pages deploy public --project-name wishora --branch main`.

## Recreate the infrastructure from scratch

```powershell
wrangler kv namespace create WISHORA_KV        # paste the id into wrangler.toml
wrangler pages project create wishora-app --production-branch main
wrangler pages deploy public --project-name wishora-app --branch main
```
