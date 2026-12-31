/* ===== engine.js - Template Engine + Theme Engine + Scene Manager =====
   One engine runs EVERY template: Birthday+Romantic, Anniversary+Luxury, Wedding+Royal, ... all come from
   catalog config + user/demo data. There are no per-template hard-coded pages.                           */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };

  /** Turn {occasionId, themeId, data} into a ready-to-run description. Safe against missing/odd data. */
  function build(src) {
    var C = W.catalog, occ = C.occasion(src.occasionId) || C.occasion('birthday');
    var themeId = src.themeId === 'elegant' ? 'luxury' : src.themeId;   // Elegant theme was removed
    themeId = C.theme(themeId) ? themeId : occ.themes[0];
    if (occ.themes.indexOf(themeId) < 0) themeId = occ.themes[0];
    var tpl = C.templateFor(Object.keys(C.occasions).filter(function (k) { return C.occasions[k] === occ; })[0], themeId);
    var d = Object.assign({ recipient: '', sender: '', age: '', date: '', relation: '', message: '', signoff: '', finalMessage: '', music: 'none', photos: [], voice: null }, src.data || {});
    d.custom = normCustom(d.custom);
    d.song = (d.song && typeof d.song.dataUrl === 'string' && d.song.dataUrl.indexOf('data:audio/') === 0) ? { name: String(d.song.name || 'My song').slice(0, 40), dataUrl: d.song.dataUrl } : null;
    d.youtube = (d.youtube && W.youtube && /^[\w-]{11}$/.test(String(d.youtube.id || ''))) ? { id: String(d.youtube.id) } : null;
    if (W.audio && W.audio.setCustom) W.audio.setCustom(d.song ? d.song.dataUrl : '');
    if (d.music === 'custom' && !d.song) d.music = 'none';
    var T = W.words.get(src.occasionId && C.occasion(src.occasionId) ? src.occasionId : 'birthday', d);
    if (W.words.DEFAULT_SIGNOFFS.indexOf(String(d.signoff || '').trim()) >= 0) d.signoff = T.signoff;
    d.kawaii = W.kawaii ? W.kawaii.normalise(d.kawaii, { love: T.kawaiiFinale }) : d.kawaii;
    d.photos = (Array.isArray(d.photos) ? d.photos : []).filter(function (p) { return typeof p === 'string' && p.indexOf('data:image/') === 0; }).slice(0, 8);
    var base = d.custom.pages ? d.custom.pages.slice() : C.sceneSets[tpl.sceneSet].slice();
    if (!d.custom.pages && d.youtube && base.indexOf('gifts') < 0 && base.indexOf('song') < 0) base.splice(Math.max(0, base.indexOf('board')), 0, 'song');   // a YouTube link needs the song page: add it to any theme
    if (base.indexOf('board') < 0) base.push('board');
    if (d.custom.addGame && themeId !== 'kawaii' && base.indexOf('kawaii') < 0) base.splice(base.indexOf('board'), 0, 'kawaii');   // optional Kawaii Walk game page, 2nd last
    var scenes = base.filter(function (s) {
      if (s !== 'board' && d.custom.skip.indexOf(s) >= 0) return false;   // user switched this scene off
      if (s === 'photos' || s === 'flipbook' || s === 'polaroids' || s === 'scrapboard' || s === 'photopuzzle' || s === 'photostack' || s === 'fogphoto' || s === 'gallery' || s === 'royalgallery') return d.photos.length > 0;            // graceful skip when no photos
      if (s === 'voice') return !!(d.voice && d.voice.dataUrl);   // graceful skip when no voice
      return true;
    });
    return { occ: occ, themeId: themeId, theme: C.theme(themeId), tpl: tpl, data: d, scenes: scenes, T: T };
  }

  var ALL_SCENES = ['opening', 'countdown', 'celebration', 'reveal', 'gifts', 'song', 'photos', 'flipbook', 'polaroids', 'chat', 'scrapboard', 'scratch', 'balloons', 'lovemeter', 'seal', 'vault', 'match', 'photopuzzle', 'photostack', 'garden', 'scroll', 'holdheart', 'fogphoto', 'ribbon', 'gallery', 'voice', 'letter', 'kawaii', 'xmas', 'nyfire', 'island', 'board', 'royalgallery'];
  var HEX = /^#[0-9a-fA-F]{6}$/, PSTYLES = ['auto', 'polaroid', 'carousel', 'book', 'orbit'], FRAMES = ['none', 'gold', 'white', 'rose'], LSTYLES = ['auto', 'redrose', 'goldheart', 'heart', 'floral', 'classic', 'night'], PKEYS = ['bg1', 'bg2', 'accent', 'paper', 'ink', 'glow', 'btn'];
  /** User customisation (colours, texts, photo display, scenes). Always sanitised: nothing here can inject markup. */
  function normCustom(c) {
    c = c && typeof c === 'object' ? c : {};
    var out = { pal: {}, text: {}, photo: { style: 'auto', frame: 'none', captions: true, label: 'Memory' }, skip: [], letterStyle: 'auto', pages: null, art: {}, addGame: c && c.addGame === true, ny: {} };
    if (c.ny && typeof c.ny === 'object') {
      if (typeof c.ny.pin === 'string' && /^\d{4}$/.test(c.ny.pin)) out.ny.pin = c.ny.pin;
      if (typeof c.ny.year === 'string' && /^\d{4}$/.test(c.ny.year)) out.ny.year = c.ny.year;
      if (typeof c.ny.title === 'string') { var t = c.ny.title.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30); if (t) out.ny.title = t; }
    }
    if (c && c.art && typeof c.art === 'object') ['opening', 'celebration', 'reveal'].forEach(function (k) { var v = c.art[k]; if (typeof v === 'string' && /^[A-Za-z]{2,12}$/.test(v) && typeof W.art[v] === 'function') out.art[k] = v; });
    if (Array.isArray(c.pages)) { var seen = {}; out.pages = c.pages.filter(function (x) { if (ALL_SCENES.indexOf(x) < 0 || x === 'board' || seen[x]) return false; seen[x] = 1; return true; }).slice(0, 12); out.pages.push('board'); }
    PKEYS.forEach(function (k) { if (c.pal && typeof c.pal[k] === 'string' && HEX.test(c.pal[k])) out.pal[k] = c.pal[k]; });
    if (c.text && typeof c.text === 'object') Object.keys(c.text).slice(0, 40).forEach(function (k) { if (typeof c.text[k] === 'string') out.text[k] = c.text[k].replace(/[<>]/g, '').slice(0, 90); });
    if (LSTYLES.indexOf(c.letterStyle) >= 0) out.letterStyle = c.letterStyle;
    var p = c.photo || {};
    if (PSTYLES.indexOf(p.style) >= 0) out.photo.style = p.style;
    if (FRAMES.indexOf(p.frame) >= 0) out.photo.frame = p.frame;
    if (p.captions === false) out.photo.captions = false;
    if (typeof p.label === 'string' && p.label.trim()) out.photo.label = p.label.replace(/[<>]/g, '').trim().slice(0, 20);
    if (Array.isArray(c.skip)) out.skip = c.skip.filter(function (x) { return typeof x === 'string' && /^[a-z]{3,12}$/.test(x); }).slice(0, 12);
    return out;
  }
  function lum(h) { var n = parseInt(h.slice(1), 16); return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255; }

  /** Theme Engine: only touches CSS variables, so switching themes never loses form/media data. */
  function applyTheme(node, theme, custom) {
    var p = Object.assign({}, theme.pal, custom && custom.pal || {});
    node.style.setProperty('--bg1', p.bg1); node.style.setProperty('--bg2', p.bg2); node.style.setProperty('--accent', p.accent);
    node.style.setProperty('--paper', p.paper); node.style.setProperty('--ink', p.ink); node.style.setProperty('--glow', p.glow); node.style.setProperty('--btn', p.btn);
    if (custom && custom.pal && (custom.pal.bg1 || custom.pal.bg2)) {      // keep text readable: light backgrounds use the light-theme rules
      var light = (lum(p.bg1) + lum(p.bg2)) / 2 > 0.58;
      node.classList.toggle('wp-pastel', light); node.classList.toggle('wp-custom-dark', !light);
    }
    return p;
  }

  /**
   * mount(container, {occasionId, themeId, data}, opts)
   * opts: { mode:'demo'|'preview'|'live', onExit, onShare, onCreateOwn, onComplete, label }
   */
  function mount(container, src, opts) {
    opts = opts || {};
    var tiltOff = [], B = build(src), idx = 0, cur = null, locked = false, stopHearts = null, destroyed = false;
    var root = document.createElement('div'); root.className = 'wp wp-' + B.themeId + (B.theme.like ? ' wp-' + B.theme.like : '') + (W.reducedMotion() ? ' rm' : '');
    root.dataset.mode = opts.mode || 'live';
    var palUsed = applyTheme(root, B.theme, B.data.custom);
    root.innerHTML =
      '<div class="wp-bg"></div><div class="wp-fx"></div>' +
      '<div class="wp-top"><button class="wp-btn" data-x aria-label="' + (opts.exitLabel || 'Close') + '">' + ic(opts.exitIcon || 'x', 20) + '</button>' +
      '<div class="wp-badge">' + (opts.mode === 'demo' ? 'Demo preview • sample data' : opts.mode === 'preview' ? 'Your preview • not saved yet' : '') + '</div>' +
      '<button class="wp-btn" data-mu aria-label="Music" hidden></button></div>' +
      '<div class="wp-stage"></div>' +
      '<div class="wp-ctrl"><button class="wp-btn" data-p aria-label="Previous scene">' + ic('back', 22) + '</button><div class="wp-dots"></div><button class="wp-btn go" data-n aria-label="Next scene">' + ic('arrow', 22) + '</button></div>';
    container.appendChild(root);
    var stage = root.querySelector('.wp-stage'), fxBox = root.querySelector('.wp-fx'), dots = root.querySelector('.wp-dots'),
      bP = root.querySelector('[data-p]'), bN = root.querySelector('[data-n]'), bM = root.querySelector('[data-mu]');
    B.scenes.forEach(function () { dots.appendChild(document.createElement('i')); });
    stopHearts = W.fx.hearts(fxBox, { every: 900, color: palUsed.glow });

    // Music control (user-triggered only)
    var hasMusic = B.data.music && B.data.music !== 'none';
    bM.hidden = !hasMusic;
    function syncMusic() { var st = W.audio.state(); bM.innerHTML = ic(st.playing ? 'vol' : 'volx', 20); bM.classList.toggle('on', st.playing); bM.setAttribute('aria-pressed', st.playing); }
    var off = W.audio.onChange(syncMusic); syncMusic();
    bM.onclick = function () { W.audio.toggle(B.data.music); };

    function go(i) {
      if (destroyed || i < 0 || i >= B.scenes.length) return;
      if (cur && cur.destroy) { try { cur.destroy(); } catch (e) { console.error(e); } }
      var prevEl = cur && cur.el && cur.el.parentNode === stage ? cur.el : null, prevIdx = idx;
      idx = i; locked = false;
      W.$$('.pg-turn', stage).forEach(function (x) { if (x !== prevEl && x.parentNode) x.parentNode.removeChild(x); });
      Array.prototype.slice.call(stage.children).forEach(function (x) { if (x !== prevEl) stage.removeChild(x); });
      var ctx = { themeId: B.themeId, T: B.T, data: B.data, occ: B.occ, theme: B.theme, tpl: B.tpl, opts: opts, fxBox: fxBox,
        next: function () { go(idx + 1); }, prev: function () { go(idx - 1); }, goto: go,
        unlock: function () { locked = false; update(); }, replay: function () { go(0); } };
      var type = B.scenes[idx], make = W.scenes[type];
      try { cur = make(ctx); }
      catch (e) { console.error('Scene failed:', type, e); cur = { el: Object.assign(document.createElement('div'), { className: 'sc', innerHTML: '<p class="muted">This scene could not load.</p>' }) }; }
      locked = !!cur.lock; stage.appendChild(cur.el); update();
      var calm = !document.documentElement.classList.contains('rcv-full'); try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) calm = true; } catch (e) { }   // book page-turn only on the full-screen receiver view
      if (prevEl && prevEl !== cur.el && !calm) {        // book page-turn between pages
        prevEl.style.pointerEvents = 'none';
        if (i > prevIdx) { prevEl.classList.add('pg-turn', 'pg-out'); cur.el.classList.add('pg-under'); stage.appendChild(prevEl); }
        else { cur.el.classList.add('pg-turn', 'pg-in'); }
        setTimeout(function () { if (prevEl.parentNode) prevEl.parentNode.removeChild(prevEl); cur && cur.el && cur.el.classList.remove('pg-turn', 'pg-in', 'pg-under'); }, 820);
      } else { if (prevEl && prevEl.parentNode) prevEl.parentNode.removeChild(prevEl); cur.el.classList.add('sc-enter'); }
      tiltOff.forEach(function (f) { f(); }); tiltOff = [];
      if (W.hero3d) { try { tiltOff.push(W.hero3d.upgrade(cur.el, ctx)); } catch (e) { console.warn(e); } }
      if (W.tilt) W.$$('.open-art:not(.h3d),.cele-art:not(.h3d),.reveal-art:not(.h3d),.b-bear,.tilt', cur.el).forEach(function (n) { tiltOff.push(W.tilt(n, 12)); });
      if (opts.mode === 'preview' && opts.onPick && W.inlineEdit) { try { W.inlineEdit.decorate(cur.el, type, ctx, opts.onPick); } catch (e) { console.warn(e); } }
      if (opts.onScene) { try { opts.onScene(B.scenes[idx], idx, B.scenes.length); } catch (e) { } }
      if (idx === B.scenes.length - 1 && opts.onComplete) opts.onComplete();
    }
    function update() {
      W.$$('i', dots).forEach(function (d, k) { d.classList.toggle('on', k === idx); d.classList.toggle('done', k < idx); });
      bP.disabled = idx === 0; bN.disabled = locked || idx === B.scenes.length - 1;
      bN.classList.toggle('pulse', !bN.disabled);
      root.classList.toggle('last', idx === B.scenes.length - 1);
    }
    bP.onclick = function () { go(idx - 1); }; bN.onclick = function () { if (!locked) go(idx + 1); };
    root.querySelector('[data-x]').onclick = function () { api.destroy(); if (opts.onExit) opts.onExit(); };
    root.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' && !bN.disabled) go(idx + 1); else if (e.key === 'ArrowLeft' && !bP.disabled) go(idx - 1); });
    go(0);

    var api = {
      sceneTypes: B.scenes.slice(), root: root, goto: go, next: function () { go(idx + 1); }, prev: function () { go(idx - 1); }, replay: function () { go(0); },
      current: function () { return B.scenes[idx]; },
      destroy: function () {
        if (destroyed) return; destroyed = true;
        if (cur && cur.destroy) { try { cur.destroy(); } catch (e) {} }
        tiltOff.forEach(function (f) { f(); }); if (stopHearts) stopHearts(); off(); W.audio.stop(); root.remove();
      }
    };
    W.engine.last = api; return api;
  }

  W.engine = { build: build, mount: mount, applyTheme: applyTheme, normCustom: normCustom, ALL_SCENES: ALL_SCENES, PSTYLES: PSTYLES, FRAMES: FRAMES };
})();
