/* ===== create.js - Personalization form + photo / voice / music / PIN handling =====
   The form is driven by the occasion's field config. Draft autosaves; switching theme never clears anything. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var esc = W.esc;

  var draftWarned = false;
  function persist(d) {
    var r = W.wishes.draft.set(d);
    if (!r.ok && !draftWarned) { draftWarned = true; W.toast(r.error === 'quota' ? 'Storage is full - remove a photo or delete old wishes so your draft can save.' : 'Your draft could not be saved on this browser.', 'bad'); }
  }


  /* ---------- occasion picker: first screen of a new wish, and "change occasion" (details are kept) ---------- */
  /* A theme chosen on the Themes page ("Use this theme") is kept for the next new wish. */
  function pendingTheme() { var p = W.store.get('pendingTheme', ''); if (p && W.catalog.theme(p)) { W.store.remove('pendingTheme'); return p; } return ''; }
  function applyOccasion(draft, nid) {
    var C = W.catalog, d = draft.data;
    var old = [0, 1].reduce(function (a, pg) { return a.concat(W.words.suggest(draft.occasionId, d, pg)); }, []).concat(W.words.suggest(draft.occasionId, d, 2));
    if (!d.message.trim() || d.msgAuto || old.indexOf(d.message) >= 0) { d.message = ''; d.msgAuto = false; }
    var nrel = C.occasion(nid).fields.filter(function (f) { return f.key === 'relation'; })[0];
    if (nrel && nrel.options.indexOf(d.relation) < 0) d.relation = '';
    var rec = C.recommended(nid); draft.occasionId = nid; draft.themeId = pendingTheme() || rec[0]; draft.step = 1;
    if (C.theme(draft.themeId)) d.music = C.theme(draft.themeId).music || d.music;
  }
  function picker(root, keep) {
    var C = W.catalog;
    root.innerHTML = '<div class="create picker">' + W.ui.header('create') + '<div class="pick"><h1 class="script gold-text">What are we celebrating?</h1><p class="muted center">Tap one. Your festival is not here? Choose <b>My Own Wish</b>.</p><div class="pick-grid">' +
      C.occasionOrder.map(function (id) { var o = C.occasions[id]; return '<button class="pick-card' + (o.isCustom ? ' pick-custom' : '') + '" data-o="' + id + '"><div>' + W.art.byKey(o.cardArt || o.art) + '</div><b>' + esc(o.name) + '</b></button>'; }).join('') + '</div></div></div>';
    W.ui.bindHeader(root, { backTo: '/home' });
    W.$$('[data-o]', root).forEach(function (b) { b.onclick = function () {
      var id = b.dataset.o, cur = W.wishes.draft.get();
      if (keep && cur && C.occasion(cur.occasionId)) { applyOccasion(cur, id); persist(cur); }
      else { var nb = W.wishes.draft.blank(id, pendingTheme() || C.recommended(id)[0]); nb.data.sender = defaultSender(); nb.quick = true; persist(nb); }
      W.router.go('/create', { replace: true });
    }; });
  }

  /* ---------- photo sheet ---------- */
  function openPhotos(draft, onChange) {
    var CFG = W.photos.config, slots = draft.data.photos.map(function (u) { return { st: 'ready', url: u }; }), api;
    function save() { draft.data.photos = slots.filter(function (s) { return s.st === 'ready'; }).map(function (s) { return s.url; }); persist(draft); onChange(); }
    function draw() {
      var ready = slots.filter(function (s) { return s.st === 'ready'; }).length;
      var h = '<p class="muted small" style="margin-bottom:10px">Add up to ' + CFG.max + ' photos (3-4 works best). JPG, PNG or WebP, max 10 MB each. Photos are optional.</p><div class="slots">';
      for (var i = 0; i < CFG.max; i++) {
        var s = slots[i];
        if (!s) h += '<label class="slot add fpick" aria-label="Add photo ' + (i + 1) + '">' + ic('plus', 28) + '<span>Add</span><input type="file" class="fpick-in" data-addf accept="image/*" multiple></label>';
        else if (s.st === 'loading') h += '<div class="slot"><div class="prog"><i style="width:' + Math.round(s.p * 100) + '%"></i></div><span>Uploading ' + Math.round(s.p * 100) + '%</span></div>';
        else if (s.st === 'error') h += '<div class="slot err-slot"><span>' + esc(s.msg) + '</span><button class="btn btn-ghost btn-sm" data-retry="' + i + '">Retry</button><button class="link" data-rm="' + i + '">Remove</button></div>';
        else h += '<div class="slot has"><img alt="Photo ' + (i + 1) + '" src="' + esc(s.url) + '"><div class="slot-act"><button data-rep="' + i + '" aria-label="Replace photo ' + (i + 1) + '">' + ic('refresh', 16) + '</button><button data-rm="' + i + '" aria-label="Remove photo ' + (i + 1) + '">' + ic('trash', 16) + '</button></div></div>';
      }
      h += '</div><p class="tiny center" style="margin-top:10px">' + ready + ' / ' + CFG.max + ' added' + (ready && ready < CFG.recommendedMin ? ' - ' + CFG.recommendedMin + ' or more looks best' : '') + '</p><input type="file" id="pf" accept="image/*" hidden multiple><button class="btn btn-gold btn-block" id="pdone" style="margin-top:12px">Done</button>';
      api.body.innerHTML = h; bind();
    }
    var target = null;
    function pick(i) { target = i; var f = api.body.querySelector('#pf'); f.multiple = i == null || i >= slots.length; f.value = ''; f.click(); }
    function handle(i, file) {
      var s = { st: 'loading', p: 0, file: file }; if (i != null && i < slots.length) slots[i] = s; else slots.push(s);
      var me = s;
      W.photos.process(file, function (p) { me.p = p; if (api.body.isConnected) draw(); }).then(function (u) { me.st = 'ready'; me.url = u; delete me.file; save(); if (api.body.isConnected) draw(); })
        .catch(function (e) { me.st = 'error'; me.msg = e.message; if (api.body.isConnected) draw(); });
      draw();
    }
    function bind() {
      var f = api.body.querySelector('#pf');
      f.onchange = function () {
        var files = Array.prototype.slice.call(f.files || []); if (!files.length) return;
        if (target != null && target < slots.length) { handle(target, files[0]); return; }
        var room = CFG.max - slots.length; if (files.length > room) W.toast('Only ' + CFG.max + ' photos fit - extra ones were skipped.');
        files.slice(0, room).forEach(function (fl) { handle(null, fl); });
      };
      W.$$('[data-addf]', api.body).forEach(function (inp) { inp.onchange = function () {
        var files = Array.prototype.slice.call(inp.files || []); inp.value = ''; if (!files.length) return; target = null;
        var room = CFG.max - slots.length; if (files.length > room) W.toast('Only ' + CFG.max + ' photos fit - extra ones were skipped.');
        files.slice(0, room).forEach(function (fl) { handle(null, fl); });
      }; });
      W.$$('[data-rep]', api.body).forEach(function (b) { b.onclick = function () { pick(+b.dataset.rep); }; });
      W.$$('[data-rm]', api.body).forEach(function (b) { b.onclick = function () { slots.splice(+b.dataset.rm, 1); save(); draw(); }; });
      W.$$('[data-retry]', api.body).forEach(function (b) { b.onclick = function () { var i = +b.dataset.retry, fl = slots[i].file; if (fl) handle(i, fl); else { slots.splice(i, 1); draw(); } }; });
      api.body.querySelector('#pdone').onclick = api.close;
    }
    api = W.sheet.open({ title: 'Add Photos', body: '' }); draw();
  }

  /* ---------- voice sheet ---------- */
  function openVoice(draft, onChange) {
    var state = draft.data.voice ? 'done' : 'idle', rec = null, secs = 0, msg = '', api, audio = null;
    function draw() {
      var v = draft.data.voice, h = '';
      if (!W.voice.supported()) h += '<div class="note">Voice recording is not supported on this browser. You can still create the wish without it.</div>';
      else if (state === 'idle') h += '<p class="muted small">Record up to ' + W.voice.maxSec + ' seconds. Your browser will ask for microphone permission only after you tap Record.</p><button class="btn btn-gold btn-block" id="vrec">' + ic('mic', 20) + ' Record</button>';
      else if (state === 'asking') h += '<p class="muted center">Waiting for microphone permission...</p>';
      else if (state === 'rec') h += '<div class="rec-live"><span class="rec-dot"></span><b>' + Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2) + '</b></div><button class="btn btn-gold btn-block" id="vstop">' + ic('pause', 20) + ' Stop</button>';
      else if (state === 'done' && v) h += '<div class="vp"><button class="vp-btn" id="vplay" aria-label="Play recording">' + ic('play', 26) + '</button><div class="vp-meta"><b>Voice message (' + v.dur + 's)</b><div class="vp-bar"><i id="vbar"></i></div></div></div><div class="row2"><button class="btn btn-ghost btn-sm" id="vretry">' + ic('refresh', 16) + ' Re-record</button><button class="btn btn-ghost btn-sm" id="vdel">' + ic('trash', 16) + ' Delete</button></div>';
      if (msg) h += '<div class="note" role="alert" style="margin-top:10px">' + esc(msg) + '</div><button class="btn btn-ghost btn-sm" id="vagain" style="margin-top:8px">' + ic('refresh', 16) + ' Try again</button>';
      h += '<button class="btn btn-ghost btn-block" id="vdone" style="margin-top:12px">' + (draft.data.voice ? 'Done' : 'Skip voice message') + '</button>';
      api.body.innerHTML = h; bind();
    }
    function start() {
      msg = ''; state = 'asking'; draw();
      rec = W.voice.recorder({
        onStart: function () { state = 'rec'; secs = 0; draw(); },
        onTick: function (s) { secs = s; var b = api.body.querySelector('.rec-live b'); if (b) b.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); },
        onDone: function (r) { draft.data.voice = r; state = 'done'; persist(draft); onChange(); if (api.body.isConnected) draw(); },
        onError: function (m) { state = draft.data.voice ? 'done' : 'idle'; msg = m; if (api.body.isConnected) draw(); }
      });
      rec.start();
    }
    function bind() {
      var q = function (id) { return api.body.querySelector(id); };
      if (q('#vrec')) q('#vrec').onclick = start;
      if (q('#vagain')) q('#vagain').onclick = function () { msg = ''; if (draft.data.voice) draw(); else start(); };
      if (q('#vstop')) q('#vstop').onclick = function () { rec && rec.stop(); };
      if (q('#vretry')) q('#vretry').onclick = function () { if (audio) audio.pause(); draft.data.voice = null; persist(draft); onChange(); start(); };
      if (q('#vdel')) q('#vdel').onclick = function () { if (audio) audio.pause(); draft.data.voice = null; state = 'idle'; persist(draft); onChange(); draw(); };
      if (q('#vplay')) q('#vplay').onclick = function () {
        if (!audio) { audio = new Audio(draft.data.voice.dataUrl); audio.ontimeupdate = function () { var b = q('#vbar'); if (b) b.style.width = (audio.duration ? audio.currentTime / audio.duration * 100 : 0) + '%'; }; audio.onended = audio.onpause = function () { var p = q('#vplay'); if (p) p.innerHTML = ic('play', 26); }; }
        if (audio.paused) { audio.play(); q('#vplay').innerHTML = ic('pause', 26); } else audio.pause();
      };
      q('#vdone').onclick = api.close;
    }
    api = W.sheet.open({ title: 'Voice Message', body: '', onClose: function () { if (rec) rec.cancel(); if (audio) audio.pause(); } }); draw();
  }

  /* ---------- wizard helpers ---------- */
  function today() { var n = new Date(); return n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); }
  function defaultSender() { var s = W.auth.session(); return s && !s.guest && s.name ? s.name : ''; }
  W.ui.wizard = function (step) {
    var labels = ['wiz.1', 'wiz.2', 'wiz.3'];
    return '<div class="wiz-bar" role="progressbar" aria-valuemin="1" aria-valuemax="3" aria-valuenow="' + step + '" aria-label="' + esc(W.t('wiz.step', { n: step })) + '"><div class="wiz-steps">' +
      labels.map(function (k, i) { var n = i + 1; return '<div class="wiz-step' + (n === step ? ' on' : n < step ? ' done' : '') + '"><i>' + (n < step ? '✓' : n) + '</i><span>' + esc(W.t(k)) + '</span></div>'; }).join('') +
      '</div><div class="wiz-track"><i style="width:' + Math.round((step - 0.5) / 3 * 100) + '%"></i></div></div>';
  };


  /* ---------- the form: ONE page. Name + relationship + Create. Everything else is optional under "Add extras". ---------- */
  W.router.add('/create', async function (root, params, query) {
    var draft = W.wishes.draft.get(), C = W.catalog;
    var qOcc = query && query.get('occ'), qTh = query && query.get('theme');
    if (qOcc && C.occasion(qOcc)) {
      if (qTh && !C.theme(qTh)) qTh = '';
      var hasWork = draft && draft.data && (draft.data.recipient || draft.data.message) && !draft.editId && !draft.data.msgAuto;
      var fresh = function () { var b = W.wishes.draft.blank(qOcc, qTh || pendingTheme() || C.recommended(qOcc)[0]); b.data.sender = defaultSender(); b.quick = true; W.wishes.draft.set(b); };
      if (draft && draft.occasionId === qOcc && !draft.editId) { if (qTh) { draft.themeId = qTh; W.wishes.draft.set(draft); } else { var pt = pendingTheme(); if (pt) { draft.themeId = pt; W.wishes.draft.set(draft); } } }
      else if (hasWork) {
        var ok = await W.confirm('You have an unfinished wish. Start a new one for this occasion? (Your old draft will be replaced.)', 'Start new');
        if (ok) fresh(); else { W.router.go('/create', { replace: true }); return; }
      } else fresh();
      W.router.go('/create', { replace: true }); return;
    }
    draft = W.wishes.draft.get();
    if (!draft || !C.occasion(draft.occasionId) || (query && query.get('pick') === '1')) { picker(root, !!(draft && C.occasion(draft.occasionId))); return; }
    var o = C.occasion(draft.occasionId), d = draft.data, previewAudio = false, pinRaw = '', sugPage = 0, isCustom = !!o.isCustom;
    if (!C.theme(draft.themeId)) draft.themeId = C.recommended(draft.occasionId)[0];
    d.lang = 'en'; draft.quick = true; draft.step = 1;
    var relF = o.fields.filter(function (f) { return f.key === 'relation'; })[0], otherF = o.fields.filter(function (f) { return f.key !== 'relation'; });
    var $ = function (id) { return W.$(id, root); };

    function fieldHtml(f) {
      var v = d[f.key] == null ? '' : d[f.key];
      var ctl = f.type === 'select'
        ? '<select class="select" id="f-' + f.key + '"><option value="">' + esc(f.placeholder) + '</option>' + f.options.map(function (op) { return '<option' + (op === v ? ' selected' : '') + '>' + esc(op) + '</option>'; }).join('') + '</select>'
        : '<input class="input" id="f-' + f.key + '" type="' + f.type + '" ' + (f.type === 'number' ? 'inputmode="numeric" min="' + f.min + '" max="' + f.max + '" ' : '') + 'placeholder="' + esc(f.placeholder || '') + '" value="' + esc(v) + '">';
      return '<div class="field"><label for="f-' + f.key + '"><span class="fic">' + ic(f.type === 'date' ? 'calendar' : f.type === 'select' ? 'users' : 'user', 20) + '</span>' + esc(f.label.replace(/ \(optional\)/, '')) + (f.type === 'select' ? ' <span class="req">*</span>' : '') + '</label>' + ctl + '<div class="err" id="e-' + f.key + '"></div></div>';
    }
    var nameLab = isCustom ? 'Name of the occasion or festival' : '';
    root.innerHTML = '<div class="create wiz-page">' + W.ui.header('create') + '<div class="wiz">' + W.ui.wizard(1) + '<div class="wiz-save" id="wsave" aria-live="polite"></div></div>' +
      '<section class="c-hero c-hero-sm"><div class="c-hero-txt"><h1 class="script">' + esc(o.create.title) + '</h1><span class="swash"></span><p>Just 3 things: who, relation, your name. Then tap Create.</p></div><div class="c-hero-art">' + W.art.byKey(o.art === 'bear' ? 'gift' : o.art) + '</div></section>' +
      '<form class="c-card" id="cf" novalidate autocomplete="off"><div id="st1">' +
      '<button type="button" class="occ-now" id="occ-now"><span>Wish type</span><b>' + esc(o.name) + '</b><em>Change</em></button>' +
      (isCustom ? '<div class="field"><label for="f-occName"><span class="fic">' + ic('star', 20) + '</span>' + nameLab + ' <span class="req">*</span></label><input class="input" id="f-occName" maxlength="40" placeholder="e.g. Eid Mubarak, Raksha Bandhan, Pongal" value="' + esc(d.occName || '') + '"><div class="err" id="e-occName"></div></div>' : '') +
      '<div class="field"><label for="f-recipient"><span class="fic">' + ic('user', 20) + '</span>' + esc(o.create.recipientLabel) + ' <span class="req">*</span></label><input class="input" id="f-recipient" maxlength="40" placeholder="' + esc(W.t('f.nameph')) + '" value="' + esc(d.recipient) + '"><div class="err" id="e-recipient"></div></div>' +
      fieldHtml(relF) +
      '<div class="field"><label for="f-sender"><span class="fic">' + ic('heart', 20) + '</span>' + esc(W.t('f.you')) + ' <span class="req">*</span></label><input class="input" id="f-sender" maxlength="40" placeholder="' + esc(W.t('f.youph')) + '" value="' + esc(d.sender) + '"><div class="err" id="e-sender"></div></div>' +
      '<button type="button" class="xtras-btn" id="xt" aria-expanded="false">' + ic('plus', 20) + ' <b>Add extras</b> <small>(optional: message, photos, voice, music, PIN)</small></button>' +
      '<div id="extras" hidden>' +
      '<div class="sug" id="sug"></div>' +
      '<div class="field"><label for="f-message"><span class="fic">' + ic('pen', 20) + '</span>' + esc(W.t('f.msg')) + '</label><div class="ta-wrap"><textarea class="textarea" id="f-message" placeholder="' + esc(W.t('f.msgph')) + '">' + esc(d.message) + '</textarea><span class="counter" id="cnt">0/500</span></div><div class="err" id="e-message"></div></div>' +
      '<div class="row2">' + otherF.map(fieldHtml).join('') + '</div>' +
      '<div class="media-row">' +
      '<div class="mbox"><div class="m-top">' + ic('image', 30) + '<div><b>Add Photos</b><small id="ph-n"></small></div></div><button type="button" class="btn-gold-sm" id="b-photos">Choose</button></div>' +
      '<div class="mbox"><div class="m-top">' + ic('mic', 30) + '<div><b>Record Voice</b><small id="vo-n">(Optional)</small></div></div><button type="button" class="btn-gold-sm" id="b-voice">Record</button></div>' +
      '<div class="mbox"><div class="m-top">' + ic('music', 30) + '<div><b>Background Music</b></div></div><div class="m-sel"><select class="select sm" id="f-music" aria-label="Background music">' + C.music.map(function (m) { return '<option value="' + m.id + '"' + (m.id === d.music ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('') + '</select><button type="button" class="round-play" id="b-mplay" aria-label="Play music sample">' + ic('play', 18) + '</button></div></div></div>' +
      '<div class="mbox song-box yt-box"><div class="m-top">' + ic('music', 30) + '<div><b>YouTube Song Link</b><small>(Optional - paste a link; it plays on the Song page)</small></div></div><input class="input sm" id="f-yt" inputmode="url" autocomplete="off" placeholder="https://youtu.be/..." value="' + (d.youtube ? esc('https://youtu.be/' + d.youtube.id) : '') + '"><small id="yt-s" class="tiny"></small></div>' +
      '<div class="mbox pin"><div class="m-top">' + ic('lock', 26) + '<div><b>Secret PIN</b><small>(Optional)</small></div></div><div class="pin-in"><input class="input sm" id="f-pin" type="password" inputmode="numeric" maxlength="4" pattern="\\d*" autocomplete="off" placeholder="4-Digit PIN"><button type="button" class="eye2" id="pin-eye" aria-label="Show PIN">' + ic('eye', 20) + '</button></div><div class="err" id="e-pin"></div></div>' +
      '<p class="tiny pin-note" id="pin-note" hidden>' + esc(W.security.PIN_NOTE) + '</p>' +
      (draft.themeId === 'fireworks' ? '<div class="mbox ny-box"><div class="m-top">' + ic('sparkle', 30) + '<div><b>New Year theme</b><small id="ny-n"></small></div></div><button type="button" class="btn-gold-sm" id="b-ny">Change</button></div>' : '') +
      '<label class="chk" style="margin:10px 0"><input type="checkbox" id="x-spark"' + (W.settings.get().sparkles ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span><span>Sparkle effects</span></label>' +
      '</div>' +
      '<button type="submit" class="btn btn-gold btn-block cont big-cta" id="create">' + ic('sparkle', 22) + ' <span>Create wish</span></button>' +
      '<p class="tiny center" style="margin-top:8px">We pick the theme and write the message. You can change them after.</p></div></form>' +
      '<p class="script c-foot">Turn Your Feelings into a Magical Surprise...</p></div>';
    var saveTimer = null;
    function markSaved() { var el = $('#wsave'); if (!el) return; el.className = 'wiz-save ok'; el.textContent = '✓ ' + W.t('wiz.saved'); }
    function markSaving() { var el = $('#wsave'); if (el) { el.className = 'wiz-save'; el.textContent = W.t('wiz.saving'); } }
    function save() { draft.step = 1; persist(draft); markSaved(); }
    var saveSoon = function () { markSaving(); clearTimeout(saveTimer); saveTimer = setTimeout(save, 350); };
    W.ui.bindHeader(root, { backTo: '/home', back: function () { W.router.go('/create?pick=1'); } });
    $('#occ-now').onclick = function () { save(); W.router.go('/create?pick=1'); };
    $('#xt').onclick = function () { var ex = $('#extras'); ex.hidden = !ex.hidden; this.setAttribute('aria-expanded', String(!ex.hidden)); if (!ex.hidden) { drawSug(); ex.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };

    function nySummary() {
      var el = $('#ny-n'); if (!el) return;
      var cu = W.engine.normCustom(d.custom), ny = cu.ny || {}, cp = cu.photo || {};
      var sty = ({ auto: 'Theme default', polaroid: 'Polaroids', carousel: 'Slider', book: 'Photo book', orbit: '3D ring' })[cp.style || 'auto'] || 'Polaroids';
      el.textContent = 'PIN ' + (ny.pin || '2027') + ' · Show ' + (ny.year || (new Date().getFullYear() + 1)) + ' · ' + sty + (cp.frame && cp.frame !== 'none' ? ' · ' + cp.frame + ' frame' : '') + (cp.captions === false ? '' : ' · captions');
    }
    function sync() {
      $('#ph-n').textContent = d.photos.length ? '(' + d.photos.length + ' / ' + W.photos.config.max + ' added)' : '(3-4 Photos)';
      $('#vo-n').textContent = d.voice ? '(Recorded ' + d.voice.dur + 's)' : '(Optional)';
      var pin = $('#f-pin'); pin.placeholder = d.pinRec && !pinRaw ? 'PIN set (type to change)' : '4-Digit PIN';
      $('#pin-note').hidden = !d.pinRec;
      nySummary();
    }
    /* the ready-made message follows name / relation until the user writes their own */
    function autoMsg() {
      if (d.message && !d.msgAuto) return;
      if (!d.relation) return;
      var m = W.words.suggest(draft.occasionId, d, 0)[0]; d.message = m; d.msgAuto = true;
      var ta = $('#f-message'); if (ta) { ta.value = m; ta.dispatchEvent(new Event('input', { bubbles: true })); d.msgAuto = true; }
    }
    var keys = ['occName', 'recipient', 'sender', 'age', 'date', 'relation', 'message'];
    keys.forEach(function (k) { var el = $('#f-' + k); if (!el) return; var ev = el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input'; el.addEventListener(ev, function () {
      d[k] = k === 'message' ? W.message.clean(el.value) : el.value; if (k === 'message' && !el.dataset.auto) d.msgAuto = false; el.classList.remove('invalid'); var e = $('#e-' + k); if (e) e.textContent = '';
      if (k === 'recipient' || k === 'relation' || k === 'occName') { if (d.msgAuto) { var m = W.words.suggest(draft.occasionId, d, 0)[0]; d.message = m; var ta = $('#f-message'); ta.dataset.auto = '1'; ta.value = m; ta.dispatchEvent(new Event('input', { bubbles: true })); delete ta.dataset.auto; d.msgAuto = true; } else if (k === 'relation') autoMsg(); if (!$('#extras').hidden) drawSug(); }
      saveSoon(); }); });
    W.message.bindCounter($('#f-message'), $('#cnt'), W.message.MAX);
    function drawSug() {
      var list = W.words.suggest(draft.occasionId, d, sugPage), box = $('#sug');
      box.innerHTML = '<div class="sug-h">' + ic('sparkle', 16) + ' ' + esc(W.t('sug.h')) + '</div><div class="sug-list">' + list.map(function (t, i) { return '<button type="button" class="sug-chip" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><button type="button" class="sug-more" id="sug-more">' + ic('refresh', 16) + ' ' + esc(W.t('sug.more')) + '</button>';
      W.$$('.sug-chip', box).forEach(function (b) { b.onclick = function () {
        var ta = $('#f-message'); ta.value = list[+b.dataset.i]; ta.dispatchEvent(new Event('input', { bubbles: true })); ta.classList.remove('invalid'); $('#e-message').textContent = '';
        W.toast(W.t('sug.used'), 'ok'); ta.focus({ preventScroll: true }); ta.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }; });
      $('#sug-more').onclick = function () { sugPage++; drawSug(); };
    }
    $('#f-music').addEventListener('change', function () { d.music = this.value; if (W.audio.state().playing) { if (d.music === 'none') W.audio.stop(); else W.audio.play(d.music); } save(); });
    $('#b-mplay').onclick = function () { if (d.music === 'none') return W.toast('No music selected.'); var on = W.audio.toggle(d.music); this.innerHTML = ic(on ? 'pause' : 'play', 18); previewAudio = true; };
    function ytCheck() {
      var v = $('#f-yt').value.trim(), st = $('#yt-s');
      if (!v) { d.youtube = null; st.textContent = ''; } else { var id = W.youtube.parse(v); if (id) { d.youtube = { id: id }; st.textContent = 'Video found. It will play inside the wish (needs internet).'; } else { d.youtube = null; st.textContent = 'This does not look like a YouTube video link.'; } }
      save();
    }
    $('#f-yt').oninput = ytCheck; if (d.youtube) $('#yt-s').textContent = 'Video found. It will play inside the wish (needs internet).';
    $('#b-photos').onclick = function () { openPhotos(draft, sync); };
    $('#b-voice').onclick = function () { openVoice(draft, sync); };
    $('#x-spark').onchange = function () { W.settings.set({ sparkles: this.checked }); };
    var pin = $('#f-pin');
    pin.addEventListener('input', async function () {
      pin.value = pin.value.replace(/\D/g, '').slice(0, 4); pinRaw = pin.value; $('#e-pin').textContent = '';
      if (pinRaw.length === 4) { d.pinRec = await W.security.make(pinRaw); save(); sync(); }
    });
    $('#pin-eye').onclick = function () { var s = pin.type === 'password'; pin.type = s ? 'text' : 'password'; this.innerHTML = ic(s ? 'eyeoff' : 'eye', 20); };
    var bny = $('#b-ny');
    if (bny) bny.onclick = function () { if (W.editor && W.editor.askNY) W.editor.askNY(draft, function () { W.router.render(); }); };
    sync();

    function validate() {
      var ok = true, first = null;
      function bad(k, m, open) { var e = $('#e-' + k), i = $('#f-' + k); if (e) e.textContent = m; if (i) i.classList.add('invalid'); ok = false; if (!first && i) first = i; if (open) { $('#extras').hidden = false; $('#xt').setAttribute('aria-expanded', 'true'); } }
      if (isCustom && !String(d.occName || '').trim()) bad('occName', 'Please type the festival or occasion name.');
      if (!d.recipient.trim()) bad('recipient', 'Please type their name.');
      if (!String(d.relation || '').trim()) bad('relation', 'Please choose how you know them.');
      if (!d.sender.trim()) bad('sender', 'Please type your name.');
      otherF.forEach(function (f) { var v = String(d[f.key] == null ? '' : d[f.key]).trim(); if (f.type === 'number' && v && (isNaN(+v) || +v < f.min || +v > f.max)) bad(f.key, 'Type a number from ' + f.min + ' to ' + f.max + '.', true); });
      if (pinRaw && !W.security.validPin(pinRaw)) { bad('pin', 'The PIN needs exactly 4 digits.', true); first = first || pin; }
      if (first) { first.scrollIntoView({ block: 'center' }); first.focus(); }
      return ok;
    }
    $('#cf').onsubmit = function (e) {
      e.preventDefault();
      if (!validate()) { W.toast('Please fill the highlighted boxes.', 'bad'); return; }
      d.occName = isCustom ? W.message.clean(d.occName, 40) : undefined; if (!isCustom) delete d.occName;
      d.recipient = W.message.clean(d.recipient, 40);
      var df = o.fields.filter(function (f) { return f.type === 'date'; })[0]; if (df && df.required && !d[df.key]) d[df.key] = new Date().toISOString().slice(0, 10);
      if (!String(d.message || '').trim()) { d.message = W.words.suggest(draft.occasionId, d, 0)[0]; d.msgAuto = true; }
      W.audio.stop(); save(); W.router.go('/preview');
    };
    autoMsg(); save();
    /* New Year theme: ask its settings ONCE when the user starts to create with this theme */
    var nyT = 0;
    if (W.editor && W.editor.nyNeedsAsk && W.editor.nyNeedsAsk(draft)) {
      nyT = setTimeout(function () { var cur = W.router.parse().path; if (cur === '/create' && W.editor.nyNeedsAsk(draft)) W.editor.askNY(draft, function () { if (W.router.parse().path === '/create') W.router.render(); }); }, 350);
    }
    return function () { clearTimeout(saveTimer); clearTimeout(nyT); save(); if (previewAudio) W.audio.stop(); };
  }, { auth: true, nav: 'create' });
})();
