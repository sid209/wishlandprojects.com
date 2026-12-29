/* ===== util.js - tiny helpers shared by everything ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.VERSION='7.39';

  /** Escape user text for safe HTML insertion. ALWAYS use this for user-entered strings. */
  W.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  W.$ = function (sel, root) { return (root || document).querySelector(sel); };
  W.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  W.el = function (html) {
    var t = document.createElement('template');
    t.innerHTML = String(html).trim();
    return t.content.firstElementChild;
  };
  W.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  W.debounce = function (fn, ms) {
    var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); };
  };
  /** Unguessable id: 128 bits of crypto randomness, base64url. */
  W.uid = function (bytes) {
    var a = new Uint8Array(bytes || 16);
    (window.crypto || window.msCrypto).getRandomValues(a);
    var s = ''; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  W.fmtDate = function (iso) {
    if (!iso) return '';
    var d = new Date(iso + 'T00:00:00'); if (isNaN(d)) return '';
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  };
  W.reducedMotion = function () {
    var s = W.store && W.store.get('settings', {});
    return !!(s && s.reducedMotion) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  /* ---- Toast ---- */
  var toastTimer;
  W.toast = function (msg, kind) {
    var box = document.getElementById('toast'); if (!box) return;
    box.innerHTML = '';
    var t = document.createElement('div');
    t.className = 'toast' + (kind === 'bad' ? ' bad' : '');
    t.textContent = msg;               // textContent => safe
    box.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.innerHTML = ''; }, 3200);
  };

  /* ---- Bottom sheet / confirm ---- */
  var sheetOpen = null;
  W.sheet = {
    open: function (opts) {
      W.sheet.close(true);
      var m = document.getElementById('modal');
      m.innerHTML = '<div class="backdrop"></div><section class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grip"></div><div class="sheet-head"><h3>' + W.esc(opts.title || '') + '</h3>' +
        '<button class="icon-btn" data-x aria-label="Close" style="width:38px;height:38px">' + W.art.icon('x', 18) + '</button></div>' +
        '<div class="sheet-body"></div></section>';
      var body = m.querySelector('.sheet-body');
      if (typeof opts.body === 'string') body.innerHTML = opts.body; else if (opts.body) body.appendChild(opts.body);
      requestAnimationFrame(function () { m.classList.add('open'); });
      m.style.pointerEvents = 'auto';
      var api = { el: m, body: body, close: function () { W.sheet.close(); } };
      m.querySelector('[data-x]').onclick = api.close;
      m.querySelector('.backdrop').onclick = api.close;
      sheetOpen = { api: api, onClose: opts.onClose };
      if (opts.onOpen) opts.onOpen(api);
      return api;
    },
    close: function (silent) {
      var m = document.getElementById('modal'); if (!m) return;
      var cur = sheetOpen; sheetOpen = null;
      m.classList.remove('open'); m.style.pointerEvents = 'none';
      setTimeout(function () { if (!sheetOpen) m.innerHTML = ''; }, 300);
      if (cur && cur.onClose && !silent) cur.onClose();
    }
  };
  W.confirm = function (message, okLabel, danger) {
    return new Promise(function (resolve) {
      var done = false;
      var api = W.sheet.open({
        title: 'Please confirm',
        body: '<p style="margin-bottom:16px">' + W.esc(message) + '</p><div style="display:flex;gap:10px">' +
          '<button class="btn btn-ghost" style="flex:1" data-no>Cancel</button>' +
          '<button class="btn btn-gold" style="flex:1' + (danger ? ';background:linear-gradient(180deg,#ff9aa8,#e0405a);color:#fff' : '') + '" data-yes>' + W.esc(okLabel || 'OK') + '</button></div>',
        onClose: function () { if (!done) { done = true; resolve(false); } }
      });
      api.body.querySelector('[data-no]').onclick = function () { done = true; api.close(); resolve(false); };
      api.body.querySelector('[data-yes]').onclick = function () { done = true; api.close(); resolve(true); };
    });
  };
})();

/* ===== W.tilt - layered "3D" pointer-follow tilt (CSS perspective + preserve-3d). Not WebGL. Returns a cleanup fn. ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.tilt = function (el, max) {
    if (!el || (W.reducedMotion && W.reducedMotion())) return function () {};
    max = max || 10;
    el.classList.add('tilt3d');
    var raf = 0, rx = 0, ry = 0;
    function apply() { raf = 0; el.style.setProperty('--rx', rx.toFixed(2) + 'deg'); el.style.setProperty('--ry', ry.toFixed(2) + 'deg'); }
    function mv(e) {
      var r = el.getBoundingClientRect(); if (!r.width) return;
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      ry = Math.max(-max, Math.min(max, x * max * 2)); rx = Math.max(-max, Math.min(max, -y * max * 2));
      if (!raf) raf = requestAnimationFrame(apply);
    }
    function lv() { rx = ry = 0; if (!raf) raf = requestAnimationFrame(apply); }
    el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv); el.addEventListener('pointerup', lv);
    return function () { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); el.removeEventListener('pointerup', lv); if (raf) cancelAnimationFrame(raf); };
  };
})();
