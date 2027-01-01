/* ===== cloud.test.cjs - wish sharing over the Cloudflare backend adapter (js/core/cloud.js) =====
   fetch is mocked, so nothing touches the network. */
'use strict';
const { loadApp } = require('../loader.cjs');

module.exports = {
  name: 'cloud sharing',
  async run(ctx) {
    const app = loadApp();
    const { W, sandbox } = app;
    const calls = [];
    let mode = 'ok';
    sandbox.fetch = async (url, opts) => {
      calls.push({ url: String(url), method: (opts && opts.method) || 'GET', body: opts && opts.body ? JSON.parse(opts.body) : null });
      if (mode === 'offline') throw new Error('offline');
      if (/\/api\/geo\/track$/.test(String(url))) return { ok: true, status: 200, json: async () => ({ ok: true }) };
    if (/\/api\/geo\/card$/.test(String(url))) return { ok: true, status: 200, json: async () => ({ ok: true, cards: 1 }) };
    if (/\/api\/crash$/.test(String(url))) return { ok: true, status: 200, json: async () => ({ ok: true, stored: true }) };
    const m = String(url).match(/\/api\/wish(?:\/([^/]+))?(\/claim)?$/);
      if (!m) return { ok: false, status: 404, json: async () => ({}) };
      if (!m[1]) return { ok: true, status: 200, json: async () => ({ ok: true, id: JSON.parse(opts.body).id }) };
      if (m[2]) return { ok: true, status: 200, json: async () => ({ ok: true, claimed: true }) };
      return { ok: true, status: 200, json: async () => ({ id: m[1], occasionId: 'birthday', themeId: 'pastel', data: { recipient: 'Priya' } }) };
    };

    delete W.cloudConfig;
    ctx.check('cloud is off without config', W.cloud.enabled() === false);
    W.cloudConfig = { enabled: true, base: 'https://wishora.example/' };
    ctx.check('cloud turns on with config', W.cloud.enabled() === true);

    const wish = { id: 'abcdefghij1234567890', occasionId: 'birthday', themeId: 'pastel', title: 'T', data: { recipient: 'Priya', photos: ['data:image/png;base64,xx'], voice: { dataUrl: 'data:audio/webm;base64,yy' }, song: null, pinRec: null }, status: 'active' };
    const pr = await W.cloud.publish(wish);
    ctx.check('publish posts the wish', pr.ok && calls[0].method === 'POST' && calls[0].body.id === wish.id && calls[0].body.wish.data.recipient === 'Priya');
    ctx.check('publish uses the configured base', calls[0].url === 'https://wishora.example/api/wish');

    const got = await W.cloud.fetch(wish.id);
    ctx.check('fetch returns the wish', got && got.id === wish.id && calls[1].url === 'https://wishora.example/api/wish/' + wish.id);

    const ok = await W.cloud.claim(wish.id);
    ctx.check('claim calls the claim route', ok === true && calls[2].url.endsWith('/claim') && calls[2].method === 'POST');

    ctx.check('share link uses the PUBLIC base, not the app origin', W.share.link(wish.id) === 'https://wishora.example/#/w/' + wish.id);

    mode = 'offline';
    const pr2 = await W.cloud.publish(wish);
    ctx.check('publish reports failure when offline', pr2.ok === false);
    ctx.check('fetch returns null when offline', (await W.cloud.fetch(wish.id)) === null);
    ctx.check('claim returns false when offline', (await W.cloud.claim(wish.id)) === false);

    mode = 'ok'; calls.length = 0;
    W.wishes.save(wish);
    await new Promise((r) => setTimeout(r, 10));
    ctx.check('saving a wish publishes it in the background', calls.length === 1 && calls[0].method === 'POST');
    ctx.check('the wish is also stored locally', !!W.wishes.get(wish.id));

    /* start-up sync: upload wishes that were never shared online (e.g. made before the cloud existed) */
    const oldWish = { id: 'oldwish123456789012', occasionId: 'love', themeId: 'romantic', data: { recipient: 'Meera', photos: [], voice: null, song: null, pinRec: null }, status: 'active' };
    W.wishes.save(oldWish);
    await new Promise((r) => setTimeout(r, 10));
    W.wishes.markCloud(oldWish.id, -1);     // pretend it predates the cloud
    calls.length = 0;
    W.wishes.syncAll();
    await new Promise((r) => setTimeout(r, 10));
    ctx.check('start-up sync uploads wishes missing from the cloud', calls.length === 1 && calls[0].body.id === oldWish.id, calls.length);
    ctx.check('synced wish is marked as online', (W.wishes.get(oldWish.id).cloudAt || 0) > 0);

    /* daily creation limit: at most 3 new wishes (cards) per day.
       Counted so far: wish, oldWish. A 3rd is allowed, a 4th is rejected. */
    const third = { id: 'third12345678901', occasionId: 'birthday', themeId: 'pastel', data: { recipient: 'T', photos: [], voice: null, song: null, pinRec: null }, status: 'active' };
    const r3 = W.wishes.save(third);
    ctx.check('a 3rd new wish in a day is allowed', r3.ok === true && !!W.wishes.get(third.id), JSON.stringify(r3));
    await new Promise((r) => setTimeout(r, 10));   // let the background publish of `third` settle
    const fourth = { id: 'fourth12345678901', occasionId: 'birthday', themeId: 'pastel', data: { recipient: 'D', photos: [], voice: null, song: null, pinRec: null }, status: 'active' };
    const r4 = W.wishes.save(fourth);
    ctx.check('a 4th new wish in a day is rejected', r4.ok === false && r4.error === 'daily limit', JSON.stringify(r4));
    ctx.check('rejected wish is not stored', !!W.wishes.get(fourth.id) === false);

    /* wishes received from a shared link must never be re-uploaded to the cloud
       (extra KV writes, and media could come back after the claim deleted it).
       They are not new creations, so the daily limit does not apply to them. */
    calls.length = 0;
    const received = { id: 'received1234567890ab', received: true, occasionId: 'birthday', themeId: 'pastel', data: { recipient: 'R', photos: [], voice: null, song: null, pinRec: null }, status: 'active' };
    W.wishes.save(received);
    W.wishes.syncAll();
    await new Promise((r) => setTimeout(r, 10));
    ctx.check('received wishes are not republished to the cloud', calls.length === 0, calls.length);
    ctx.check('received wish is still stored locally (limit does not apply)', !!W.wishes.get(received.id));

    /* anonymous visit tracking: one random id per install, coarse geo only */
    W.cloudConfig = { enabled: true, base: 'https://wishora.example/' };
    mode = 'ok'; calls.length = 0;
    sandbox.localStorage.removeItem('wishora.geo.at');
    const gt1 = await W.geo.track();
    ctx.check('geo track posts the anonymous install id', gt1 === true && calls.length === 1 && calls[0].url === 'https://wishora.example/api/geo/track' && calls[0].method === 'POST' && /^[A-Za-z0-9_-]{16,64}$/.test(calls[0].body.vid) && calls[0].body.ver === W.VERSION, JSON.stringify(calls[0]));
    const firstVid = calls[0].body.vid;
    const gt2 = await W.geo.track();
    ctx.check('geo track is throttled per device (7-day window)', gt2 === false && calls.length === 1);
    sandbox.localStorage.setItem('wishora.geo.at', String(Date.now() - 25 * 60 * 60 * 1000));
    const gt25 = await W.geo.track();
    ctx.check('geo track is still throttled after 25h', gt25 === false && calls.length === 1);

    /* a visit after 7 days reuses the same install id */
    sandbox.localStorage.setItem('wishora.geo.at', String(Date.now() - 169 * 60 * 60 * 1000));
    const gtDay3 = await W.geo.track();
    ctx.check('geo track reuses the same install id after 7 days', gtDay3 === true && calls.length === 2 && calls[1].body.vid === firstVid);

    /* shared-card opens are counted locally and ride along with the 3-day track */
    const tc1 = await W.geo.trackCard();
    ctx.check('card opens are counted locally, not sent immediately', tc1 === false && calls.length === 2 && Number(sandbox.localStorage.getItem('wishora.geo.cards')) === 1);
    sandbox.localStorage.setItem('wishora.geo.at', String(Date.now() - 169 * 60 * 60 * 1000));
    const gtDay6 = await W.geo.track();
    ctx.check('pending card count rides along with the next track', gtDay6 === true && calls.length === 3 && calls[2].url === 'https://wishora.example/api/geo/track' && calls[2].body.cards === 1 && calls[2].body.vid === firstVid, JSON.stringify(calls[2]));
    ctx.check('pending card count is cleared after reporting', Number(sandbox.localStorage.getItem('wishora.geo.cards')) === 0);

    W.cloudConfig = { enabled: false };
    const gtOff = await W.geo.track();
    ctx.check('geo track does not call the backend when cloud is off', gtOff === false && calls.length === 3);
    W.cloudConfig = { enabled: true, base: 'https://wishora.example/' };

    /* crash reporting: uncaught errors are collected and sent to /api/crash */
    const cinfo = { vid: firstVid, msg: 'test error', url: 'https://wishora.test/index.html', line: 12, col: 3, stack: 'Error: test', ua: 'ua', ver: W.VERSION, ts: Date.now() };
    calls.length = 0;
    const cc = await W.crash.send(cinfo);
    ctx.check('crash send posts to /api/crash', cc === true && calls.length === 1 && calls[0].url === 'https://wishora.example/api/crash' && calls[0].method === 'POST' && calls[0].body.msg === 'test error', JSON.stringify(calls[0]));

    W.cloudConfig = { enabled: false };
    ctx.check('link falls back to the local origin without cloud', W.share.link('x1').indexOf('https://wishora.test') === 0);
  }
};
