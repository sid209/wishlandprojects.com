/* ===== scenes.js - Scene library. Every scene is driven by config + data (never hard-coded per template).
   scene(ctx) -> { el, lock?:boolean, destroy?():void }
   ctx: { data, occ, theme, tpl, next, prev, unlock, goto, replay, opts, fxBox } */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var S = W.scenes = {};

  function node(cls, html) { var d = document.createElement('div'); d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function safeImg(u) { return typeof u === 'string' && /^data:image\/(jpeg|png|webp|svg\+xml)/.test(u) ? u : ''; }
  function safeAudio(u) { return typeof u === 'string' && /^data:audio\//.test(u) ? u : ''; }
  function img(u, cls) { var i = new Image(); i.alt = ''; i.draggable = false; i.src = safeImg(u); if (cls) i.className = cls; return i; }
  function n(v) { return W.esc(v); }
  function photoOrArt(u, i) { var s = safeImg(u); return s || W.art.placeholderPhoto(i || 0); }

  /* ---------- opening ---------- */
  S.opening = function (c) {
    var d = c.data, music = d.music && d.music !== 'none';
    var el = node('sc sc-open');
    var ov = (d.custom && d.custom.art || {}).opening;
    el.innerHTML = '<div class="open-art float">' + (ov ? W.art.byKey(ov) : c.theme.photoStyle === 'book' && !c.inBook ? W.art.envelope() : W.art.gift()) + '</div>' +
      '<p class="eyebrow">' + n(c.T.eyebrow) + '</p><h1 class="script big gold-glow">' + n(d.recipient || 'You') + '</h1>' +
      (d.sender ? '<p class="from">from <b>' + n(d.sender) + '</b></p>' : '') +
      '<div class="open-actions">' + (music ? '<button class="btn btn-gold" data-m>' + ic('music', 20) + ' Open with music</button>' :
        '<button class="btn btn-gold" data-o>' + ic('gift', 20) + ' ' + n(c.T.openBtn) + '</button>') + '</div>' +
      (music ? '<p class="tiny">Use the speaker button at the top to mute anytime.</p>' : '');
    var m = el.querySelector('[data-m]'); if (m) m.onclick = function () { if (!(c.inBook && W.audio.state().playing)) W.audio.play(d.music); c.next(); };
    var o = el.querySelector('[data-o]'); if (o) o.onclick = function () { c.next(); };
    return { el: el };
  };

  /* ---------- countdown (cinematic curtain) ---------- */
  S.countdown = function (c) {
    var el = node('sc sc-count'), timers = [], d = c.data, age = parseInt(d.age, 10), isBday = c.occ.celebrationArt === 'cake', up = isBday && age > 0 && age <= 120;
    el.innerHTML = '<div class="curtain l"></div><div class="curtain r"></div><div class="count-mid"><p class="eyebrow">' + n(c.T.nowShowing) + '</p><div class="count-num" aria-live="polite">&nbsp;</div><p class="count-sub">&nbsp;</p></div>';
    var num = el.querySelector('.count-num'), sub = el.querySelector('.count-sub'), cols = ['#ff6b9d', '#ffd36e', '#59c3ff', '#a78bfa', '#4ade80', '#ff8a4c'];
    function show(v) { num.textContent = v; num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); }
    function balloon() {
      var b = node('bln', '<i></i>'); b.style.cssText = 'left:' + (6 + Math.random() * 84) + '%;--c:' + cols[Math.floor(Math.random() * cols.length)] + ';animation-duration:' + (3.2 + Math.random() * 2) + 's'; el.appendChild(b);
      timers.push(setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 5600));
    }
    function finish() { el.classList.add('open'); timers.push(setTimeout(function () { c.unlock(); c.next(); }, 1300)); }
    function start() {
      if (up) {
        var v = 0, ms = Math.max(55, Math.min(170, 2600 / age));
        (function step() {
          show(v); if (v % 3 === 0) balloon();
          if (v >= age) { sub.textContent = 'Happy Birthday!'; for (var k = 0; k < 8; k++) timers.push(setTimeout(balloon, k * 90)); timers.push(setTimeout(finish, 1800)); return; }
          v++; timers.push(setTimeout(step, ms));
        })();
      } else {
        var v2 = 3;
        (function step2() { show(v2); balloon(); if (v2 === 0) { finish(); return; } v2--; timers.push(setTimeout(step2, 800)); })();
      }
    }
    timers.push(setTimeout(start, 1300));        // no extra tap: the story starts by itself
    return { el: el, lock: true, destroy: function () { timers.forEach(clearTimeout); } };
  };


  /* canvas fireworks (launched by tapping the New Year button) */
  function fireworksShow(box) {
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d'), parts = [], rockets = [], raf = 0, W_ = 0, H_ = 0, last = 0;
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:6';
    box.appendChild(cv);
    var cols = [['#ff3d7f', '#ffd1e3'], ['#ffb02e', '#fff0a8'], ['#2fb6ff', '#c8ecff'], ['#9b5cff', '#e3d3ff'], ['#19c9a0', '#c9fff0'], ['#ff6a3d', '#ffd9c9']];
    function size() { var r = box.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); W_ = r.width; H_ = r.height; cv.width = W_ * dpr; cv.height = H_ * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function burst(x, y) {
      var c = cols[Math.floor(Math.random() * cols.length)], n = 46 + Math.floor(Math.random() * 20), sp = 2.6 + Math.random() * 1.8;
      for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, v = sp * (0.55 + Math.random() * .6); parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, dec: .011 + Math.random() * .008, col: i % 3 ? c[0] : c[1], r: 1.6 + Math.random() * 1.2 }); }
    }
    function tick(t) {
      var dt = Math.min(2, (t - last) / 16.7 || 1); last = t; ctx.clearRect(0, 0, W_, H_);
      rockets = rockets.filter(function (r) { r.y -= r.v * dt; r.v *= .985; ctx.fillStyle = '#ffd36e'; ctx.shadowColor = '#ffb02e'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(r.x, r.y, 2.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0; if (r.y <= r.ty) { burst(r.x, r.y); return false; } return true; });
      parts = parts.filter(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += .05 * dt; p.vx *= .985; p.vy *= .985; p.life -= p.dec * dt; if (p.life <= 0) return false;
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.col; ctx.shadowColor = p.col; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.5 + p.life * .6), 0, 7); ctx.fill(); return true;
      });
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      raf = (rockets.length || parts.length) ? requestAnimationFrame(tick) : 0;
    }
    return {
      launch: function () {
        size(); var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, k = reduce ? 2 : 6;
        for (var i = 0; i < k; i++) (function (i) { setTimeout(function () { if (!cv.isConnected) return; rockets.push({ x: W_ * (.15 + Math.random() * .7), y: H_ * .95, ty: H_ * (.12 + Math.random() * .35), v: 9 + Math.random() * 3 }); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }, i * 260); })(i);
      },
      stop: function () { cancelAnimationFrame(raf); if (cv.parentNode) cv.parentNode.removeChild(cv); }
    };
  }

  /* ---------- celebration ---------- */
  S.celebration = function (c) {
    var d = c.data, o = c.occ, el = node('sc sc-cele'), isCake = o.celebrationArt === 'cake';
    var art = isCake ? W.art.cake(Math.min(5, Math.max(1, parseInt(d.age, 10) > 0 ? Math.min(5, d.age) : 3))) : W.art.byKey(o.celebrationArt);
    var ovc = (d.custom && d.custom.art || {}).celebration; if (ovc) art = W.art.byKey(ovc);
    el.innerHTML = '<div class="cele-art float">' + art + '</div><h2 class="script big gold-glow">' + n(W.message.fill(c.T.celebrateTitle, d)) + '</h2>' +
      (d.age && o.fields[0] && o.fields[0].required ? '<p class="eyebrow">' + n(o.fields[0].label) + ': <b>' + n(d.age) + '</b></p>' : '') +
      '<button class="btn btn-gold" data-a>' + ic('sparkle', 20) + ' ' + n(c.T.celebrateAction) + '</button><p class="tiny" data-hint>' + n(c.T.celebrateHint) + '</p>';
    var done = false, isDiya = o.celebrationArt === 'diya', isFw = o.celebrationArt === 'fireworks', fw = null;
    if (isDiya) el.classList.add('diya');
    if (isFw) el.classList.add('nyfw');
    el.querySelector('[data-a]').onclick = function (e) {
      if (isFw) { if (!fw) fw = fireworksShow(c.fxBox); fw.launch(); if (!done) { done = true; el.classList.add('done'); el.querySelector('[data-hint]').textContent = c.T.finalHint; } return; }
      if (done) { W.fx.burst(c.fxBox, e.clientX - c.fxBox.getBoundingClientRect().left, e.clientY - c.fxBox.getBoundingClientRect().top, 8); return; }
      done = true; el.classList.add('done'); if (isDiya) el.classList.add('lit'); W.fx.confetti(c.fxBox, 60);
      el.querySelector('[data-hint]').textContent = isCake ? 'Make a wish... ✨' : c.T.finalHint;
    };
    return { el: el, destroy: function () { if (fw) fw.stop(); } };
  };

  /* ---------- reveal (playful yes / dodging no) ---------- */
  S.reveal = function (c) {
    var r = { question: c.T.revealQ, yes: c.T.revealYes, no: c.T.revealNo, lines: c.T.revealLines, after: c.T.revealAfter }, el = node('sc sc-reveal'), count = 0, to;
    el.innerHTML = '<div class="reveal-art">' + ((c.data.custom && c.data.custom.art || {}).reveal ? W.art.byKey(c.data.custom.art.reveal) : W.art.bear()) + '</div><h2 class="reveal-q">' + n(r.question) + '</h2><p class="reveal-line" aria-live="polite">&nbsp;</p>' +
      '<div class="reveal-btns"><button class="btn yes" data-y>' + n(r.yes) + '</button><button class="btn no" data-no>' + n(r.no) + '</button></div>';
    var yes = el.querySelector('[data-y]'), no = el.querySelector('[data-no]'), line = el.querySelector('.reveal-line'), box = el.querySelector('.reveal-btns');
    function dodge() {
      count++;
      line.textContent = r.lines[Math.min(count - 1, r.lines.length - 1)];
      yes.style.transform = 'scale(' + Math.min(2.6, 1 + count * 0.3) + ')';
      yes.style.margin = Math.min(40, count * 10) + 'px';
      no.style.transform = 'scale(' + Math.max(0.35, 1 - count * 0.13) + ') translate(' + ((Math.random() - .5) * 140) + 'px,' + ((Math.random() - .5) * 60) + 'px)';
      if (count > 5) no.style.opacity = '.35';
    }
    no.onclick = function (e) { e.preventDefault(); dodge(); };
    no.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && count > 0) dodge(); });
    yes.onclick = function () {
      line.textContent = r.after; box.hidden = true; W.fx.confetti(c.fxBox, 50);
      el.classList.add('yes'); c.unlock(); to = setTimeout(c.next, 1500);
    };
    return { el: el, lock: true, destroy: function () { clearTimeout(to); } };
  };

  /* ---------- photo views ---------- */
  function photoView(style, photos, opt) {
    opt = opt || {}; var cap = opt.captions === false ? '' : (opt.label || 'Memory'), wrap = node('pv pv-' + style + (opt.frame && opt.frame !== 'none' ? ' pf-' + opt.frame : ''));
    if (style === 'carousel') {
      var tr = node('pv-track'), dots = node('pv-dots'); wrap.appendChild(tr); wrap.appendChild(dots);
      photos.forEach(function (u, i) { var f = node('pv-slide'); f.appendChild(img(photoOrArt(u, i))); tr.appendChild(f); var dt = node('pv-dot'); dots.appendChild(dt); });
      var upd = function () { var i = Math.round(tr.scrollLeft / tr.clientWidth); W.$$('.pv-dot', dots).forEach(function (d, k) { d.classList.toggle('on', k === i); }); };
      tr.addEventListener('scroll', upd); setTimeout(upd, 50);
    } else if (style === 'book') {
      var pages = photos.map(function (u, i) { var p = node('pv-page'); p.style.zIndex = photos.length - i; var f = node('pv-pagein'); f.appendChild(img(photoOrArt(u, i))); f.appendChild(node('pv-cap', cap ? cap + ' ' + (i + 1) + ' of ' + photos.length : '')); p.appendChild(f); wrap.appendChild(p); return p; });
      var flipped = 0; wrap.appendChild(node('pv-hint', 'Tap the page to turn it'));
      wrap.onclick = function () { if (flipped < pages.length) { pages[flipped].classList.add('flip'); flipped++; } else { pages.forEach(function (p) { p.classList.remove('flip'); }); flipped = 0; } };
    } else if (style === 'orbit') {
      var ring = node('pv-ring'), k = photos.length;
      photos.forEach(function (u, i) { var cd = node('pv-card'); cd.style.transform = 'rotateY(' + (i * 360 / k) + 'deg) translateZ(' + Math.max(96, Math.round(78 / Math.tan(Math.PI / Math.max(k, 3))) + 34) + 'px)'; cd.appendChild(img(photoOrArt(u, i))); ring.appendChild(cd); });
      wrap.appendChild(ring); wrap.appendChild(node('pv-hint', 'Touch and hold to pause'));
      wrap.addEventListener('pointerdown', function () { ring.classList.add('paused'); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { wrap.addEventListener(ev, function () { ring.classList.remove('paused'); }); });
    } else {            // polaroid: scattered, draggable, tap for a note
      var rots = [-8, 6, -4, 9], pos = [[4, 4], [46, 10], [8, 46], [48, 50]];
      photos.forEach(function (u, i) {
        var p = node('pv-pol'); p.style.cssText = 'left:' + pos[i % 4][0] + '%;top:' + pos[i % 4][1] + '%;transform:rotate(' + rots[i % 4] + 'deg);z-index:' + (i + 1);
        p.appendChild(node('tape')); p.appendChild(img(photoOrArt(u, i))); p.appendChild(node('pv-cap hand', cap ? cap + ' ' + (i + 1) : ''));
        var sx, sy, ox, oy, drag = false, z = 10;
        p.addEventListener('pointerdown', function (e) { drag = true; sx = e.clientX; sy = e.clientY; ox = p.offsetLeft; oy = p.offsetTop; p.setPointerCapture(e.pointerId); p.style.zIndex = ++z + 20; p.classList.add('lift'); });
        p.addEventListener('pointermove', function (e) { if (!drag) return; p.style.left = (ox + e.clientX - sx) + 'px'; p.style.top = (oy + e.clientY - sy) + 'px'; });
        var end = function () { drag = false; p.classList.remove('lift'); };
        p.addEventListener('pointerup', end); p.addEventListener('pointercancel', end);
        wrap.appendChild(p);
      });
      wrap.appendChild(node('pv-hint', 'Drag the photos around'));
    }
    return wrap;
  }
  S.photos = function (c) {
    var el = node('sc sc-photos'); el.appendChild(node('sc-title', '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2>'));
    var cp = c.data.custom.photo;
    el.appendChild(photoView(cp.style === 'auto' ? c.theme.photoStyle : cp.style, c.data.photos, cp)); return { el: el };
  };


  /* ---------- flipbook: a photo book with page-turn (layouts inspired by the reference "photo book" video) ---------- */
  S.flipbook = function (c) {
    var d = c.data, ph = d.photos, T = c.T, cp = d.custom.photo || {}, pg = [], cur = 0, name = d.recipient || '', scrap = c.themeId === 'scrapbook';   // scrapbook theme: the whole story lives inside this one book
    function P(i) { return photoOrArt(ph.length ? ph[i % ph.length] : null, i); }
    function pic(i, cls) { return '<div class="fb-pic ' + (cls || '') + '"><img alt="" src="' + n(P(i)) + '"></div>'; }
    var sentences = String(d.message || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(Boolean), first = sentences.slice(0, 2).join(' ') || T.defaultMessage, rest = sentences.slice(2, 5);
    var loves = rest.length >= 3 ? rest : [T.hint || T.finalHint, T.bear, T.enjoy].filter(Boolean);
    var DEF10 = ['Your smile', 'Your kindness', 'The way you laugh', 'How you care for everyone', 'Your honesty', 'Your sense of humour', 'Your strength', 'The way you listen', 'Your warm hugs', 'Simply, that you are you'];
    var tens = (rest.length ? rest.map(function (t) { return t.replace(/[.!?]+$/, ''); }) : []).concat(DEF10).slice(0, 10);
    function strip(o) { return '<div class="fb-strip">' + [0, 1, 2, 3].map(function (k) { return pic(o + k, k === 3 ? 'bw' : ''); }).join('') + '<span>' + n(name || 'us') + '</span></div>'; }
    pg.push('<div class="fb-cover"><i class="fb-star">✦</i><small>' + n(T.eyebrow) + '</small><h3 class="script">' + n(T.photosTitle) + '</h3><b>' + n(name) + '</b><span>' + n(d.sender ? 'from ' + d.sender : '') + '</span><div class="fb-heart">' + W.art.heart() + '</div></div>');
    if (scrap) { pg.push('<div class="fb-live" data-live="scratch"></div>'); if (ph.length) pg.push('<div class="fb-live" data-live="scrapboard"></div>'); }   // scratch card + photo table sit at the front of the book
    pg.push('<div class="fb-l1">' + pic(0, 'round') + '<p class="script fb-note">' + n(first) + '</p><i class="fb-tape"></i></div>');
    /* spread: photo-booth strips */
    if (false) pg.push('<div class="fb-booth"><small>PHOTO BOOTH</small><div class="fb-strips">' + strip(1) + strip(5) + '</div><p class="script">' + n(name ? 'Just us, ' + name : 'Just us') + '</p></div>');
    /* spread: heart-shaped photo collage */
    var hc = ''; for (var h = 0; h < 9; h++) hc += '<div class="fb-hc">' + pic(h + 2) + '</div>';
    pg.push('<div class="fb-heartpg"><div class="fb-hmask"><div class="fb-hgrid">' + hc + '</div></div><h3 class="script">' + n(T.boardLabel || 'Forever and always') + '</h3></div>');
    var cells = ''; for (var i = 0; i < 8; i++) cells += '<div class="fb-cell"><em>' + (i + 1) + '</em>' + pic(i + 1) + '</div>';
    if (false) pg.push('<div class="fb-l2"><h4 class="script">' + n(T.photosTitle) + '</h4><div class="fb-grid">' + cells + '</div></div>');
    /* spread: 10 things I love about you */
    pg.push('<div class="fb-ten"><small>' + n(T.eyebrow) + '</small><h3 class="script">10 things I love about you</h3><ol>' + tens.map(function (t) { return '<li>' + n(t) + '</li>'; }).join('') + '</ol><div class="fb-ten-pic">' + pic(4, 'round') + '</div></div>');
    /* spread: scrapbook page with taped photos, notes and stickers */
    if (false) pg.push('<div class="fb-scrap"><h3 class="script">' + n(T.photosTitle) + '</h3><div class="fb-sp s1"><i></i>' + pic(2) + '</div><div class="fb-sp s2"><i></i>' + pic(6) + '</div><div class="fb-sp s3"><i></i>' + pic(3) + '</div><p class="fb-sn script">' + n(name ? 'for ' + name : '') + ' ♥</p><b class="fb-stk k1">★</b><b class="fb-stk k2">♥</b><b class="fb-stk k3">✦</b></div>');
    pg.push('<div class="fb-l3"><div class="fb-card">' + pic(2, 'frame') + '</div><div class="fb-mini">' + pic(3) + pic(4) + '</div><p class="script">' + n(T.boardLabel || '') + '</p></div>');
    pg.push('<div class="fb-l4">' + pic(1, 'bw') + '<p class="script">' + n(name) + '</p></div>');
    pg.push('<div class="fb-end"><div class="fb-heart">' + W.art.heart() + '</div><h3 class="script">' + n(T.signoff || '') + '</h3><b>' + n(d.sender || '') + '</b></div>');
    var el = node('sc sc-flip');
    el.innerHTML = '<div class="fb" aria-label="Photo book"><div class="fb-stack">' + pg.map(function (h, i) { return '<div class="fb-pg" style="z-index:' + (pg.length - i) + '">' + h + '</div>'; }).join('') + '</div>' +
      '<div class="fb-ctl"><button class="fb-b" data-p aria-label="Previous page">' + ic('back', 22) + '</button><span class="fb-n" aria-live="polite"></span><button class="fb-b" data-n aria-label="Next page">' + ic('arrow', 22) + '</button></div><p class="fb-hint">Swipe or tap to turn the page</p></div>';
    var pages = [].slice.call(el.querySelectorAll('.fb-pg')), num = el.querySelector('.fb-n'), lives = [];
    function mountLive(pgEl) {   // interactive pages are built the first time the reader reaches them
      var box = pgEl.querySelector('.fb-live'); if (!box || box.dataset.on) return; box.dataset.on = '1';
      var cc = Object.create(c); cc.unlock = function () { }; cc.next = function () { go(1); }; cc.inBook = true;
      var inst = S[box.dataset.live](cc); inst.el.classList.add('fb-embed'); box.appendChild(inst.el); lives.push(inst);
    }
    function show() { mountLive(pages[cur]); pages.forEach(function (p, i) { p.style.transition = ''; p.style.transform = ''; p.classList.toggle('turned', i < cur); p.classList.toggle('cur', i === cur); }); num.textContent = (cur + 1) + ' / ' + pages.length; el.querySelector('[data-p]').disabled = cur === 0; el.querySelector('[data-n]').disabled = cur === pages.length - 1; }
    function go(dlt) { var t = Math.max(0, Math.min(pages.length - 1, cur + dlt)); if (t !== cur) { cur = t; show(); } }
    el.querySelector('[data-n]').onclick = function () { go(1); }; el.querySelector('[data-p]').onclick = function () { go(-1); };
    /* slide style: the page follows the finger, then slides in/out like turning a book page */
    var x0 = null, y0 = 0, dragging = false, fbEl = el.querySelector('.fb-stack'), W0 = 1;
    function nb(dx) { return dx < 0 ? pages[cur + 1] : pages[cur - 1]; }
    fbEl.onpointerdown = function (e) { if (e.target.closest && e.target.closest('.scr-cv,.scr-card,button')) { x0 = null; return; } x0 = e.clientX; y0 = e.clientY; dragging = false; W0 = fbEl.getBoundingClientRect().width || 1; try { fbEl.setPointerCapture(e.pointerId); } catch (x) { } };
    fbEl.onpointermove = function (e) {
      if (x0 == null) return; var dx = e.clientX - x0; if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) dragging = true; if (!dragging) return;
      var cu = pages[cur], ot = nb(dx); if ((dx < 0 && cur === pages.length - 1) || (dx > 0 && cur === 0)) dx = dx / 4;
      cu.style.transition = 'none'; cu.style.transform = 'translateX(' + dx + 'px)'; if (ot) { ot.style.transition = 'none'; ot.style.transform = 'translateX(' + (dx < 0 ? W0 + dx : -W0 + dx) + 'px)'; }
    };
    fbEl.onpointerup = function (e) {
      if (x0 == null) return; var dx = e.clientX - x0, was = dragging; x0 = null; dragging = false;
      if (was) { var f = Math.abs(dx) > W0 * 0.2 ? (dx < 0 ? 1 : -1) : 0; pages.forEach(function (p) { p.style.transition = ''; p.style.transform = ''; }); if (f) go(f); else show(); }
      else { var r = fbEl.getBoundingClientRect(); go(e.clientX > r.left + r.width * 0.35 ? 1 : -1); }
    };
    fbEl.onpointercancel = function () { x0 = null; dragging = false; show(); };
    show(); return { el: el, destroy: function () { lives.forEach(function (l) { if (l.destroy) l.destroy(); }); } };
  };

  /* ---------- voice message / music moment ---------- */
  function voicePlayer(src, label) {
    var box = node('vp'), a = new Audio(); a.preload = 'metadata'; a.src = safeAudio(src);
    box.innerHTML = '<button class="vp-btn" aria-label="Play voice message">' + ic('play', 30) + '</button><div class="vp-meta"><b>' + n(label) + '</b><div class="vp-bar"><i></i></div><small class="vp-time">0:00</small></div>';
    var btn = box.querySelector('.vp-btn'), bar = box.querySelector('.vp-bar i'), tm = box.querySelector('.vp-time');
    function fmt(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    btn.onclick = function () { if (a.paused) { a.play().catch(function () { W.toast('Could not play the voice message.', 'bad'); }); } else a.pause(); };
    a.onplay = function () { btn.innerHTML = ic('pause', 30); W.audio.duck(true); };
    a.onpause = a.onended = function () { btn.innerHTML = ic('play', 30); W.audio.duck(false); };
    a.ontimeupdate = function () { bar.style.width = (a.duration ? a.currentTime / a.duration * 100 : 0) + '%'; tm.textContent = fmt(a.currentTime) + (a.duration && isFinite(a.duration) ? ' / ' + fmt(a.duration) : ''); };
    return { el: box, stop: function () { a.pause(); W.audio.duck(false); } };
  }
  S.voice = function (c) {
    var d = c.data, el = node('sc sc-voice'), vp = voicePlayer(d.voice && d.voice.dataUrl, 'A voice message from ' + (d.sender || 'someone special'));
    el.innerHTML = '<div class="voice-art">' + ic('mic', 54) + '</div><h2 class="script big gold-glow">' + n(c.T.voiceTitle) + '</h2><p class="muted">' + n(c.T.voiceSub) + '</p>';
    el.appendChild(vp.el);
    if (d.music && d.music !== 'none') {
      var mb = node('music-row', '<button class="btn btn-ghost btn-sm" data-m>' + ic('music', 18) + ' <span>Play music</span></button>');
      var b = mb.querySelector('[data-m]'), lab = b.querySelector('span');
      var sync = function () { var st = W.audio.state(); lab.textContent = st.playing ? 'Pause music' : 'Play music'; };
      b.onclick = function () { W.audio.toggle(d.music); sync(); }; sync(); el.appendChild(mb);
    }
    return { el: el, destroy: vp.stop };
  };

  /* ---------- letter ---------- */
  /* letter styles (picked in the edit page): auto = theme look, heart = rose heart card, floral, classic, night */
  function letterHtml(c, inner) {
    var st = (c.data.custom && c.data.custom.letterStyle) || 'auto', top = '', bot = '';
    if (st === 'heart') { top = '<div class="ls-top">' + W.art.letterHeart() + '</div>'; bot = '<div class="ls-bot"><span>' + W.art.letterCorner() + '</span><span class="fl">' + W.art.letterCorner() + '</span></div>'; }
    else if (st === 'floral') { top = '<div class="ls-bot ls-tr"><span>' + W.art.letterCorner() + '</span></div>'; bot = '<div class="ls-bot"><span>' + W.art.letterCorner() + '</span><span class="fl">' + W.art.letterCorner() + '</span></div>'; }
    return { cls: 'ls-' + st, html: '<div class="paper-in">' + top + inner + bot + '</div>' };
  }
  S.letter = function (c) {
    var d = c.data, el = node('sc sc-letter');
    var body = W.message.render(d.message || c.T.defaultMessage);
    var L = letterHtml(c, '<p class="dear script">Dear ' + n(d.recipient || 'You') + ',</p><div class="letter-body">' + body + '</div>' +
      '<p class="signoff script">' + n(d.signoff || 'With love,') + '</p><p class="sender script gold-ink">' + n(d.sender || '') + '</p>');
    el.innerHTML = '<div class="paper ' + L.cls + '">' + L.html + '</div>';
    W.$$('.letter-body p', el).forEach(function (p, i) { p.style.animationDelay = (0.25 + i * 0.5) + 's'; });
    return { el: el };
  };

  /* ---------- gifts (3 boxes -> memories / song / letter) ---------- */
  /* the song player used by the Song page and by the song gift: vinyl + YouTube video when a link is set, else vinyl + play button */
  function songPanel(c) {
    var d = c.data;
    if (d.youtube) {
      W.audio.pause(true);
      return node('song song-yt', '<b class="script">' + n(c.T.songTitle) + '</b><div class="yt-row"><div class="yt-vinyl"><div class="vinyl">' + W.art.vinyl() + '</div></div><div class="yt-frame"><iframe title="Song" src="' + n(W.youtube.embedUrl(d.youtube.id)) + '" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe></div></div><small class="tiny yt-note">Tap play on the video. Needs internet. <a class="gold-link" href="https://youtu.be/' + n(d.youtube.id) + '" target="_blank" rel="noopener">Open on YouTube &rsaquo;</a></small>');
    }
    var empty = c.opts && c.opts.mode === 'preview' ? '<div class="yt-frame yt-empty"><span>' + ic('play', 34) + '</span><b>Your YouTube video plays here</b><small>Tap the pencil to paste a link</small></div>' : '';
    var sg = node('song' + (empty ? ' song-empty' : ''), empty + '<div class="vinyl-wrap"><div class="vinyl spin-off">' + W.art.vinyl() + '</div></div><b>' + n(c.T.songTitle) + '</b>' + (d.song && d.music === 'custom' ? '<span class="tiny">' + n(d.song.name) + '</span>' : '') + '<button class="btn btn-gold btn-sm" data-p>' + ic('play', 18) + ' <span>Play</span></button>');
    var vb = sg.querySelector('[data-p]'), vl = sg.querySelector('.vinyl');
    var sync = function () { var pl = W.audio.state().playing; vb.querySelector('span').textContent = pl ? 'Pause' : 'Play'; vl.classList.toggle('spin-off', !pl); };
    vb.onclick = function () { var mid = d.music && d.music !== 'none' ? d.music : (d.song ? 'custom' : 'romantic'); W.audio.toggle(mid); sync(); };
    return sg;
  }
  S.song = function (c) {
    var el = node('sc sc-song song-' + (c.themeId || 'x')); el.appendChild(node('gp-title script big gold-glow', c.T.songTitle)); el.appendChild(node('gift-panel song-page', '')); el.querySelector('.song-page').appendChild(songPanel(c));
    return { el: el };
  };

  S.gifts = function (c) {
    var d = c.data, el = node('sc sc-gifts'), opened = {}, items = [];
    if (d.photos.length) items.push('photos');
    if ((d.music && d.music !== 'none') || d.youtube) items.push('song');
    items.push('letter');
    var stoppers = [];
    el.innerHTML = '<h2 class="script big gold-glow">' + n(c.T.giftsTitle) + '</h2><p class="muted gift-count" aria-live="polite"></p><div class="gift-row"></div><div class="gift-panel" hidden></div>';
    var row = el.querySelector('.gift-row'), panel = el.querySelector('.gift-panel'), cnt = el.querySelector('.gift-count');
    function count() { var k = Object.keys(opened).length; cnt.textContent = k >= items.length ? 'All gifts opened ♥' : 'Open every gift to continue (' + k + '/' + items.length + ')'; if (k >= items.length) c.unlock(); }
    items.forEach(function (it, i) {
      var b = node('gift-box', '<div class="gift-svg">' + W.art.gift(['#d81f45', '#8a3de0', '#1f9a6a'][i % 3]) + '</div><span>GIFT ' + (i + 1) + '</span>'); b.setAttribute('role', 'button'); b.tabIndex = 0;
      var open = function () {
        opened[it] = 1; b.classList.add('opened'); count(); stoppers.forEach(function (f) { f(); }); stoppers = [];
        panel.hidden = false; panel.innerHTML = ''; W.fx.confetti(c.fxBox, 25);
        if (it === 'photos') { panel.appendChild(node('gp-title script', c.T.photosTitle)); panel.appendChild(photoView('carousel', d.photos, c.data.custom.photo)); }
        else if (it === 'song') { panel.appendChild(songPanel(c, stoppers)); }
        else { var LL = letterHtml(c, '<p class="dear script">Dear ' + n(d.recipient) + ',</p><div class="letter-body">' + W.message.render(d.message || c.T.defaultMessage) + '</div><p class="signoff script">' + n(d.signoff || '') + ' ' + n(d.sender || '') + '</p>'); panel.appendChild(node('gp-letter paper ' + LL.cls, LL.html)); }
      };
      b.onclick = open; b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
      row.appendChild(b);
    });
    count();
    return { el: el, lock: true };
  };

  /* ---------- board: the interactive "stage" (voice / photos / music / gift / message / share) ---------- */
  /* ---------- polaroid board: photos fall onto the board; drag them around, tap one to zoom ---------- */
  S.polaroids = function (c) {
    var el = node('sc sc-pol'), cp = c.data.custom.photo, ph = c.data.photos, z = 10, timers = [];
    el.appendChild(node('sc-title', '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny">Drag the photos around. Tap one to see it big.</p>'));
    var board = node('pol-board'); el.appendChild(board);
    var spots = [[4, 4, -7], [48, 2, 6], [6, 30, 5], [46, 28, -5], [3, 56, -4], [49, 54, 7], [25, 14, 3], [26, 42, -3]];
    ph.forEach(function (u, i) {
      var sp = spots[i % spots.length], box = node('pol'), card = node('pol-card');
      box.style.cssText = 'left:' + sp[0] + '%;top:' + sp[1] + '%;animation-delay:' + (i * 0.28) + 's';
      card.style.transform = 'rotate(' + sp[2] + 'deg)';
      card.appendChild(img(u)); if (cp.captions !== false) card.appendChild(node('pol-cap', n(cp.label || 'Memory') + ' ' + (i + 1)));
      box.appendChild(card); board.appendChild(box);
      var sx = 0, sy = 0, ox = 0, oy = 0, moved = false, drag = false;
      card.addEventListener('pointerdown', function (e) { drag = true; moved = false; sx = e.clientX; sy = e.clientY; box.style.zIndex = ++z; try { card.setPointerCapture(e.pointerId); } catch (x) { } });
      card.addEventListener('pointermove', function (e) {
        if (!drag) return; var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (!moved) return;
        card.style.transform = 'translate(' + (ox + dx) + 'px,' + (oy + dy) + 'px) rotate(' + sp[2] + 'deg) scale(1.06)'; card.dataset.dx = ox + dx; card.dataset.dy = oy + dy;
      });
      function up(e) {
        if (!drag) return; drag = false;
        if (moved) { ox = +card.dataset.dx || 0; oy = +card.dataset.dy || 0; card.style.transform = 'translate(' + ox + 'px,' + oy + 'px) rotate(' + sp[2] + 'deg)'; return; }
        var big = node('pol-zoom', '<div class="pz-card"></div><p class="tiny">Tap to close</p>'); big.querySelector('.pz-card').appendChild(img(u));
        big.onclick = function () { if (big.parentNode) big.parentNode.removeChild(big); }; el.appendChild(big);
      }
      card.addEventListener('pointerup', up); card.addEventListener('pointercancel', function () { drag = false; });
    });
    var more = node('pol-next'); more.innerHTML = '<button class="btn btn-gold" data-nx>' + ic('arrow', 18) + ' Continue</button>'; el.appendChild(more);
    more.querySelector('[data-nx]').onclick = function () { c.next(); };
    return { el: el, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- chat: the message arrives like a phone conversation, bubble by bubble ---------- */
  S.chat = function (c) {
    var el = node('sc sc-chat'), d = c.data, timers = [], who = (d.sender || 'Me').trim();
    var parts = String(d.message || 'Wishing you a day full of smiles.').replace(/\s+/g, ' ').trim().replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(Boolean), msgs = [], cur = '';
    parts.forEach(function (p) { if ((cur + ' ' + p).trim().length > 70 && cur) { msgs.push(cur); cur = p; } else cur = (cur + ' ' + p).trim(); });
    if (cur) msgs.push(cur); msgs = msgs.slice(0, 5); msgs.push((d.signoff && d.signoff.trim() ? d.signoff.trim().replace(/,$/, '') : 'With love') + ' ♥');
    el.innerHTML = '<div class="phone"><div class="ph-head"><i class="ph-av">' + n(who.charAt(0).toUpperCase()) + '</i><div><b>' + n(who) + '</b><small>online</small></div></div><div class="ph-body" aria-live="polite"></div><div class="ph-foot"><span>Message</span></div></div><p class="tiny chat-hint">&nbsp;</p>';
    var body = el.querySelector('.ph-body'), hint = el.querySelector('.chat-hint'), i = 0;
    function typing() { var t = node('bub typing', '<i></i><i></i><i></i>'); body.appendChild(t); body.scrollTop = body.scrollHeight; return t; }
    function next() {
      if (i >= msgs.length) { hint.textContent = 'Tap the arrow to continue'; c.unlock(); return; }
      var t = typing();
      timers.push(setTimeout(function () {
        if (t.parentNode) t.parentNode.removeChild(t);
        var b = node('bub in', n(msgs[i])); body.appendChild(b); body.scrollTop = body.scrollHeight; i++;
        timers.push(setTimeout(next, 650));
      }, 900 + Math.min(900, msgs[i].length * 12)));
    }
    timers.push(setTimeout(next, 500));
    return { el: el, lock: true, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- scrapbook table: photos get taped on one by one, notes and stickers appear ---------- */
  S.scrapboard = function (c) {
    var el = node('sc sc-scrap'), d = c.data, cp = d.custom.photo || {}, ph = d.photos.slice(0, 6), z = 10, timers = [];
    el.appendChild(node('sc-title', '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny">Our memories are being stuck in. Drag them around.</p>'));
    var board = node('scrap-board'); el.appendChild(board);
    var spots = [[4, 2, -6], [54, 0, 5], [8, 33, 4], [52, 31, -4], [3, 62, -3], [55, 60, 6]];
    var tapes = ['#f7c6d9', '#bfe3f2', '#fbe7a1', '#cdeac0', '#e4cdf2', '#ffd3b0'];
    var notes = [n(d.recipient || ''), n(c.T.boardLabel || c.T.eyebrow || ''), n(d.sender ? 'from ' + d.sender : '')].filter(Boolean);
    var stick = [['heart', 40, 44, 10], ['star', 41, 8, -12], ['heart', 2, 49, -8]];
    function paste(i) {
      if (i >= ph.length) { stuckAll(); return; }
      var sp = spots[i], box = node('scr'), card = node('scr-card'); box.style.cssText = 'left:' + sp[0] + '%;top:' + sp[1] + '%';
      card.style.transform = 'rotate(' + sp[2] + 'deg)';
      var tp = node('scr-tape'); tp.style.background = tapes[i % tapes.length]; card.appendChild(tp);
      card.appendChild(img(ph[i]));
      if (cp.captions !== false) card.appendChild(node('scr-cap', n(cp.label || 'Memory') + ' ' + (i + 1)));
      box.appendChild(card); board.appendChild(box); box.classList.add('stick');
      var sx = 0, sy = 0, ox = 0, oy = 0, moved = false, drag = false;
      card.addEventListener('pointerdown', function (e) { drag = true; moved = false; sx = e.clientX; sy = e.clientY; box.style.zIndex = ++z; try { card.setPointerCapture(e.pointerId); } catch (x) { } });
      card.addEventListener('pointermove', function (e) {
        if (!drag) return; var dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (!moved) return;
        card.style.transform = 'translate(' + (ox + dx) + 'px,' + (oy + dy) + 'px) rotate(' + sp[2] + 'deg) scale(1.05)'; card.dataset.dx = ox + dx; card.dataset.dy = oy + dy;
      });
      card.addEventListener('pointerup', function () { if (!drag) return; drag = false; if (moved) { ox = +card.dataset.dx || 0; oy = +card.dataset.dy || 0; card.style.transform = 'translate(' + ox + 'px,' + oy + 'px) rotate(' + sp[2] + 'deg)'; } });
      card.addEventListener('pointercancel', function () { drag = false; });
      timers.push(setTimeout(function () { paste(i + 1); }, 750));
    }
    function stuckAll() {
      stick.forEach(function (s, k) { var st = node('scr-st ' + s[0], s[0] === 'heart' ? W.art.heart() : '★'); st.style.cssText = 'left:' + s[1] + '%;top:' + s[2] + '%;transform:rotate(' + s[3] + 'deg);animation-delay:' + (k * 0.2) + 's'; board.appendChild(st); });
      notes.slice(0, 2).forEach(function (t, k) { var nt = node('scr-note script', t); nt.style.cssText = 'left:' + (k ? 56 : 8) + '%;bottom:' + (k ? 4 : 8) + '%;transform:rotate(' + (k ? 4 : -5) + 'deg);animation-delay:' + (0.3 + k * 0.25) + 's'; board.appendChild(nt); });
      var more = node('pol-next'); more.innerHTML = '<button class="btn btn-gold" data-nx>' + ic('arrow', 18) + ' Continue</button>'; el.appendChild(more);
      more.querySelector('[data-nx]').onclick = function () { c.next(); };
    }
    timers.push(setTimeout(function () { paste(0); }, 400));
    return { el: el, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- scratch card: rub the paper to uncover the message ---------- */
  S.scratch = function (c) {
    var el = node('sc sc-scratch'), d = c.data, done = false, T = c.T;
    var msg = String(d.message || T.defaultMessage || 'Wishing you the happiest day.').replace(/\s+/g, ' ').trim(); if (msg.length > 220) msg = msg.slice(0, 217).replace(/\s+\S*$/, '') + '...';
    el.innerHTML = '<h2 class="script big gold-glow">' + n(T.hint ? 'A secret for ' + (d.recipient || 'you') : 'A secret note') + '</h2><p class="tiny">Scratch the paper with your finger</p>' +
      '<div class="scr-card2"><div class="scr-under"><p class="script">' + n(msg) + '</p><b>' + n(d.sender ? '— ' + d.sender : '') + '</b></div><canvas class="scr-cv"></canvas></div><div class="pol-next"></div>';
    var cv = el.querySelector('.scr-cv'), box = el.querySelector('.scr-card2'), ctx, w = 0, h = 0, drawing = false, rev = 0, tick = 0;
    function setup() {
      var r = box.getBoundingClientRect(); w = Math.max(10, Math.round(r.width)); h = Math.max(10, Math.round(r.height)); cv.width = w; cv.height = h; ctx = cv.getContext('2d', { willReadFrequently: true });
      var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#ecc9d4'); g.addColorStop(.5, '#fbe9ef'); g.addColorStop(1, '#e3b9c8'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(170,80,110,.3)'; for (var i = 0; i < 160; i++) ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      ctx.font = '700 22px cursive'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(150,60,95,.65)'; ctx.fillText('scratch here', w / 2, h / 2);
    }
    function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function scratch(e) {
      if (!drawing || done) return; var p = pt(e); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(p[0], p[1], 24, 0, 7); ctx.fill();
      if (++tick % 6 === 0) check();
    }
    function check() {
      var data = ctx.getImageData(0, 0, w, h).data, clear = 0, tot = 0; for (var i = 3; i < data.length; i += 64) { tot++; if (data[i] < 60) clear++; }
      rev = clear / tot; if (rev > 0.5) finish();
    }
    function finish() { if (done) return; done = true; cv.style.transition = 'opacity .6s'; cv.style.opacity = 0; cv.style.pointerEvents = 'none'; c.unlock(); el.querySelector('.tiny').textContent = 'Tap the arrow to continue'; }
    cv.addEventListener('pointerdown', function (e) { if (!ctx) return; drawing = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { } scratch(e); });
    cv.addEventListener('pointermove', scratch); cv.addEventListener('pointerup', function () { drawing = false; check(); }); cv.addEventListener('pointercancel', function () { drawing = false; });
    var tries = 0; (function wait() { var r = box.getBoundingClientRect(); if (r.width > 60 || tries++ > 30) setup(); else t1 = setTimeout(wait, 80); })(); var t1, t2 = setTimeout(function () { var b = document.createElement('button'); b.className = 'btn btn-ghost scr-skip'; b.textContent = 'Reveal'; b.onclick = function () { ctx && ctx.clearRect(0, 0, w, h); finish(); }; el.querySelector('.pol-next').appendChild(b); }, 6000);
    return { el: el, lock: true, destroy: function () { clearTimeout(t1); clearTimeout(t2); } };
  };

  /* ---------- balloon pop: pop every balloon, each one reveals a line of the wish ---------- */
  S.balloons = function (c) {
    var el = node('sc sc-bln2'), d = c.data, T = c.T, popped = 0, timers = [];
    var lines = String(d.message || '').replace(/\s+/g, ' ').trim().replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(Boolean).slice(0, 5);
    [T.giftMsg ? W.message.fill(T.giftMsg, d) : '', T.hint, T.bear, T.enjoy].forEach(function (x) { if (lines.length < 5 && x) lines.push(x); });
    var cols = ['#ff6f91', '#ffb347', '#6cc5f0', '#9be37a', '#c58bf0'], total = Math.min(5, lines.length), name = d.recipient || '';
    el.innerHTML = '<h2 class="script big gold-glow">Pop the balloons' + (name ? ', ' + n(name) : '') + '!</h2><p class="tiny b2-count" aria-live="polite"></p><div class="b2-sky"></div><div class="b2-note script">&nbsp;</div>';
    var sky = el.querySelector('.b2-sky'), note = el.querySelector('.b2-note'), cnt = el.querySelector('.b2-count');
    function upd() { cnt.textContent = popped >= total ? 'All popped! Tap the arrow to continue' : popped + ' / ' + total + ' popped'; }
    for (var i = 0; i < total; i++) (function (i) {
      var b = node('b2'); b.style.cssText = 'left:' + (6 + i * 18) + '%;--c:' + cols[i % cols.length] + ';animation-delay:' + (i * 0.35) + 's;--dy:' + (i % 2 ? 22 : 0) + 'px';
      b.innerHTML = '<i></i><u></u>'; b.setAttribute('role', 'button'); b.tabIndex = 0; b.setAttribute('aria-label', 'Balloon ' + (i + 1));
      function pop() {
        if (b.classList.contains('gone')) return; b.classList.add('gone'); popped++;
        for (var k = 0; k < 8; k++) { var sp = node('b2-sp'); sp.style.cssText = '--a:' + (k * 45) + 'deg;background:' + cols[i % cols.length]; b.appendChild(sp); }
        note.textContent = lines[i]; note.classList.remove('in'); void note.offsetWidth; note.classList.add('in');
        try { W.fx.confetti(c.fxBox, 14); } catch (e) { }
        upd(); if (popped >= total) c.unlock();
      }
      b.onclick = pop; b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pop(); } };
      sky.appendChild(b);
    })(i);
    upd();
    return { el: el, lock: true, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- balloon pop: every balloon hides one line of the wish; pop them all to continue ---------- */
  S.balloons = function (c) {
    var el = node('sc sc-bpop'), d = c.data, T = c.T, popped = 0, timers = [];
    var parts = String(d.message || T.defaultMessage || '').replace(/\s+/g, ' ').trim().replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(Boolean);
    var lines = parts.slice(0, 4); [T.hint, T.enjoy, T.bear].forEach(function (x) { if (x && lines.length < 4) lines.push(x); });
    while (lines.length < 4) lines.push('You are loved ♥');
    lines = lines.map(function (t) { return t.length > 90 ? t.slice(0, 87).replace(/\s+\S*$/, '') + '...' : t; });
    var cols = ['#ff5d8f', '#ffb13b', '#4cc3ff', '#9b7bff'];
    el.innerHTML = '<h2 class="script big gold-glow">Pop the balloons</h2><p class="tiny bp-count" aria-live="polite">Each balloon hides a wish (0/' + lines.length + ')</p><div class="bp-sky"></div><div class="bp-notes"></div>';
    var sky = el.querySelector('.bp-sky'), notes = el.querySelector('.bp-notes'), cnt = el.querySelector('.bp-count');
    lines.forEach(function (t, i) {
      var b = node('bp-b'); b.setAttribute('role', 'button'); b.tabIndex = 0; b.setAttribute('aria-label', 'Balloon ' + (i + 1));
      b.style.cssText = 'left:' + (6 + i * 23) + '%;--bc:' + cols[i % 4] + ';animation-delay:' + (i * 0.35) + 's';
      b.innerHTML = '<i></i><u></u>';
      var pop = function () {
        if (b.classList.contains('gone')) return; b.classList.add('gone'); popped++;
        var r = b.getBoundingClientRect(), fr = c.fxBox.getBoundingClientRect(); W.fx.burst(c.fxBox, r.left + r.width / 2 - fr.left, r.top + r.height / 3 - fr.top, 14);
        var nt = node('bp-note script', n(t)); nt.style.transform = 'rotate(' + (i % 2 ? 1.5 : -1.5) + 'deg)'; notes.appendChild(nt);
        cnt.textContent = popped >= lines.length ? 'All wishes found ♥ Tap the arrow' : 'Each balloon hides a wish (' + popped + '/' + lines.length + ')';
        if (popped >= lines.length) { W.fx.confetti(c.fxBox, 50); c.unlock(); }
      };
      b.onclick = pop; b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pop(); } };
      sky.appendChild(b);
    });
    return { el: el, lock: true, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- love meter: tap the heart, it fills with love; at 100% it bursts ---------- */
  S.lovemeter = function (c) {
    var el = node('sc sc-lm'), d = c.data, T = c.T, pct = 0, done = false, to;
    var notes = [T.eyebrow, 'Keep tapping...', T.bear, 'Almost there...', T.enjoy].filter(Boolean);
    el.innerHTML = '<h2 class="script big gold-glow">' + n(d.recipient ? 'For ' + d.recipient : 'For you') + '</h2><p class="tiny lm-hint" aria-live="polite">Tap the heart to fill it with love</p>' +
      '<button class="lm-heart" aria-label="Tap the heart"><span class="lm-art">' + W.art.heart() + '</span><b class="lm-pct">0%</b></button><div class="lm-bar"><i></i></div><p class="script lm-msg">&nbsp;</p>';
    var heart = el.querySelector('.lm-heart'), pc = el.querySelector('.lm-pct'), bar = el.querySelector('.lm-bar i'), msg = el.querySelector('.lm-msg'), hint = el.querySelector('.lm-hint');
    heart.onclick = function (e) {
      if (done) return; pct = Math.min(100, pct + 9 + Math.floor(Math.random() * 6));
      pc.textContent = pct + '%'; bar.style.width = pct + '%'; heart.style.setProperty('--s', 1 + pct / 220);
      heart.classList.remove('beat'); void heart.offsetWidth; heart.classList.add('beat');
      var r = heart.getBoundingClientRect(), fr = c.fxBox.getBoundingClientRect(); W.fx.burst(c.fxBox, r.left + r.width / 2 - fr.left, r.top + r.height / 3 - fr.top, 6);
      msg.textContent = notes[Math.min(notes.length - 1, Math.floor(pct / 100 * notes.length))];
      if (pct >= 100) {
        done = true; hint.textContent = 'Full of love ♥'; msg.textContent = String(T.giftMsg || 'I love you').replace(/\{name\}/g, d.recipient || 'you');
        el.classList.add('full'); W.fx.confetti(c.fxBox, 70); c.unlock(); to = setTimeout(c.next, 2600);
      }
    };
    return { el: el, lock: true, destroy: function () { clearTimeout(to); } };
  };

  /* ---------- sealed letter: break the wax seal and the letter slides out ---------- */
  S.seal = function (c) {
    var el = node('sc sc-seal'), d = c.data, opened = false;
    var body = W.message.render(d.message || c.T.defaultMessage);
    var L = letterHtml(c, '<p class="dear script">Dear ' + n(d.recipient || 'You') + ',</p><div class="letter-body">' + body + '</div><p class="signoff script">' + n(d.signoff || 'With love,') + '</p><p class="sender script gold-ink">' + n(d.sender || '') + '</p>');
    el.innerHTML = '<p class="tiny seal-hint">Tap the seal to open the letter</p><div class="env"><div class="env-letter"><div class="paper ' + L.cls + '">' + L.html + '</div></div><div class="env-back"></div><div class="env-flap"></div><button class="env-seal" aria-label="Break the seal">' + W.art.heart() + '</button></div>';
    var env = el.querySelector('.env'), hint = el.querySelector('.seal-hint');
    el.querySelector('.env-seal').onclick = function () {
      if (opened) return; opened = true; env.classList.add('open'); hint.textContent = 'Scroll the letter if it is long'; W.fx.confetti(c.fxBox, 30); c.unlock();
    };
    return { el: el, lock: true };
  };

  /* ---------- vault: turn the three golden dials to the heart and the vault door opens ---------- */
  S.vault = function (c) {
    var el = node('sc sc-vault'), d = c.data, done = false, to;
    var SYM = ['★', '◆', '♛', '✦', '♥'], pos = [0, 2, 1];
    var msg = String(d.finalMessage || c.T.giftMsg || 'You are treasured.').replace(/\{name\}/g, d.recipient || 'you');
    el.innerHTML = '<h2 class="script big gold-glow">The golden vault</h2><p class="tiny vt-hint" aria-live="polite">Turn every dial to the heart to open it</p>' +
      '<div class="vt-door"><div class="vt-inner"><p class="script">' + n(msg) + '</p></div><div class="vt-front"><div class="vt-dials"></div><div class="vt-bolt"></div></div></div>';
    var box = el.querySelector('.vt-dials'), door = el.querySelector('.vt-door'), hint = el.querySelector('.vt-hint');
    var btns = pos.map(function (p, i) {
      var b = document.createElement('button'); b.className = 'vt-dial'; b.setAttribute('aria-label', 'Dial ' + (i + 1)); b.textContent = SYM[p];
      b.onclick = function () {
        if (done) return; pos[i] = (pos[i] + 1) % SYM.length; b.textContent = SYM[pos[i]]; b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick');
        b.classList.toggle('ok', pos[i] === 4);
        if (pos.every(function (x) { return x === 4; })) {
          done = true; hint.textContent = 'Unlocked ♥'; door.classList.add('open'); W.fx.confetti(c.fxBox, 60); c.unlock(); to = setTimeout(c.next, 3200);
        }
      };
      box.appendChild(b); return b;
    });
    return { el: el, lock: true, destroy: function () { clearTimeout(to); } };
  };

  /* ---------- match game: flip the soft cards and find the 3 pairs ---------- */
  S.match = function (c) {
    var el = node('sc sc-match'), d = c.data, T = c.T, moves = 0, found = 0, first = null, busy = false, to, t2;
    var faces = ['🌸', '⭐', '💖'], deck = faces.concat(faces).map(function (f, i) { return { f: f, k: i, r: Math.random() }; }).sort(function (a, b) { return a.r - b.r; });
    el.innerHTML = '<h2 class="script big gold-glow">Find the pairs</h2><p class="tiny mt-hint" aria-live="polite">Flip two cards at a time (moves: 0)</p><div class="mt-grid"></div><p class="script mt-msg">&nbsp;</p>';
    var grid = el.querySelector('.mt-grid'), hint = el.querySelector('.mt-hint'), msg = el.querySelector('.mt-msg');
    deck.forEach(function (cd) {
      var b = document.createElement('button'); b.className = 'mt-card'; b.setAttribute('aria-label', 'Card');
      b.innerHTML = '<span class="mt-in"><i class="mt-back">♥</i><i class="mt-face">' + cd.f + '</i></span>';
      b.onclick = function () {
        if (busy || b.classList.contains('on') || b.classList.contains('ok')) return;
        b.classList.add('on');
        if (!first) { first = { b: b, f: cd.f }; return; }
        moves++; hint.textContent = 'Flip two cards at a time (moves: ' + moves + ')';
        if (first.f === cd.f) {
          first.b.classList.add('ok'); b.classList.add('ok'); first = null; found++;
          var r = b.getBoundingClientRect(), fr = c.fxBox.getBoundingClientRect(); W.fx.burst(c.fxBox, r.left + r.width / 2 - fr.left, r.top + r.height / 2 - fr.top, 8);
          if (found === 3) {
            msg.textContent = String(T.giftMsg || 'You are special').replace(/\{name\}/g, d.recipient || 'you'); hint.textContent = 'All pairs found in ' + moves + ' moves ♥';
            W.fx.confetti(c.fxBox, 60); c.unlock(); to = setTimeout(c.next, 3000);
          }
        } else {
          busy = true; var a = first.b; first = null;
          t2 = setTimeout(function () { a.classList.remove('on'); b.classList.remove('on'); busy = false; }, 750);
        }
      };
      grid.appendChild(b);
    });
    return { el: el, lock: true, destroy: function () { clearTimeout(to); clearTimeout(t2); } };
  };

  /* ---------- photo puzzle (romantic): swap the tiles to put each photo back together ---------- */
  S.photopuzzle = function (c) {
    var el = node('sc sc-pz'), d = c.data, ph = d.photos.slice(0, 4), idx = 0, solved = 0, timers = [];
    el.innerHTML = '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny pz-hint" aria-live="polite"></p><div class="pz-board"></div><div class="pz-dots"></div><div class="pol-next"></div>';
    var board = el.querySelector('.pz-board'), hint = el.querySelector('.pz-hint'), dots = el.querySelector('.pz-dots'), nxt = el.querySelector('.pol-next');
    function render() {
      board.innerHTML = ''; board.classList.remove('done'); nxt.innerHTML = '';
      dots.innerHTML = ph.map(function (_, i) { return '<i class="' + (i < solved ? 'ok' : i === idx ? 'cur' : '') + '"></i>'; }).join('');
      hint.textContent = 'Photo ' + (idx + 1) + ' of ' + ph.length + ': tap two pieces to swap them';
      var order = [0, 1, 2, 3]; do { order.sort(function () { return Math.random() - .5; }); } while (order.every(function (v, i) { return v === i; }));
      var sel = -1, tiles = [];
      function paint() { tiles.forEach(function (t, pos) { var v = order[pos]; t.style.backgroundPosition = (v % 2 ? '100%' : '0') + ' ' + (v > 1 ? '100%' : '0'); t.classList.toggle('sel', pos === sel); }); }
      for (var p = 0; p < 4; p++) (function (pos) {
        var t = document.createElement('button'); t.className = 'pz-tile'; t.setAttribute('aria-label', 'Piece'); t.style.backgroundImage = 'url("' + ph[idx] + '")';
        t.onclick = function () {
          if (board.classList.contains('done')) return;
          if (sel < 0) { sel = pos; paint(); return; }
          if (sel !== pos) { var x = order[sel]; order[sel] = order[pos]; order[pos] = x; }
          sel = -1; paint();
          if (order.every(function (v, i) { return v === i; })) win();
        };
        board.appendChild(t); tiles.push(t);
      })(p);
      paint();
      timers.push(setTimeout(function () { if (board.classList.contains('done')) return; var b = document.createElement('button'); b.className = 'btn btn-ghost'; b.textContent = 'Solve it for me'; b.onclick = function () { order = [0, 1, 2, 3]; paint(); win(); }; nxt.appendChild(b); }, 9000));
    }
    function win() {
      board.classList.add('done'); solved = idx + 1; nxt.innerHTML = ''; W.fx.confetti(c.fxBox, 40);
      if (idx + 1 < ph.length) { hint.textContent = 'Lovely ♥ Next photo...'; timers.push(setTimeout(function () { idx++; render(); }, 1400)); }
      else { hint.textContent = 'All memories put back together ♥'; dots.innerHTML = ph.map(function () { return '<i class="ok"></i>'; }).join(''); c.unlock(); }
    }
    render();
    return { el: el, lock: true, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- photo stack (pastel): swipe the top photo away to see the next one ---------- */
  S.photostack = function (c) {
    var el = node('sc sc-ps'), d = c.data, cp = d.custom.photo || {}, ph = d.photos.slice(0, 8), left = ph.length;
    el.innerHTML = '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny ps-hint" aria-live="polite">Swipe the photos away (' + left + ' left)</p><div class="ps-stack"></div><div class="pol-next"></div>';
    var stack = el.querySelector('.ps-stack'), hint = el.querySelector('.ps-hint');
    function fin() { hint.textContent = 'That was all of them ♥'; c.unlock(); }
    ph.slice().reverse().forEach(function (src, k) {
      var i = ph.length - 1 - k, card = node('ps-card'); card.style.setProperty('--r', ((i % 3) - 1) * 4 + 'deg'); card.style.zIndex = 10 + (ph.length - i);
      card.appendChild(img(src)); if (cp.captions !== false) card.appendChild(node('ps-cap script', n(cp.label || 'Memory') + ' ' + (i + 1)));
      var sx = 0, dx = 0, dragging = false;
      function away(dir) { card.style.transition = 'transform .45s,opacity .45s'; card.style.transform = 'translate(' + dir * 140 + '%,-10%) rotate(' + dir * 25 + 'deg)'; card.style.opacity = 0; card.style.pointerEvents = 'none'; left--; hint.textContent = left > 0 ? 'Swipe the photos away (' + left + ' left)' : ''; if (left <= 0) fin(); }
      card.addEventListener('pointerdown', function (e) { dragging = true; sx = e.clientX; dx = 0; card.style.transition = 'none'; try { card.setPointerCapture(e.pointerId); } catch (x) { } });
      card.addEventListener('pointermove', function (e) { if (!dragging) return; dx = e.clientX - sx; card.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 12 + 'deg)'; });
      card.addEventListener('pointerup', function () { if (!dragging) return; dragging = false; if (Math.abs(dx) > 70) away(dx > 0 ? 1 : -1); else if (Math.abs(dx) < 6) away(1); else { card.style.transition = 'transform .25s'; card.style.transform = ''; } });
      card.addEventListener('pointercancel', function () { dragging = false; card.style.transform = ''; });
      stack.appendChild(card);
    });
    return { el: el, lock: true };
  };

  /* ---------- garden (floral): water each seed, a flower grows and reveals a line of the wish ---------- */
  S.garden = function (c) {
    var el = node('sc sc-gd'), d = c.data, T = c.T, grown = 0;
    var parts = String(d.message || T.defaultMessage || '').replace(/\s+/g, ' ').trim().replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(Boolean), lines = parts.slice(0, 4);
    [T.hint, T.enjoy, T.bear].forEach(function (x) { if (x && lines.length < 4) lines.push(x); }); while (lines.length < 4) lines.push('You bloom in my heart ♥');
    lines = lines.map(function (t) { return t.length > 90 ? t.slice(0, 87).replace(/\s+\S*$/, '') + '...' : t; });
    var fl = ['🌷', '🌹', '🌻', '🌸'];
    el.innerHTML = '<h2 class="script big gold-glow">Grow the garden</h2><p class="tiny gd-hint" aria-live="polite">Tap each seed to water it (0/4)</p><div class="gd-beds"></div><div class="gd-notes"></div>';
    var beds = el.querySelector('.gd-beds'), notes = el.querySelector('.gd-notes'), hint = el.querySelector('.gd-hint');
    lines.forEach(function (t, i) {
      var b = document.createElement('button'); b.className = 'gd-bed'; b.setAttribute('aria-label', 'Seed ' + (i + 1));
      b.innerHTML = '<span class="gd-fl">' + fl[i] + '</span><span class="gd-stem"></span><span class="gd-soil">🌱</span><span class="gd-drop">💧</span>';
      b.onclick = function () {
        if (b.classList.contains('grown')) return; b.classList.add('watering');
        setTimeout(function () {
          b.classList.remove('watering'); b.classList.add('grown'); grown++;
          var r = b.getBoundingClientRect(), fr = c.fxBox.getBoundingClientRect(); W.fx.burst(c.fxBox, r.left + r.width / 2 - fr.left, r.top + 20 - fr.top, 10);
          var nt = node('gd-note script', n(t)); notes.appendChild(nt);
          hint.textContent = grown >= lines.length ? 'The garden is in bloom ♥ Tap the arrow' : 'Tap each seed to water it (' + grown + '/4)';
          if (grown >= lines.length) { W.fx.confetti(c.fxBox, 50); c.unlock(); }
        }, 650);
      };
      beds.appendChild(b);
    });
    return { el: el, lock: true };
  };

  /* ---------- royal decree: pull the golden rod down to unroll the scroll ---------- */
  S.scroll = function (c) {
    var el = node('sc sc-rs'), d = c.data, done = false, to, p = 0, MAXH = 330;
    var msg = String(d.message || c.T.defaultMessage || '').replace(/\s+/g, ' ').trim(); if (msg.length > 210) msg = msg.slice(0, 207).replace(/\s+\S*$/, '') + '...';
    el.innerHTML = '<h2 class="script big gold-glow">A royal decree</h2><p class="tiny rs-hint" aria-live="polite">Pull the golden rod down to unroll the scroll</p>' +
      '<div class="rs-wrap"><div class="rs-rod top"></div><div class="rs-paper"><div class="rs-in"><p class="script rs-h">Hear ye, hear ye!</p><p class="rs-b">' + n(msg) + '</p><p class="script rs-s">' + n(d.sender ? '— ' + d.sender : '') + '</p></div></div><button class="rs-rod rs-pull" aria-label="Pull the rod down"><span>▼</span></button></div>';
    var paper = el.querySelector('.rs-paper'), pull = el.querySelector('.rs-pull'), hint = el.querySelector('.rs-hint');
    function set(v) {
      p = Math.max(0, Math.min(1, v)); paper.style.height = Math.round(p * MAXH) + 'px';
      if (p >= 0.97 && !done) { done = true; paper.style.height = MAXH + 'px'; el.classList.add('open'); hint.textContent = 'The decree is open ♥'; W.fx.confetti(c.fxBox, 50); c.unlock(); to = setTimeout(c.next, 4500); }
    }
    var sy = 0, base = 0, drag = false, moved = false;
    pull.addEventListener('pointerdown', function (e) { drag = true; moved = false; sy = e.clientY; base = p; try { pull.setPointerCapture(e.pointerId); } catch (x) { } });
    pull.addEventListener('pointermove', function (e) { if (!drag || done) return; var dy = e.clientY - sy; if (Math.abs(dy) > 4) moved = true; paper.style.transition = 'none'; set(base + dy / MAXH); });
    pull.addEventListener('pointerup', function () { drag = false; paper.style.transition = ''; if (!moved && !done) set(p + 0.34); });
    pull.addEventListener('pointercancel', function () { drag = false; });
    return { el: el, lock: true, destroy: function () { clearTimeout(to); } };
  };

  /* ---------- hold the heart (emotional): press and hold to feel it glow ---------- */
  S.holdheart = function (c) {
    var el = node('sc sc-hh'), d = c.data, T = c.T, p = 0, holding = false, done = false, raf = 0, last = 0, to;
    el.innerHTML = '<h2 class="script big gold-glow">' + n(d.recipient ? 'For ' + d.recipient : 'For you') + '</h2><p class="tiny hh-hint" aria-live="polite">Press and hold the heart</p>' +
      '<button class="hh-btn" aria-label="Press and hold"><span class="hh-ring"></span><span class="hh-art">' + W.art.heart() + '</span></button><p class="script hh-msg">&nbsp;</p>';
    var btn = el.querySelector('.hh-btn'), hint = el.querySelector('.hh-hint'), msg = el.querySelector('.hh-msg');
    function paint() { btn.style.setProperty('--p', p); btn.style.setProperty('--g', 0.3 + p * 0.7); }
    function loop(t) {
      var dt = last ? Math.min(60, t - last) : 16; last = t;
      p = Math.max(0, Math.min(1, p + (holding ? dt / 2600 : -dt / 1800))); paint();
      if (p >= 1 && !done) { done = true; holding = false; hint.textContent = 'Felt it ♥'; msg.textContent = String(T.giftMsg || 'You mean the world to me').replace(/\{name\}/g, d.recipient || 'you'); el.classList.add('full'); W.fx.confetti(c.fxBox, 40); try { navigator.vibrate && navigator.vibrate([60, 60, 120]); } catch (x) { } c.unlock(); to = setTimeout(c.next, 3500); return; }
      raf = requestAnimationFrame(loop);
    }
    function down(e) { if (done) return; holding = true; hint.textContent = 'Keep holding...'; try { btn.setPointerCapture(e.pointerId); } catch (x) { } try { navigator.vibrate && navigator.vibrate(20); } catch (x) { } }
    function up() { if (done) return; holding = false; hint.textContent = 'Press and hold the heart'; }
    btn.addEventListener('pointerdown', down); btn.addEventListener('pointerup', up); btn.addEventListener('pointercancel', up); btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    raf = requestAnimationFrame(loop); paint();
    return { el: el, lock: true, destroy: function () { cancelAnimationFrame(raf); clearTimeout(to); } };
  };

  /* ---------- fogged photos (emotional): rub the misty glass to uncover each memory ---------- */
  S.fogphoto = function (c) {
    var el = node('sc sc-fg'), d = c.data, ph = d.photos.slice(0, 4), idx = 0, timers = [], done = false;
    el.innerHTML = '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny fg-hint" aria-live="polite"></p><div class="fg-box"><img alt="" class="fg-img"><canvas class="fg-cv"></canvas></div><div class="pz-dots"></div><div class="pol-next"></div>';
    var box = el.querySelector('.fg-box'), im = el.querySelector('.fg-img'), cv = el.querySelector('.fg-cv'), hint = el.querySelector('.fg-hint'), dots = el.querySelector('.pz-dots'), nxt = el.querySelector('.pol-next'), ctx, w = 0, h = 0, drawing = false, tick = 0, cleared = false;
    function setupFog() {
      var r = box.getBoundingClientRect(); w = Math.max(10, Math.round(r.width)); h = Math.max(10, Math.round(r.height)); cv.width = w; cv.height = h; ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; cv.style.opacity = 1; cv.style.pointerEvents = 'auto';
      var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#c9d6e6'); g.addColorStop(1, '#a9b9cf'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,.28)'; for (var i = 0; i < 70; i++) { ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 9, 0, 7); ctx.fill(); }
      ctx.font = '700 20px cursive'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(40,60,90,.55)'; ctx.fillText('rub the glass', w / 2, h / 2);
    }
    function show() {
      cleared = false; im.src = ph[idx]; hint.textContent = 'Memory ' + (idx + 1) + ' of ' + ph.length + ': rub the misty glass with your finger'; nxt.innerHTML = '';
      dots.innerHTML = ph.map(function (_, i) { return '<i class="' + (i < idx ? 'ok' : i === idx ? 'cur' : '') + '"></i>'; }).join('');
      var tries = 0; (function wait() { var r = box.getBoundingClientRect(); if (r.width > 60 || tries++ > 30) setupFog(); else timers.push(setTimeout(wait, 80)); })();
      timers.push(setTimeout(function () { if (cleared) return; var b = document.createElement('button'); b.className = 'btn btn-ghost'; b.textContent = 'Clear it'; b.onclick = function () { ctx && ctx.clearRect(0, 0, w, h); clear(); }; nxt.appendChild(b); }, 7000));
    }
    function clear() {
      if (cleared) return; cleared = true; cv.style.transition = 'opacity .6s'; cv.style.opacity = 0; cv.style.pointerEvents = 'none'; nxt.innerHTML = '';
      if (idx + 1 < ph.length) { hint.textContent = 'Beautiful ♥'; timers.push(setTimeout(function () { cv.style.transition = ''; idx++; show(); }, 1500)); }
      else { hint.textContent = 'Every memory is clear now ♥'; dots.innerHTML = ph.map(function () { return '<i class="ok"></i>'; }).join(''); if (!done) { done = true; c.unlock(); } }
    }
    function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function rub(e) { if (!drawing || !ctx || cleared) return; var q = pt(e); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(q[0], q[1], 26, 0, 7); ctx.fill(); if (++tick % 6 === 0) check(); }
    function check() { if (!ctx || cleared) return; var data = ctx.getImageData(0, 0, w, h).data, k = 0, tot = 0; for (var i = 3; i < data.length; i += 64) { tot++; if (data[i] < 60) k++; } if (k / tot > 0.5) clear(); }
    cv.addEventListener('pointerdown', function (e) { if (!ctx) return; drawing = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { } rub(e); });
    cv.addEventListener('pointermove', rub); cv.addEventListener('pointerup', function () { drawing = false; check(); }); cv.addEventListener('pointercancel', function () { drawing = false; });
    show();
    return { el: el, lock: true, destroy: function () { timers.forEach(clearTimeout); } };
  };

  /* ---------- ribbon (elegant): pull the ribbon, the lid lifts and a card rises with the message ---------- */
  S.ribbon = function (c) {
    var el = node('sc sc-rb'), d = c.data, done = false, to, p = 0;
    var msg = String(d.finalMessage || d.message || c.T.defaultMessage || '').replace(/\s+/g, ' ').trim(); if (msg.length > 140) msg = msg.slice(0, 137).replace(/\s+\S*$/, '') + '...';
    el.innerHTML = '<h2 class="script big gold-glow">A gift for ' + n(d.recipient || 'you') + '</h2><p class="tiny rb-hint" aria-live="polite">Pull the ribbon down to open the gift</p>' +
      '<div class="rb-stage"><div class="rb-card"><p class="script">' + n(msg) + '</p></div><div class="rb-box"><div class="rb-lid"></div><div class="rb-body"></div><div class="rb-vr"></div></div><button class="rb-pull" aria-label="Pull the ribbon"><i></i><b>▼</b></button></div>';
    var stage = el.querySelector('.rb-stage'), pull = el.querySelector('.rb-pull'), hint = el.querySelector('.rb-hint');
    function set(v) {
      p = Math.max(0, Math.min(1, v)); stage.style.setProperty('--p', p); pull.style.transform = 'translateY(' + Math.round(p * 70) + 'px)';
      if (p >= 0.95 && !done) { done = true; stage.classList.add('open'); hint.textContent = 'Opened ♥'; W.fx.confetti(c.fxBox, 60); c.unlock(); to = setTimeout(c.next, 4200); }
    }
    var sy = 0, base = 0, drag = false, moved = false;
    pull.addEventListener('pointerdown', function (e) { drag = true; moved = false; sy = e.clientY; base = p; try { pull.setPointerCapture(e.pointerId); } catch (x) { } });
    pull.addEventListener('pointermove', function (e) { if (!drag || done) return; var dy = e.clientY - sy; if (Math.abs(dy) > 4) moved = true; set(base + dy / 90); });
    pull.addEventListener('pointerup', function () { drag = false; if (!done) { if (!moved) set(p + 0.4); else if (p < 0.95) set(0); } });
    pull.addEventListener('pointercancel', function () { drag = false; });
    return { el: el, lock: true, destroy: function () { clearTimeout(to); } };
  };

  /* ---------- frame gallery (elegant): look at every golden frame, the photos hang on the wall ---------- */
  S.gallery = function (c) {
    var el = node('sc sc-ga'), d = c.data, cp = d.custom.photo || {}, ph = d.photos.slice(0, 4), seen = {};
    el.innerHTML = '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny ga-hint" aria-live="polite"></p><div class="ga-wall"></div><div class="ga-light" hidden></div>';
    var wall = el.querySelector('.ga-wall'), hint = el.querySelector('.ga-hint'), light = el.querySelector('.ga-light');
    function upd() { var k = Object.keys(seen).length; hint.textContent = k >= ph.length ? 'Every frame seen ♥' : 'Tap each frame to look closer (' + k + '/' + ph.length + ')'; if (k >= ph.length) c.unlock(); }
    ph.forEach(function (src, i) {
      var f = document.createElement('button'); f.className = 'ga-frame'; f.style.setProperty('--r', ((i % 2) ? 1.5 : -1.5) + 'deg'); f.setAttribute('aria-label', 'Frame ' + (i + 1)); f.appendChild(img(src));
      f.onclick = function () {
        seen[i] = 1; f.classList.add('seen'); light.hidden = false; light.innerHTML = '<div class="ga-big"><img alt="" src="' + n(safeImg(src)) + '">' + (cp.captions !== false ? '<p class="script">' + n(cp.label || 'Memory') + ' ' + (i + 1) + '</p>' : '') + '</div>';
        light.onclick = function () { light.hidden = true; light.innerHTML = ''; upd(); }; W.fx.burst(c.fxBox, 195, 300, 6);
      };
      wall.appendChild(f);
    });
    upd();
    return { el: el, lock: true };
  };

  /* ---------- royal portrait hall (royal theme): velvet curtains open on gold-framed portraits ---------- */
  S.royalgallery = function (c) {
    var el = node('sc sc-rg'), d = c.data, ph = d.photos.slice(0, 6), cur = 0, seen = {}, opened = false, sx = null;
    el.innerHTML = '<h2 class="script big gold-glow">' + n(c.T.photosTitle) + '</h2><p class="tiny rg-hint" aria-live="polite"></p>' +
      '<div class="rg-hall"><span class="rg-crown">' + ic('crown', 40) + '</span><div class="rg-frame"><div class="rg-photo"></div></div><i class="rg-cur l"></i><i class="rg-cur r"></i><span class="rg-tap">Tap to open the curtains</span></div>' +
      '<div class="rg-nav"><button type="button" class="rg-b" data-a="-1" aria-label="Previous portrait">&#8249;</button><span class="rg-cap"></span><button type="button" class="rg-b" data-a="1" aria-label="Next portrait">&#8250;</button></div><div class="rg-dots"></div>';
    var hall = el.querySelector('.rg-hall'), pbox = el.querySelector('.rg-photo'), hint = el.querySelector('.rg-hint'), cap = el.querySelector('.rg-cap'), dots = el.querySelector('.rg-dots'), nav = el.querySelector('.rg-nav');
    nav.style.visibility = 'hidden';
    function show(k) {
      cur = (k + ph.length) % ph.length; seen[cur] = 1; pbox.innerHTML = ''; var im = img(ph[cur]); im.className = 'rg-in'; pbox.appendChild(im);
      cap.textContent = 'Portrait ' + (cur + 1) + ' of ' + ph.length;
      dots.innerHTML = ph.map(function (_, i) { return '<i class="' + (seen[i] ? 'ok' : '') + (i === cur ? ' cur' : '') + '"></i>'; }).join('');
      var all = Object.keys(seen).length >= ph.length;
      hint.textContent = all ? 'Every portrait seen ♥' : 'Swipe or tap the arrows (' + Object.keys(seen).length + '/' + ph.length + ')';
      if (all) c.unlock();
    }
    function open() { if (opened) return; opened = true; hall.classList.add('open'); nav.style.visibility = ''; show(0); W.fx.burst(c.fxBox, 195, 300, 8); }
    hint.textContent = 'Tap the curtains to begin';
    hall.addEventListener('click', function (e) { if (hall.__sw) { hall.__sw = 0; return; } if (!opened) open(); else if (!e.target.closest('.rg-b')) show(cur + 1); });
    hall.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    hall.addEventListener('pointerup', function (e) { if (sx !== null && opened && Math.abs(e.clientX - sx) > 40) { show(cur + (e.clientX < sx ? 1 : -1)); e.preventDefault(); hall.__sw = 1; } sx = null; });
    el.querySelectorAll('.rg-b').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); show(cur + +b.dataset.a); }; });
    return { el: el, lock: true };
  };

  S.board = function (c) {
    var d = c.data, o = c.occ, el = node('sc sc-board'), pi = 0, vp = null;
    var photos = d.photos, hasV = !!(d.voice && d.voice.dataUrl), hasM = d.music && d.music !== 'none';
    var mainArt = o.art === 'bear' ? W.art.gift() : W.art.byKey(o.art);
    var excerpt = (d.finalMessage || d.message || c.T.sample || '').replace(/\s+/g, ' ');
    if (excerpt.length > 150) excerpt = excerpt.slice(0, 147) + '…';
    el.innerHTML =
      '<div class="board-top">' +
        '<div class="b-bear">' + W.art.bear(c.T.bear) + '</div>' +
        '<div class="b-frame"><div class="b-frame-in"></div></div>' +
        '<div class="b-card"><span class="b-crown">' + ic('crown', 22) + '</span><h2 class="script">' + n(W.message.fill(c.T.boardTitle, d)) + '</h2><i class="b-heart">' + ic('heart', 16) + '</i><p>' + n((c.T.sample || '').slice(0, 90)) + '</p></div>' +
        '<div class="b-art">' + mainArt + '</div>' +
      '</div>' +
      '<div class="b-actions"><button data-v class="ba v">' + ic('mic', 22) + '<span>Play Voice<br>Message</span></button><button data-p class="ba p">' + ic('image', 22) + '<span>View Photos<br><em>(1 / ' + (photos.length || 0) + ')</em></span></button><button data-m class="ba m">' + ic('music', 22) + '<span>Play<br>Music</span></button><button data-g class="ba g">' + ic('gift', 22) + '<span>Open<br>Gift</span></button></div>' +
      '<div class="b-msg"><h3 class="script gold-text">' + n(c.T.boardLabel) + '</h3><p>' + n(excerpt) + '</p></div>' +
      '<div class="b-foot"><div class="b-enjoy"><span class="script">' + n(c.T.enjoy) + '</span></div><div class="b-btns">' +
      (c.opts.onShare ? '<button class="btn btn-gold" data-s>' + ic('share', 20) + ' Share Your Wish</button>' : c.opts.onConfirm ? '<button class="btn btn-gold" data-k>' + ic('check', 20) + ' Confirm &amp; Save</button>' : '<button class="btn btn-gold" data-c>' + ic('heart', 20) + ' ' + n(c.opts.ownLabel || 'Create Your Own') + '</button>') +
      '<button class="btn btn-ghost btn-sm" data-r>' + ic('undo', 18) + ' Replay</button></div></div>' +
      '<p class="tiny">Tip: tap the pictures and buttons to explore more surprises!</p>';

    var frame = el.querySelector('.b-frame-in'), pbtn = el.querySelector('[data-p] em');
    function showPhoto() { frame.innerHTML = ''; var u = photos.length ? photos[pi % photos.length] : null; frame.appendChild(img(photoOrArt(u, pi))); if (pbtn) pbtn.textContent = '(' + (photos.length ? (pi % photos.length) + 1 : 0) + ' / ' + photos.length + ')'; }
    showPhoto(); frame.parentNode.onclick = function () { if (photos.length) { pi++; showPhoto(); W.fx.burst(c.fxBox, 120, 160, 5); } };
    el.querySelector('[data-p]').onclick = function () { if (!photos.length) return W.toast('No photos were added to this wish.'); pi++; showPhoto(); };
    var vbtn = el.querySelector('[data-v]');
    if (!hasV) { vbtn.classList.add('off'); vbtn.onclick = function () { W.toast('No voice message was recorded for this wish.'); }; }
    else {
      vp = voicePlayer(d.voice.dataUrl, 'Voice message'); var a = vp.el;
      vbtn.onclick = function () { a.querySelector('.vp-btn').click(); vbtn.classList.toggle('playing'); };
    }
    var mb = el.querySelector('[data-m]'), ml = mb.querySelector('span');
    if (!hasM) { mb.classList.add('off'); mb.onclick = function () { W.toast('No background music was chosen.'); }; }
    else {
      var sync = function () { ml.innerHTML = W.audio.state().playing ? 'Pause<br>Music' : 'Play<br>Music'; };
      mb.onclick = function () { W.audio.toggle(d.music); sync(); }; sync();
    }
    el.querySelector('[data-g]').onclick = function () {
      W.fx.confetti(c.fxBox, 80);
      W.sheet.open({ title: 'A little gift for you', body: '<div class="gift-open"><div style="width:110px;margin:0 auto 10px">' + W.art.gift() + '</div><p class="script" style="font-size:30px;color:#ffe08a;text-align:center">' + n(d.finalMessage || W.message.fill(c.T.giftMsg, d)) + '</p></div>' });
    };
    var s = el.querySelector('[data-s]'); if (s) s.onclick = function () { c.opts.onShare(); };
    var kc = el.querySelector('[data-k]'); if (kc) kc.onclick = function () { c.opts.onConfirm(); };
    var cr = el.querySelector('[data-c]'); if (cr) cr.onclick = function () { c.opts.onCreateOwn ? c.opts.onCreateOwn() : W.router.go('/theme/romantic'); };
    el.querySelector('[data-r]').onclick = c.replay;
    W.fx.confetti(c.fxBox, 30);
    return { el: el, destroy: function () { if (vp) vp.stop(); } };
  };
})();
