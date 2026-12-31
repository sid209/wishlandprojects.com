/* ===== inlineedit.js - small pencil icons next to things inside the preview; each one edits ONLY that thing =====
   decorate(): runs after every scene is drawn in preview mode (never for the receiver).
   open():     the small edit sheet for one pencil. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var esc = function (s) { return W.esc(s); };
  var ART = [['gift', 'Gift box'], ['envelope', 'Envelope'], ['heart', 'Heart'], ['bear', 'Teddy'], ['cake', 'Cake'], ['book', 'Book'], ['jar', 'Wish jar'], ['lotus', 'Lotus'], ['diya', 'Diya'], ['tree', 'Xmas tree'], ['catLove', 'Kitty']];
  var SCENE_PEN = { royalgallery: ['photos', 'Edit photos'], photopuzzle: ['photos', 'Edit photos'], photostack: ['photos', 'Edit photos'], fogphoto: ['photos', 'Edit photos'], gallery: ['photos', 'Edit photos'], seal: ['letter', 'Change the letter design'], scrapboard: ['photos', 'Edit photos and how they look'], polaroids: ['photos', 'Edit photos and how they look'], photos: ['photos', 'Edit photos and how they look'], flipbook: ['photos', 'Edit photos and how they look'], letter: ['letter', 'Change the letter design'], kawaii: ['game', 'Edit the game'], voice: ['voice', 'Edit voice page words'], nyfire: ['nyfire', 'Edit the New Year page'], island: ['island', 'Edit the Island page'] };
  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function pen(label, cls) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ed-pen' + (cls ? ' ' + cls : ''); b.setAttribute('aria-label', label); b.title = label;
    b.innerHTML = W.art.icon('pen', 14); return b;
  }

  function decorate(sceneEl, type, ctx, pick) {
    var T = ctx.T, d = ctx.data, found = [], used = [];
    function leaf(text) {                                   // deepest element whose whole text equals `text`
      text = norm(text); if (!text) return null; var best = null;
      [].slice.call(sceneEl.querySelectorAll('*')).forEach(function (el) {
        if (best || el.closest('svg') || el.classList.contains('ed-pen') || el.closest('.ed-pen')) return;
        if (norm(el.textContent) !== text) return;
        var deeper = [].slice.call(el.children).some(function (c) { return norm(c.textContent) === text && c.tagName !== 'svg' && !c.closest('svg'); });
        if (!deeper) best = el;
      });
      if (!best) return null;
      var btn = best.closest('button, .btn'); if (btn && sceneEl.contains(btn)) best = btn;
      return used.indexOf(best) >= 0 ? null : best;
    }
    function add(el, spec, label, abs) { if (!el) return; used.push(el); found.push({ el: el, spec: spec, label: label, abs: abs }); }
    W.words.EDITABLE.forEach(function (e) {
      if (e[0] === 'revealNo') return;                       // the NO button runs away - no pencil on it
      var el = leaf(W.message.fill(T[e[0]] || '', d)); if (!el) return;
      add(el, { kind: 'text', key: e[0], label: e[1].replace(/^[A-Za-z ]+: /, '') }, 'Edit: ' + e[1].replace(/^[A-Za-z ]+: /, ''), !!el.closest('button, .btn') && el.matches('button, .btn'));
    });
    var man = [['signoff', 'Sign-off'], ['finalMessage', 'Final message']];   // name / sender / message are filled on the Create page only
    man.forEach(function (m) { var v = d[m[0]]; if (!v) return; var el = leaf(v); if (el) add(el, { kind: 'data', key: m[0], label: m[1] }, 'Edit: ' + m[1], false); });
    var mb = sceneEl.querySelector('[data-m]'); if (mb && used.indexOf(mb) < 0 && type === 'opening') add(mb, { kind: 'music', label: 'Music' }, 'Choose the music', true);
    [['.open-art', 'opening', 'Change the picture'], ['.cele-art', 'celebration', 'Change the picture'], ['.reveal-art', 'reveal', 'Change the picture']].forEach(function (a) {
      var el = sceneEl.querySelector(a[0]); if (el && !el.classList.contains('h3d')) add(el, { kind: 'art', scene: a[1], label: 'Picture' }, a[2], true);
    });
    found.forEach(function (f) {                             // insert after everything was measured
      var b = pen(f.label, f.abs ? 'abs' : '');
      b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); pick(f.spec); });
      b.addEventListener('touchstart', function (e) { e.stopPropagation(); }, { passive: true });
      if (f.abs) { var cs = getComputedStyle(f.el); if (cs.position === 'static') f.el.style.position = 'relative'; }
      f.el.appendChild(b);
    });
    function addSongPens(so) {                               // two pencils beside the song player
      if (!so || so.querySelector('.ed-pen')) return;
      var yt = so.classList.contains('song-yt'), row = document.createElement('div'); row.className = 'song-pens';
      [[{ kind: 'text', key: 'songTitle', label: 'Song title' }, 'Edit the song title'], [yt ? { kind: 'yt', label: 'YouTube link' } : { kind: 'music', label: 'Music' }, yt ? 'Change the YouTube song link' : 'Choose the song']].forEach(function (x) {
        var b = pen(x[1], ''); b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); pick(x[0]); }); row.appendChild(b);
      });
      so.appendChild(row);
    }
    if (type === 'song') addSongPens(sceneEl.querySelector('.song'));
    if (type === 'gifts') {                                  // added when the song gift is opened
      var gp = sceneEl.querySelector('.gift-panel');
      if (gp && window.MutationObserver) new MutationObserver(function () { addSongPens(gp.querySelector('.song')); }).observe(gp, { childList: true });
    }
    var sp = SCENE_PEN[type];
    if (sp) { var c = pen(sp[1], 'corner'); c.addEventListener('click', function (e) { e.stopPropagation(); pick({ kind: 'scene', scene: type }); }); sceneEl.appendChild(c); }
  }

  /* ---------- the little sheet ---------- */
  function open(draft, spec, done) {
    var C = W.catalog, cu = W.engine.normCustom(draft.data.custom), T0 = W.words.get(draft.occasionId, Object.assign({}, draft.data, { custom: null })), api, body = '', title = 'Edit';
    function finish() { draft.data.custom = W.engine.normCustom(cu); W.wishes.draft.set(draft); api.close(); done(); W.toast('Updated', 'ok'); }
    if (spec.kind === 'text') {
      title = 'Edit: ' + spec.label; var ph = W.message.fill(T0[spec.key] || '', draft.data);
      body = '<label class="ed-f"><span>' + esc(spec.label) + '</span><input class="input" id="ip-v" maxlength="90" value="' + esc(cu.text[spec.key] || '') + '" placeholder="' + esc(ph) + '"></label><p class="muted small">Empty = the automatic words.</p>';
    } else if (spec.kind === 'data') {
      title = 'Edit: ' + spec.label; var v = draft.data[spec.key] || '';
      body = spec.key === 'message' ? '<textarea class="textarea" id="ip-v" rows="6" maxlength="500">' + esc(v) + '</textarea>' : '<input class="input" id="ip-v" maxlength="' + (spec.key === 'finalMessage' ? 140 : 40) + '" value="' + esc(v) + '">';
    } else if (spec.kind === 'yt') {
      title = 'YouTube song link'; body = '<label class="ed-f"><span>YouTube link</span><input class="input" id="ip-v" inputmode="url" placeholder="https://youtu.be/..." value="' + esc(draft.data.youtube ? 'https://youtu.be/' + draft.data.youtube.id : '') + '"></label><p class="muted small">It plays inside the wish. Needs internet. Empty = no YouTube song.</p>';
    } else if (spec.kind === 'art') {
      title = 'Change the picture'; var cur = cu.art[spec.scene] || '';
      body = '<div class="art-pick">' + [['', 'Default']].concat(ART).map(function (a) {
        var pv = a[0] && typeof W.art[a[0]] === 'function' ? W.art[a[0]]() : '<span class="ap-def">Auto</span>';
        return '<button type="button" class="ap' + (cur === a[0] ? ' on' : '') + '" data-ap="' + a[0] + '"><i>' + pv + '</i><small>' + esc(a[1]) + '</small></button>';
      }).join('') + '</div>';
    } else if (spec.kind === 'music') {
      title = 'Choose the music'; var cm = draft.data.music && draft.data.music !== 'custom' ? draft.data.music : 'none';
      body = '<div class="music-pick">' + C.music.map(function (m) {
        return '<div class="mp"><label><input type="radio" name="mu" value="' + m.id + '"' + (cm === m.id ? ' checked' : '') + '> <span>' + esc(m.name) + '</span></label>' + (m.id !== 'none' ? '<button type="button" class="btn btn-ghost btn-sm" data-pl="' + m.id + '">Play</button>' : '') + '</div>';
      }).join('') + '</div><p class="muted small">Music only plays when the receiver taps the music button.</p>';
    }
    api = W.sheet.open({ title: title, body: '<div class="ip">' + body + '<div class="act-row"><button type="button" class="btn btn-ghost" id="ip-reset">' + (spec.kind === 'art' ? 'Default' : 'Reset') + '</button><button type="button" class="btn btn-gold" id="ip-ok">Done</button></div></div>', onClose: function () { if (spec.kind === 'music') W.audio.stop(); } });
    var b = api.body, val = b.querySelector('#ip-v');
    b.querySelectorAll('[data-ap]').forEach(function (x) { x.onclick = function () { cu.art[spec.scene] = x.dataset.ap; b.querySelectorAll('.ap').forEach(function (y) { y.classList.toggle('on', y === x); }); }; });
    b.querySelectorAll('[data-pl]').forEach(function (x) { x.onclick = function () { var st = W.audio.state(); if (st.playing && st.track === x.dataset.pl) W.audio.stop(); else W.audio.play(x.dataset.pl); }; });
    b.querySelector('#ip-reset').onclick = function () {
      if (spec.kind === 'text') { delete cu.text[spec.key]; finish(); }
      else if (spec.kind === 'art') { delete cu.art[spec.scene]; finish(); }
      else if (spec.kind === 'music') { var r = b.querySelector('input[value=none]'); if (r) r.checked = true; }
      else if (val) { val.value = spec.key === 'signoff' ? 'With all my love,' : ''; }
    };
    b.querySelector('#ip-ok').onclick = function () {
      if (spec.kind === 'text') { var t = val.value.replace(/[<>]/g, '').trim(); if (t) cu.text[spec.key] = t; else delete cu.text[spec.key]; }
      else if (spec.kind === 'data') {
        var x = spec.key === 'finalMessage' ? W.message.clean(val.value, 140) : val.value.replace(/[<>]/g, '').trim().slice(0, spec.key === 'message' ? 500 : 60);
        if (spec.key === 'recipient' && !x) { W.toast('The name cannot be empty.', 'bad'); return; }
        draft.data[spec.key] = x;
      } else if (spec.kind === 'yt') {
        var yv = val.value.trim(), yid = yv ? W.youtube.parse(yv) : null;
        if (yv && !yid) { W.toast('That does not look like a YouTube link.', 'bad'); return; }
        draft.data.youtube = yid ? { id: yid } : null;
      } else if (spec.kind === 'music') { var ch = b.querySelector('input[name=mu]:checked'); draft.data.music = ch ? ch.value : 'none'; }
      finish();
    };
  }
  W.inlineEdit = { decorate: decorate, open: open, ART: ART };
})();
