/* ===== Wishora cloud API - Cloudflare Pages Function backed by KV =====
   Routes (all under /api):
     POST /api/wish             body {id, wish}  -> store a wish (create or overwrite)
     GET  /api/wish/<id>        -> the wish JSON (404 when unknown)
     POST /api/wish/<id>/claim  -> first open: media (photos/voice/song) is removed
                                  from the cloud copy; the recipient keeps it locally.
     POST /api/geo/track        body {vid, ver, cards?} -> anonymous daily visit + approximate
                                  area (from the edge request, rounded; no IP is stored)
     POST /api/geo/card         body {vid} -> legacy per-card counter (new clients batch card
                                  opens into the 7-day track call)
     GET  /api/geo/report       -> anonymised visitor list for the public dashboard
     POST /api/crash            -> client crash report
   Wishes are addressed by the app's unguessable 128-bit ids (capability links).

   KV free-tier safety (1,000 writes + 1,000 lists + 100,000 reads per day):
   - GET /api/geo/report is cached in the Cache API for 5 minutes (per data center), so
     the dashboard's 60s polling doesn't touch KV. Each visitor record is stored as KV
     key metadata on geo:u:<vid>, so a rebuild is ONE list() call (metadata included)
     instead of a list + one get per visitor, and no shared key is rewritten (KV
     allows only 1 write/second to the same key).
   - GET /api/wish/<id> is cached in the Cache API for 30 seconds (per data center),
     so repeated opens of the same link don't spend KV reads; a claim or edit is
     visible within ~30 seconds. The response itself keeps Cache-Control: no-store
     for the first fetch.
   - Clients report analytics at most once per device every 7 days (batched card counts).
     The server also skips rewriting a visitor record that was written within the last
     60 hours, so older installed clients (which call track/card on every open) still
     cost at most about one write per device every 2-3 days.
   - The visitor report never writes: records without metadata are read, not migrated.
   - A wish carrying received:true is the recipient's local copy and is not stored.
   - claim() on a wish with no media deletes nothing, so it skips its write.
   - KV quota errors are returned as JSON 503 {"error":"busy"} instead of an HTML
     exception page, so clients can treat it as a normal failure. */
const CORS_BASE = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};
const ID = /^[A-Za-z0-9_-]{10,40}$/;
const VID = /^[A-Za-z0-9_-]{8,64}$/;
const MAX_BYTES = 24 * 1024 * 1024;   // KV value limit is 25 MB
const REPORT_MAX_AGE = 300;           // cache: report recomputed at most every 5 min
const GEO_MIN_WRITE_GAP = 60 * 60 * 60 * 1000; // skip rewriting a visitor record younger than 60h

function json(obj, status, maxAge) {
  var headers = Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, CORS_BASE);
  headers['Cache-Control'] = maxAge ? ('public, max-age=' + maxAge) : 'no-store';
  return new Response(JSON.stringify(obj), { status: status || 200, headers: headers });
}

/* Cache API helpers - no-ops if the runtime has no default cache. */
function edgeCache() {
  try { return (typeof caches !== 'undefined' && caches.default) ? caches.default : null; } catch (e) { return null; }
}
function cacheRequest(request, path) {
  var origin = new URL(request.url).origin;
  return new Request(origin + path, { method: 'GET' });
}

/* Simple per-IP rate limit (in-memory per isolate): at most RATE_LIMIT calls
   per RATE_WINDOW ms. Protects the KV read budget from abusive clients. */
var RATE_LIMIT = 60;
var RATE_WINDOW = 60 * 1000;
var rateHits = new Map();

function clientIp(request) {
  try { return (request.cf && request.cf.ip) || request.headers.get('cf-connecting-ip') || 'unknown'; } catch (e) { return 'unknown'; }
}

async function rateLimited(request) {
  var ip = clientIp(request);
  var now = Date.now();
  var arr = (rateHits.get(ip) || []).filter(function (t) { return now - t < RATE_WINDOW; });
  arr.push(now);
  rateHits.set(ip, arr);
  return arr.length > RATE_LIMIT;
}

function clean(v, max) {
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, max || 80) : '';
}

function platformFrom(ua) {
  ua = String(ua || '');
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macOS';
  if (/CrOS/i.test(ua)) return 'ChromeOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Other';
}

/* Extract a human-readable device model from common UA strings, e.g.
   "Pixel 7", "Xiaomi Redmi 12", "SM-S901B", "iPhone 14 Pro", "Windows PC". */
function modelFrom(ua) {
  ua = String(ua || '');
  var m;
  if ((m = ua.match(/Pixel \w+/i))) return m[0];
  if ((m = ua.match(/Xiaomi \w+/i))) return m[0];
  if ((m = ua.match(/Samsung (SM-\w+)/i))) return m[1];
  if ((m = ua.match(/Huawei \w+/i))) return m[0];
  if ((m = ua.match(/Motorola \w+/i))) return m[0];
  if ((m = ua.match(/iPhone(\d{2,4})/i))) return 'iPhone ' + m[1];
  if ((m = ua.match(/iPad(\d{2,4})/i))) return 'iPad ' + m[1];
  if (/Windows/.test(ua) || /Mac OS X/.test(ua)) return 'PC';
  if (/Android/i.test(ua)) return 'Android';
  if (/Linux/.test(ua)) return 'Linux';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  return null;
}

function deviceFrom(ua, platform) {
  var p = clean(String(platform || '').replace(/"/g, ''), 24);
  if (p) return p;
  ua = String(ua || '');
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macOS';
  if (/CrOS/i.test(ua)) return 'ChromeOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Other';
}

/* Approximate location supplied by the edge for this request. We keep only
   coarse fields and round coordinates (~11 km); the IP address is never stored. */
function geoFrom(request) {
  var cf = request.cf || {}, h = request.headers;
  var lat = Number(cf.latitude || h.get('cf-iplatitude'));
  var lon = Number(cf.longitude || h.get('cf-iplongitude'));
  return {
    city: clean(cf.city || h.get('cf-ipcity'), 80),
    region: clean(cf.region || h.get('cf-region'), 80),
    country: clean(cf.country || h.get('cf-ipcountry'), 8).toUpperCase(),
    lat: isFinite(lat) && lat !== 0 ? Math.round(lat * 10) / 10 : null,
    lon: isFinite(lon) && lon !== 0 ? Math.round(lon * 10) / 10 : null,
    timezone: clean(cf.timezone || h.get('cf-timezone'), 60),
    colo: clean(cf.colo, 8),
    platform: deviceFrom(h.get('user-agent'), h.get('sec-ch-ua-platform')),
    device: modelFrom(h.get('user-agent'))
  };
}

/* Store a visitor record: JSON value + the same record as key metadata (max 1 KB),
   so GET /api/geo/report can read every visitor from one list() call. */
async function putVisitor(kv, key, rec) {
  var text = JSON.stringify(rec);
  if (text.length > 900) {
    /* Metadata holds at most 1024 bytes; keep a compact subset if a record grows. */
    var mini = { v: 1, label: rec.label, city: rec.city, region: rec.region, country: rec.country, lat: rec.lat, lon: rec.lon,
      timezone: rec.timezone, colo: rec.colo, platform: rec.platform, device: rec.device, ver: rec.ver,
      firstSeen: rec.firstSeen, lastSeen: rec.lastSeen, hits: rec.hits, cards: rec.cards };
    text = JSON.stringify(mini);
  }
  await kv.put(key, text, { metadata: JSON.parse(text) });
}

async function geoRoutes(request, env, kv, action, id) {
  if (action === 'track' && request.method === 'POST') {
    var body;
    try { body = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
    var vid = String((body && body.vid) || '');
    if (!VID.test(vid)) return json({ error: 'bad id' }, 400);
    var cards = Math.max(0, Math.min(999, parseInt(body && body.cards, 10) || 0));
    var key = 'geo:u:' + vid, old = null;
    try { var raw = await kv.get(key); if (raw) old = JSON.parse(raw); } catch (e) { }
    var now = Date.now();
    /* Write guard for older clients that call track on every open: the record is
       already fresh, so acknowledge without spending a KV write. */
    if (old && old.lastSeen && now - old.lastSeen < GEO_MIN_WRITE_GAP) return json({ ok: true });
    var g = geoFrom(request);
    var rec = {
      v: 1,
      label: 'U-' + vid.slice(0, 6).toUpperCase(),
      city: g.city, region: g.region, country: g.country,
      lat: g.lat, lon: g.lon, timezone: g.timezone, colo: g.colo,
      platform: g.platform, device: g.device, ver: clean(body && body.ver, 16),
      firstSeen: (old && old.firstSeen) || now,
      lastSeen: now,
      hits: ((old && old.hits) || 0) + 1,
      cards: ((old && old.cards) || 0) + cards
    };
    await putVisitor(kv, key, rec);
    return json({ ok: true });
  }
  if (action === 'card' && request.method === 'POST') {
    var body2;
    try { body2 = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
    var vid2 = String((body2 && body2.vid) || '');
    if (!VID.test(vid2)) return json({ error: 'bad id' }, 400);
    var key2 = 'geo:u:' + vid2, old2 = null;
    try { var raw2 = await kv.get(key2); if (raw2) old2 = JSON.parse(raw2); } catch (e) { }
    /* Same write guard as track: old clients hit this route on every card open. */
    if (old2 && old2.lastSeen && Date.now() - old2.lastSeen < GEO_MIN_WRITE_GAP) return json({ ok: true, cards: old2.cards || 0 });
    var rec2 = old2 || { v: 1, label: 'U-' + vid2.slice(0, 6).toUpperCase(), firstSeen: Date.now(), lastSeen: Date.now(), hits: 0, cards: 0 };
    rec2.cards = ((rec2.cards || 0) + 1);
    rec2.lastSeen = Date.now();
    await putVisitor(kv, key2, rec2);
    return json({ ok: true, cards: rec2.cards });
  }
  if (action === 'report' && request.method === 'GET') {
    if (env.GEO_KEY) {
      var u = new URL(request.url);
      if (u.searchParams.get('key') !== env.GEO_KEY) return json({ error: 'forbidden' }, 403);
    }
    var cache = edgeCache();
    var ck = cache ? cacheRequest(request, '/__cache/geo/report/v2') : null;
    if (cache) { try { var hit = await cache.match(ck); if (hit) return hit; } catch (e) { } }
    /* One list() call (paginated) returns every record from key metadata. A few
       records written before metadata existed have none: they are read (never
       rewritten - a metadata backfill here would cost up to 40 KV writes per
       cache rebuild, per edge location, and exhaust the daily write quota). */
    var users = [], legacy = [], cursor = null, guard = 0;
    do {
      var page = await kv.list({ prefix: 'geo:u:', cursor: cursor || undefined });
      (page.keys || []).forEach(function (k) {
        var o = k.metadata;
        if (o && o.label) users.push(o);
        else if (k.name && k.name.indexOf('geo:u:') === 0) legacy.push(k.name);
      });
      cursor = page.list_complete ? null : page.cursor;
    } while (cursor && ++guard < 20 && (users.length + legacy.length) < 10000);
    /* Legacy records (metadata-less): read-only fallback. Reads are cheap
       (100,000/day); writes are the scarce resource. Such a record gains
       metadata on its device's next visit anyway. */
    var BATCH = 40;
    for (var start = 0; start < legacy.length && start < 400; start += BATCH) {
      var batch = legacy.slice(start, start + BATCH);
      var vals = await Promise.all(batch.map(function (k) {
        return Promise.resolve(kv.get(k)).catch(function () { return null; });
      }));
      for (var j = 0; j < batch.length; j++) {
        var r = vals[j];
        if (!r) continue;
        var o2 = null;
        try { o2 = JSON.parse(r); } catch (e) { }
        if (!o2 || !o2.label) continue;
        users.push(o2);
      }
    }
    users.sort(function (a, b) { return (b.lastSeen || 0) - (a.lastSeen || 0); });
    var res = json({ ok: true, generatedAt: Date.now(), total: users.length, users: users }, 200, REPORT_MAX_AGE);
    if (cache) { try { await cache.put(ck, res.clone()); } catch (e) { } }
    return res;
  }
  return json({ error: 'method not allowed' }, 405);
}

async function route(context) {
  const { request, env, params } = context;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: Object.assign({ 'Cache-Control': 'no-store' }, CORS_BASE) });
  const seg = Array.isArray(params.route) ? params.route : String(params.route || '').split('/').filter(Boolean);
  const [kind, id, action] = seg;
  const kv = env.WISHORA_KV;
  if (!kv) return json({ error: 'storage not configured' }, 500);
  if (kind === 'crash') {
    if (request.method !== 'POST') return json({ error: 'method not allowed' }, 405);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
    var vidC = String((body && body.vid) || '');
    if (!VID.test(vidC)) return json({ error: 'bad id' }, 400);
    if (!body || !body.msg || !body.url || !body.ts) return json({ error: 'bad payload' }, 400);
    var crashRec = { v: 1, vid: vidC, msg: clean(body.msg, 500), url: clean(body.url, 1000), line: (body.line != null ? body.line : null), col: (body.col != null ? body.col : null), stack: clean(body.stack, 2000), ua: clean(body.ua, 500), ver: clean(body.ver, 16), ts: body.ts };
    /* Don't burn a KV write on the same crash repeating within 10 minutes. */
    try {
      var prevRaw = await kv.get('crash:' + vidC);
      if (prevRaw) {
        var prev = JSON.parse(prevRaw);
        if (prev && prev.msg === crashRec.msg && Math.abs((prev.ts || 0) - (crashRec.ts || 0)) < 10 * 60 * 1000) {
          return json({ ok: true, stored: false });
        }
      }
    } catch (e) { }
    await kv.put('crash:' + vidC, JSON.stringify(crashRec));
    return json({ ok: true, stored: true });
  }
  if (kind === 'geo') return geoRoutes(request, env, kv, id, action);
  if (kind !== 'wish') return json({ error: 'not found' }, 404);

  /* create / overwrite */
  if (!id && request.method === 'POST') {
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
    const wish = body && body.wish, wid = String((body && body.id) || (wish && wish.id) || '');
    if (!wish || !ID.test(wid)) return json({ error: 'bad id' }, 400);
    /* A received:true wish is the recipient's local copy of somebody else's wish
       (its media may already have been claimed). Older clients re-upload it on
       every boot; never store it, both for correctness and to save KV writes. */
    if (wish.received === true) return json({ ok: true, id: wid, stored: false });
    const text = JSON.stringify(wish);
    if (text.length > MAX_BYTES) return json({ error: 'too large' }, 413);
    await kv.put('wish:' + wid, text);
    return json({ ok: true, id: wid });
  }
  if (!id || !ID.test(id)) return json({ error: 'bad id' }, 400);

  /* read: straight from KV, with a 30-second Cache API entry per data center
     (the response itself keeps Cache-Control: no-store for the first fetch), so
     repeated opens of the same link don't spend KV reads; a claim or edit is
     visible within ~30 seconds. */
  if (!action && request.method === 'GET') {
    var cache = edgeCache();
    var ck = cacheRequest(request, new URL(request.url).pathname);
    if (cache) {
      try { var hit = await cache.match(ck); if (hit) return hit; } catch (e) { }
    }
    const raw = await kv.get('wish:' + id);
    if (!raw) return json({ error: 'not found' }, 404);
    var res = new Response(raw, {
      status: 200,
      headers: Object.assign({
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      }, CORS_BASE)
    });
    if (cache) { try { await cache.put(ck, res.clone()); } catch (e) { } }
    return res;
  }

  /* first-open claim: delete the media from the cloud copy (saves storage) */
  if (action === 'claim' && request.method === 'POST') {
    const raw = await kv.get('wish:' + id);
    if (!raw) return json({ error: 'not found' }, 404);
    let wish;
    try { wish = JSON.parse(raw); } catch (e) { return json({ error: 'corrupt' }, 500); }
    var d = wish.data || {};
    var hasMedia = !!((d.photos && d.photos.length) || d.voice || d.song);
    /* Nothing to delete: don't spend a KV write on a text-only (or already
       claimed) wish. Claiming is only about removing media from the cloud copy. */
    if (!hasMedia) return json({ ok: true, claimed: false, empty: true });
    d.photos = []; d.voice = null; d.song = null;
    wish.mediaClaimed = true; wish.mediaClaimedAt = Date.now();
    await kv.put('wish:' + id, JSON.stringify(wish));
    return json({ ok: true, claimed: true });
  }
  return json({ error: 'method not allowed' }, 405);
}

export async function onRequest(context) {
  try {
    if (context.request.method !== 'OPTIONS' && await rateLimited(context.request)) {
      return json({ error: 'rate limited' }, 429);
    }
    return await route(context);
  } catch (e) {
    var msg = String((e && e.message) || e);
    /* Free-plan KV quota reached: answer with JSON the client understands
       instead of Cloudflare's HTML "Worker threw exception" page. */
    if (/limit exceeded|quota|429/i.test(msg)) return json({ error: 'busy', retry: true }, 503);
    return json({ error: 'server error' }, 500);
  }
}
