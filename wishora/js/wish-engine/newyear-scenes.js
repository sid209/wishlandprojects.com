/* newyear-scenes.js - Playable New Year scenes (themes 'fireworks' and 'island').
   Two self-contained games shipped with the app:
   - 'nyfire' : "New Year Fireworks"  (PIN -> light the fuse -> rocket + midnight show -> photos -> letter -> video)
   - 'island' : "Island New Year 3D"  (walk around a 3D island with your person, collect memories, wish board, fireworks)
   Both run in a same-origin iframe that fills the stage, so their own styles and scripts never leak into the app.
   Contract: scene(ctx) -> { el, destroy }. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.scenes = W.scenes || {};
  function node(cls) { var d = document.createElement('div'); d.className = cls; return d; }
  function v(s, max) { s = String(s == null ? '' : s).trim(); return max ? s.slice(0, max) : s; }

  /** Common full-bleed iframe scene wrapper. */
  function frameScene(c, o) {
    var d = c.data || {};
    var el = node('sc sc-ny');
    var fr = document.createElement('iframe');
    fr.className = 'ny-frame';
    fr.setAttribute('title', o.title);
    fr.setAttribute('allow', 'autoplay; fullscreen');
    fr.setAttribute('allowfullscreen', '');
    fr.setAttribute('loading', 'eager');
    el.appendChild(fr);
    var loaded = false, dead = false;
    fr.onload = function () {
      loaded = true;
      try { o.onLoad(fr, d); } catch (e) { console.warn('New Year scene:', e); }
    };
    fr.src = o.src;
    /* On the receiver's full-screen view the iframe should fill the whole screen, like the other game themes. */
    return {
      el: el,
      destroy: function () {
        dead = true;
        try { fr.src = 'about:blank'; } catch (e) { }
        if (el.parentNode) el.parentNode.removeChild(el);
      }
    };
  }

  /* ---------------- New Year Fireworks (PIN / match / rocket / show) ---------------- */
  W.scenes.nyfire = function (c) {
    var d = c.data || {}, th = c.theme || (W.catalog && W.catalog.theme('fireworks')) || {}, cu = d.custom || {}, ny = cu.ny || {};
    /* Theme palette + the user's Colours choices, exactly like the other themes (applyTheme). */
    var pal = Object.assign({}, th.pal || {}, cu.pal || {});
    return frameScene(c, {
      title: 'New Year fireworks game',
      src: 'themes/newyear/index.html?v=741',
      onLoad: function (fr, data) {
        var win = fr.contentWindow;
        var photos = (Array.isArray(data.photos) ? data.photos : []).filter(function (p) { return typeof p === 'string' && p; }).slice(0, 8);
        var cp = cu.photo || {};
        var cfg = {
          pin: ny.pin || '2027',
          name: v(data.recipient, 40) || 'Friend',
          sender: v(data.sender, 40) || 'Someone special',
          year: ny.year || String(new Date().getFullYear() + 1),
          title: ny.title || '',
          signoff: v(data.signoff, 60),
          message: v(data.message, 500) || 'May the new year bring you lots of happiness, good health and every wish of yours come true.',
          photos: photos,
          video: '',
          youtube: data.youtube && data.youtube.id ? 'https://www.youtube.com/watch?v=' + data.youtube.id : '',
          pal: pal,
          showSetup: false,
          /* Photo page settings from the app's photo panel: display style, frame, captions + caption word. */
          photo: { style: cp.style || 'auto', frame: cp.frame || 'none', captions: cp.captions !== false, label: cp.label || 'Memory' },
          themePhotoStyle: (th && th.photoStyle) || 'polaroid'
        };
        try { win.postMessage({ type: 'nyfire:config', config: cfg }, '*'); } catch (e) { }
      }
    });
  };

  /* ---------------- Island New Year (3D island game) ----------------
     Opens straight into the island: the wish data is filled in and the start form is submitted for the visitor
     (no start screen / no theme settings asked). */
  W.scenes.island = function (c) {
    var d = c.data || {};
    return frameScene(c, {
      title: 'Island New Year 3D game',
      src: 'island-newyear/index.html',
      onLoad: function (fr, data) {
        var win;
        try { win = fr.contentWindow; } catch (e) { return; }
        if (!win || !win.Island) return;
        var photos = (Array.isArray(data.photos) ? data.photos : []).filter(function (p) { return typeof p === 'string' && p; }).slice(0, 8);
        /* The island's start form needs at least one photo: use the app's placeholder photos when the wish has none. */
        var srcs = photos.length ? photos : [0, 1, 2, 3].map(function (i) { return W.art && W.art.placeholderPhoto ? W.art.placeholderPhoto(i) : ''; }).filter(Boolean);
        var info = {
          from: v(data.sender, 20) || 'You',
          to: v(data.recipient, 20) || 'Friend',
          letter: v(data.message, 400) || 'Happy New Year! Wishing you a wonderful year ahead.',
          wish: '',
          photos: srcs
        };
        try {
          win.Island.load(info);
          var doc = fr.contentDocument || win.document;
          if (!doc) return;
          /* Hide the island's start screen while the wish data is submitted (shown again only if opening fails). */
          var startEl = doc.getElementById('start');
          if (startEl) startEl.style.display = 'none';
          setTimeout(function () { try { if (startEl && startEl.isConnected) startEl.style.display = ''; } catch (e) { } }, 3500);
          var set = function (id, val) { var f = doc.getElementById(id); if (f && val) f.value = val; };
          set('sfrom', info.from); set('sto', info.to); set('sletter', info.letter);
          /* Convert the wish photos to real files for the island's own photo input, then submit its start form. */
          var open = function (files) {
            var inp = doc.getElementById('sphotos');
            if (inp && files.length && typeof DataTransfer === 'function') {
              try { var dt = new DataTransfer(); files.forEach(function (f) { dt.items.add(f); }); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { }
            }
            var go = doc.getElementById('go');
            if (go) go.click();
            else { var form = doc.getElementById('setup'); if (form && form.requestSubmit) form.requestSubmit(); }
          };
          if (typeof fetch === 'function' && typeof File === 'function') {
            Promise.all(srcs.map(function (src, i) {
              return fetch(src).then(function (r) { return r.blob(); }).then(function (b) {
                return new File([b], 'memory-' + (i + 1) + '.jpg', { type: b.type || 'image/jpeg' });
              }).catch(function () { return null; });
            })).then(function (files) { open(files.filter(Boolean)); }).catch(function () { open([]); });
          } else open([]);
        } catch (e) { console.warn('Island open:', e); }
      }
    });
  };
})();
