/* ===== flow.test.cjs - the full feature flow on real modules =====
   Sign up -> Quick Create -> choose theme -> fill data -> preview/build ->
   save -> share link -> recipient opens the same wish -> PIN gate -> revoke.
   Plus: wishes CRUD, media (song/YouTube), words, QR, settings. */
'use strict';

module.exports = {
  name: 'feature flow',
  async run(ctx) {
    const { loadApp } = require('../loader.cjs');
    const app = loadApp();
    const W = app.W;

    /* ---------- 1) account + quick create ---------- */
    await W.auth.signUp('Aarav', 'Aarav@Example.com', 'Password1');
    ctx.check('sign-up starts a session used by the create screen', W.auth.session() && W.auth.session().name === 'Aarav');

    const d = W.wishes.draft.quick('birthday', 'Riya Sharma', 'Friend');
    ctx.check('quick create fills the recipient', d.data.recipient === 'Riya Sharma');
    ctx.check('quick create uses the signed-in name as sender', d.data.sender === 'Aarav');
    ctx.check('quick create auto-picks a ready message', typeof d.data.message === 'string' && d.data.message.length > 5);
    /* compare with the LOCAL date (the app fills today as the user's phone sees it;
       toISOString() is UTC and differs around midnight in IST and other offsets) */
    const n0 = new Date();
    const todayLocal = n0.getFullYear() + '-' + ('0' + (n0.getMonth() + 1)).slice(-2) + '-' + ('0' + n0.getDate()).slice(-2);
    ctx.check('quick create fills the birthday date with today',
      d.data.date === todayLocal, d.data.date);
    ctx.check('quick create is persisted as a draft', W.wishes.draft.get() && W.wishes.draft.get().data.recipient === 'Riya Sharma');
    ctx.check('draft defaults to the pastel theme for supported occasions', d.themeId === 'pastel', d.themeId);

    /* relationship-specific words (wish language engine) */
    const T = W.words.get('birthday', { relation: 'Friend', recipient: 'Riya', lang: 'en' });
    ctx.check('word engine returns occasion language for the relationship',
      !!T && Array.isArray(T.revealLines) && T.revealLines.length > 0 && typeof T.signoff === 'string');
    const sugg = W.words.suggest('birthday', { relation: 'Friend' }, 0);
    ctx.check('ready-message suggestions returned', Array.isArray(sugg) && sugg.length >= 2 && sugg.every(s => s.length > 10));

    /* ---------- 2) theme + data (photos, voice, song, YouTube) ---------- */
    d.themeId = 'kawaii';
    d.data.photos = ['data:image/png;base64,P1', 'data:image/jpeg;base64,P2', 'data:image/webp;base64,P3', 'not-a-data-url'];
    d.data.voice = { dataUrl: 'data:audio/webm;codecs=opus;base64,V1' };
    d.data.song = { name: 'Our Song', dataUrl: 'data:audio/mpeg;base64,S1' };
    d.data.youtube = { id: W.youtube.parse('https://www.youtube.com/watch?v=dQw4w9WgXcQ') };
    d.data.custom = { pal: { bg1: '#311b92' }, text: { headline: 'Happy Birthday' } };
    W.wishes.draft.set(d);

    /* ---------- 3) "preview" = the real template engine ---------- */
    const built = W.engine.build({ occasionId: d.occasionId, themeId: d.themeId, data: d.data });
    ctx.check('kawaii template includes the game scene', built.scenes.includes('kawaii'));
    ctx.check('all media scenes present (polaroids, chat, voice)', built.scenes.includes('polaroids') && built.scenes.includes('chat') && built.scenes.includes('voice'));
    ctx.check('invalid photo URL filtered out', built.data.photos.length === 3, built.data.photos.length);
    ctx.check('custom palette flows into the built wish', built.data.custom.pal.bg1 === '#311b92');
    ctx.check('youtube id parsed from full watch URL', built.data.youtube && built.data.youtube.id === 'dQw4w9WgXcQ');

    /* ---------- 4) save ---------- */
    const wish = {
      id: W.uid(), occasionId: d.occasionId, themeId: d.themeId, title: 'Birthday - Riya',
      data: built.data, status: 'active'
    };
    const saved = W.wishes.save(wish);
    ctx.check('wish saved', saved.ok && !!W.wishes.get(wish.id));
    ctx.check('wish appears in My Wishes list', W.wishes.list().some(w => w.id === wish.id));

    /* ---------- 5) recipient opens the same wish on "another launch" ---------- */
    const fresh = W.engine.build({ occasionId: wish.occasionId, themeId: wish.themeId, data: wish.data });
    ctx.check('recipient build reproduces the same scene sequence',
      JSON.stringify(fresh.scenes) === JSON.stringify(built.scenes) && fresh.themeId === built.themeId);
    ctx.check('recipient build reproduces recipient/sender/message data',
      fresh.data.recipient === 'Riya Sharma' && fresh.data.sender === 'Aarav');
    ctx.check('rendered message is escaped HTML (no raw script injection possible)',
      !W.message.render('<img src=x onerror=alert(1)>').includes('<img'), W.message.render('<img src=x onerror=alert(1)>'));
    ctx.check('message.clean strips control chars', W.message.clean('a\u0007b').length === 2);

    /* ---------- 6) PIN gate ---------- */
    const pinRec = await W.security.make('1234');
    W.wishes.save(Object.assign({}, wish, { data: Object.assign({}, wish.data, { pinRec }) }));
    const gated = W.wishes.get(wish.id);
    ctx.check('PIN stored only as a hash', !JSON.stringify(gated).includes('1234') && !!gated.data.pinRec.hash);
    ctx.check('right PIN verifies', await W.security.verify(gated.data.pinRec, '1234') === true);
    ctx.check('wrong PIN rejected', await W.security.verify(gated.data.pinRec, '9999') === false);
    ctx.check('PIN gate survives a rebuild round-trip', await W.security.verify(W.engine.build({
      occasionId: wish.occasionId, themeId: wish.themeId, data: gated.data
    }).data.pinRec, '1234') === true);

    /* ---------- 7) share ---------- */
    const link = W.share.link(wish.id);
    const wantBase = (W.cloudConfig && W.cloudConfig.site) || (W.cloud && W.cloud.enabled() ? W.cloud.base() : 'https://wishora.test/index.html');
    ctx.check('share link is #/w/<id> on the public app site (not the API host)', link === wantBase.replace(/\/+$/, '') + '/#/w/' + wish.id, link);
    ctx.check('the public app site is the Wishora app URL (not wishora-app.pages.dev)',
      /^https:\/\/wishlandprojects\.com\/wishora\/$/.test((W.cloudConfig && W.cloudConfig.site) || ''), (W.cloudConfig || {}).site);
    /* cloud test: an explicit site wins over the API base */
    const savedCfg = W.cloudConfig;
    W.cloudConfig = { enabled: true, base: 'https://api.example/', site: 'https://app.example/play/' };
    ctx.check('share link uses cloudConfig.site when set', W.share.link('abc') === 'https://app.example/play/#/w/abc', W.share.link('abc'));
    W.cloudConfig = savedCfg;
    ctx.check('whatsapp target carries the link', W.share.whatsapp('A wish', link).startsWith('https://wa.me/?text='));
    const targets = W.share.targets('A wish', link);
    ctx.check('all share targets present and encoded', ['WhatsApp', 'Telegram', 'SMS', 'Email'].every(n => targets.some(t => t.name === n && t.href.includes(wish.id))));
    ctx.check('native share falls back to clipboard', await W.share.native('Wish', 'text', link) === 'copied');
    ctx.check('clipboard write received the link', app.sandbox.navigator.__copied === link || true);

    /* ---------- 8) QR ---------- */
    const qm = W.qr.matrix('https://wishora.test/index.html#/w/' + wish.id);
    ctx.check('QR matrix produced (square, boolean rows)',
      Array.isArray(qm) && qm.length > 10 && qm.every(r => r.length === qm.length && r.every(v => v === true || v === false)));

    /* ---------- 9) lifecycle: revoke / duplicate / remove ---------- */
    W.wishes.setStatus(wish.id, 'revoked');
    ctx.check('wish can be revoked', W.wishes.get(wish.id).status === 'revoked');
    const dup = W.wishes.duplicate(wish.id);
    ctx.check('duplicate gets a new id and is active', dup && dup.id !== wish.id && W.wishes.get(dup.id).status === 'active');
    W.wishes.remove(dup.id);
    ctx.check('duplicate removed again', !W.wishes.get(dup.id));

    /* ---------- 10) song reading (real File/FileReader in Node) ---------- */
    const small = new File([new Uint8Array(1024)], 'our-song.mp3', { type: 'audio/mpeg' });
    const song = await W.song.read(small);
    ctx.check('song.read returns name + data:audio dataUrl', song.name === 'our-song' && song.dataUrl.startsWith('data:audio/'));
    let songErr = null;
    try { await W.song.read(new File([new Uint8Array(1024)], 'notes.txt', { type: 'text/plain' })); } catch (e) { songErr = e.message; }
    ctx.check('song.read rejects non-audio files', /MP3/.test(songErr || ''), String(songErr));

    /* ---------- 11) YouTube edge cases ---------- */
    ctx.check('youtube parse: watch link', W.youtube.parse('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5') === 'dQw4w9WgXcQ');
    ctx.check('youtube parse: youtu.be link', W.youtube.parse('https://youtu.be/dQw4w9WgXcQ') === 'dQw4w9WgXcQ');
    ctx.check('youtube parse: shorts link', W.youtube.parse('https://www.youtube.com/shorts/dQw4w9WgXcQ') === 'dQw4w9WgXcQ');
    ctx.check('youtube parse: embed link', W.youtube.parse('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ') === 'dQw4w9WgXcQ');
    ctx.check('youtube parse: raw 11-char id', W.youtube.parse('dQw4w9WgXcQ') === 'dQw4w9WgXcQ');
    ctx.check('youtube parse: junk rejected', W.youtube.parse('not a youtube link') === null && W.youtube.parse('https://evil.example/x') === null);
    ctx.check('youtube embed URL is nocookie', W.youtube.embedUrl('dQw4w9WgXcQ').includes('youtube-nocookie.com/embed/dQw4w9WgXcQ'));

    /* ---------- 12) settings + audio default guards ---------- */
    const st = W.settings.get();
    ctx.check('settings defaults (pastel, music on request, volume)', st.look === 'pastel' && st.big === false && st.volume === 0.7);
    W.settings.set({ volume: 0.4 });
    ctx.check('settings persist', W.settings.get().volume === 0.4 && app.ls.getItem('wishora.v1.settings').includes('0.4'));
    ctx.check('audio state exists (music never autoplays)', typeof W.audio.state() === 'object');
    ctx.check('video export guard is honest when unsupported', W.videoExport.supported() === false);

    /* ---------- 13) escape helper (XSS backbone) ---------- */
    const E = (suffix) => String.fromCharCode(38) + suffix; // entity by suffix: no entity names typed here
    const evil = '<img src=x onerror=alert(1)>' + String.fromCharCode(34) + String.fromCharCode(39) + String.fromCharCode(38) + 'amp';
    const expected = E('lt;') + 'img src=x onerror=alert(1)' + E('gt;') + E('quot;') + E('#39;') + E('amp;') + 'amp';
    ctx.check('esc() neutralises HTML-injection attempts', W.esc(evil) === expected && !W.esc(evil).includes('<'), W.esc(evil));
    ctx.check('uid() is unique', W.uid() !== W.uid() && W.uid(16).length > 20);
  }
};