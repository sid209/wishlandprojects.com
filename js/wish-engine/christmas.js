/* christmas.js - "Santa's Gift Drop": playable Christmas theme (scene type 'xmas').
   Santa's sleigh swings across the sky; tap to drop a gift on the cottage, the snowman and the tree (8 gifts).
   Then "Open your gift" shows the message as a letter. Contract: function (c) -> { el, lock, destroy }.
   Uses c.data.recipient / message / signoff / sender, c.unlock(), c.next(). Photos and voice have their own pages. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.scenes = W.scenes || {};
  function esc(v) { v = String(v == null ? '' : v); return W.esc ? W.esc(v) : v.replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }

  var GIFTS_PER_ROUND = 8;

  W.scenes.xmas = function (c) {
    var d = c.data || {};
    var base = 'assets/christmas/';
    var name = String(d.recipient || 'You').slice(0, 48);
    var message = String(d.message || 'May your Christmas be filled with warmth, laughter and magical little surprises.').slice(0, 500);
    var reduced = !!(W.reducedMotion && W.reducedMotion());

    var signoff = String(d.signoff || 'With love,').slice(0, 60), sender = String(d.sender || '').slice(0, 48);
    var el = document.createElement('section');
    el.className = 'sc xg';
    el.setAttribute('aria-label', 'Playable Christmas game: drop Santa\'s gifts on the houses');
    el.innerHTML =
      '<canvas class="xg-cv" aria-hidden="true"></canvas>' +
      '<div class="xg-hud"><div class="xg-gifts" aria-label="Gifts left"></div><div class="xg-targets" aria-label="Deliveries"></div></div>' +
      '<div class="xg-toast" aria-live="polite"></div>' +
      '<button class="xg-skip" type="button">Skip ›</button>' +
      '<div class="xg-ov xg-lose"><div class="xg-card"><h2 class="script">So close!</h2><p>Santa ran out of gifts.</p>' +
        '<button class="btn btn-gold xg-retry" type="button">Try again</button><button class="xg-link xg-skip2" type="button">Skip to gift</button></div></div>' +
      '<div class="xg-ov xg-win"><div class="xg-card"><img class="xg-sign" src="' + base + 'merry-christmas-sign.webp" alt="Merry Christmas"><img class="xg-santa" src="' + base + 'santa-thumbs-up.webp" alt="">' +
        '<h2 class="script">All delivered!</h2><p>Santa left a present for <b>' + esc(name) + '</b>.</p>' +
        '<button class="btn btn-gold xg-open" type="button"><img src="' + base + 'gift-red.webp" alt="">Open your gift</button></div></div>' +
      '<div class="xg-letter" role="dialog" aria-modal="true" aria-label="Your Christmas letter"><div class="xg-paper"><button class="xg-close" type="button" aria-label="Close letter">×</button>' +
        '<div class="xg-holly">❧ ✦ ❧</div><h3 class="script">Merry Christmas, ' + esc(name) + '!</h3><p class="xg-msg">' + esc(message) + '</p>' +
        '<p class="xg-sign2">' + esc(signoff) + (sender ? ' <b>' + esc(sender) + '</b>' : '') + ' 🎅</p><button class="btn btn-gold xg-next" type="button">Continue ✨</button></div></div>';

    /* ---------- images ---------- */
    var IMG = {}, files = { sleigh: 'santa-sleigh.webp', d1: 'reindeer-run-1.webp', d2: 'reindeer-run-2.webp', d3: 'reindeer-run-3.webp', d4: 'reindeer-run-4.webp', house: 'christmas-house.webp', snowman: 'snowman.webp', tree: 'tree.webp', fir: 'fir.webp', moon: 'moon.webp', village: 'village-strip.webp', gr: 'gift-red.webp', gb: 'gift-blue.webp', gg: 'gift-green.webp' };
    Object.keys(files).forEach(function (k) { var im = new Image(); im.src = base + files[k]; IMG[k] = im; });
    function ok(im) { return im && im.complete && im.naturalWidth > 0; }

    var cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
    var hudGifts = el.querySelector('.xg-gifts'), hudTargets = el.querySelector('.xg-targets'), toast = el.querySelector('.xg-toast');
    var Wd = 1, Hd = 1, U = 1, raf = 0, last = 0, T = 0, destroyed = false, state = 'play';   // play | pause | win | lose
    var gifts = [], fx = [], snow = [], stars = [], left = GIFTS_PER_ROUND, cooldown = 0, done = 0, toastT = 0, endT = 0, facing = 1, tfacing = 1;
    var targets = [], giftKinds = ['gr', 'gb', 'gg'], kindI = 0, ro = null;

    function layout() {
      var r = el.getBoundingClientRect(); Wd = Math.max(1, r.width); Hd = Math.max(1, r.height); U = Hd / 800;
      var dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(Wd * dpr); cv.height = Math.round(Hd * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var gy = Hd * 0.84, xs = [0.2, 0.5, 0.8];
      var defs = [
        { id: 'house', img: 'house', label: 'Cottage', h: 0.14, bias: 0 },
        { id: 'snowman', img: 'snowman', label: 'Snowman', h: 0.16, bias: 0 },
        { id: 'tree', img: 'tree', label: 'Tree', h: 0.21, bias: 0 }
      ];
      if (!targets.length) { defs.sort(function () { return Math.random() - .5; }); targets = defs; targets.forEach(function (t) { t.done = false; t.glow = 0; }); }
      targets.forEach(function (t, i) {
        var im = IMG[t.img], ar = ok(im) ? im.naturalWidth / im.naturalHeight : .8;
        t.hpx = Hd * t.h; t.wpx = t.hpx * ar; t.x = Wd * xs[i]; t.y = gy; t.top = gy - t.hpx * .86; t.hw = Math.max(t.wpx * .55, 40);
      });
      snow = []; for (var i = 0; i < (reduced ? 20 : 60); i++) snow.push({ x: Math.random() * Wd, y: Math.random() * Hd, r: .8 + Math.random() * 2.1, v: 16 + Math.random() * 34, dr: -10 + Math.random() * 20, a: .3 + Math.random() * .55 });
      stars = []; for (var j = 0; j < 46; j++) stars.push({ x: Math.random() * Wd, y: Math.random() * Hd * .55, r: .5 + Math.random() * 1.4, p: Math.random() * 6.28 });
    }

    /* ---------- HUD ---------- */
    function hud() {
      var h = ''; for (var i = 0; i < GIFTS_PER_ROUND; i++) h += '<img class="' + (i < left ? '' : 'used') + '" src="' + base + 'gift-red.webp" alt="">';
      hudGifts.innerHTML = h;
      hudTargets.innerHTML = targets.map(function (t) { return '<span class="' + (t.done ? 'ok' : '') + '"><img src="' + base + files[t.img] + '" alt="' + t.label + '">' + (t.done ? '<i>✓</i>' : '') + '</span>'; }).join('');
    }
    function say(t, ms) { toast.textContent = t; toast.classList.add('on'); toastT = ms || 1400; }

    /* ---------- sleigh path ---------- */
    function rig() {
      var w = 0.4 + .03 * done, A = Wd * .4, om = (reduced ? .7 : .85) + .22 * done;
      var ph = T * om, x = Wd / 2 + A * Math.sin(ph), vx = A * om * Math.cos(ph);
      var y = Hd * .2 + Math.sin(T * 1.7) * 5 * U;
      tfacing = vx >= 0 ? 1 : -1; void w;
      return { x: x, y: y, vx: vx };
    }
    function predict(r) {
      var gy = Hd * .84, y0 = r.y + 34 * U, G = 1500 * U, t = Math.sqrt(Math.max(0, 2 * (gy - y0) / G));
      return r.x + r.vx * .35 * t;
    }

    function drop() {
      if (state !== 'play' || left <= 0 || cooldown > 0) return;
      var r = rig(); left--; cooldown = .28;
      gifts.push({ x: r.x, y: r.y + 34 * U, vx: r.vx * .35, vy: 40 * U, rot: 0, vr: (Math.random() - .5) * 6, k: giftKinds[kindI++ % 3], hit: false, dead: false, s: 0 });
      hud();
    }
    function burst(x, y, n, colors) {
      colors = colors || ['#ffe6a0', '#fff', '#ffb7c2', '#8de5ff'];
      for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, sp = 40 + Math.random() * 130 * U; fx.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: .5 + Math.random() * .7, max: 1.2, r: 1.4 + Math.random() * 2.6, c: colors[i % colors.length] }); }
    }

    function step(dt) {
      if (cooldown > 0) cooldown -= dt;
      facing += (tfacing - facing) * Math.min(1, dt * 9);
      var G = 1500 * U;
      gifts.forEach(function (g) {
        if (g.dead) return;
        g.vy += G * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.rot += g.vr * dt;
        if (!g.hit) {
          for (var i = 0; i < targets.length; i++) {
            var t = targets[i];
            if (g.y >= t.top && g.y <= t.y && Math.abs(g.x - t.x) <= t.hw) {
              g.hit = true; g.dead = true;
              if (!t.done) { t.done = true; t.glow = 1; done++; burst(t.x, t.top + t.hpx * .2, 34); say(['Perfect!', 'Delivered!', 'Hooray!'][done % 3] + ' ' + done + '/3', 1200); hud(); }
              else { burst(t.x, t.top, 8, ['#fff']); say('Already got one!', 900); }
              return;
            }
          }
          if (g.y >= Hd * .85) { g.dead = true; burst(g.x, Hd * .85, 10, ['#fff', '#dbeaff']); }
        }
      });
      gifts = gifts.filter(function (g) { return !g.dead; });
      fx = fx.filter(function (p) { return p.life > 0; });
      fx.forEach(function (p) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * U * dt; });
      targets.forEach(function (t) { if (t.glow > 0) t.glow = Math.max(0, t.glow - dt * .6); });
      if (toastT > 0) { toastT -= dt * 1000; if (toastT <= 0) toast.classList.remove('on'); }
      if (state === 'play') {
        if (done >= targets.length) { state = 'win'; endT = 1.1; }
        else if (left <= 0 && gifts.length === 0) { state = 'lose'; endT = .7; }
      } else if ((state === 'win' || state === 'lose') && endT > 0) {
        endT -= dt;
        if (endT <= 0) { if (state === 'win') { show('.xg-win', true); c.unlock(); } else { show('.xg-lose', true); } }
      }
    }

    /* ---------- drawing ---------- */
    function sprite(im, cx, bottom, h, flip) {
      if (!ok(im)) return; var w = h * im.naturalWidth / im.naturalHeight;
      if (flip) { ctx.save(); ctx.translate(cx, 0); ctx.scale(-1, 1); ctx.drawImage(im, -w / 2, bottom - h, w, h); ctx.restore(); } else ctx.drawImage(im, cx - w / 2, bottom - h, w, h);
    }
    function scene(dt) {
      var gyH = Hd * .76;
      var sky = ctx.createLinearGradient(0, 0, 0, Hd); sky.addColorStop(0, '#08133a'); sky.addColorStop(.45, '#1d3274'); sky.addColorStop(.8, '#4a59a6'); sky.addColorStop(1, '#8a86c8');
      ctx.fillStyle = sky; ctx.fillRect(0, 0, Wd, Hd);
      stars.forEach(function (s) { ctx.globalAlpha = .45 + .45 * Math.sin(T * 1.6 + s.p); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill(); }); ctx.globalAlpha = 1;
      var sh = reduced ? 0 : Math.sin(T * .35) * Wd * .12;   // aurora ribbons
      [['rgba(80,255,190,.20)', .24, .08], ['rgba(150,120,255,.16)', .31, .10]].forEach(function (a, i) {
        var g = ctx.createLinearGradient(0, Hd * a[1] - 60 * U, 0, Hd * a[1] + 90 * U); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, a[0]); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.save(); ctx.translate(sh * (i ? -1 : 1), 0); ctx.beginPath(); ctx.moveTo(-40, Hd * a[1]); for (var x = -40; x <= Wd + 40; x += 30) ctx.lineTo(x, Hd * a[1] + Math.sin(x * .02 + T * .5 + i) * 24 * U); ctx.lineTo(Wd + 40, Hd * a[1] + 110 * U); ctx.lineTo(-40, Hd * a[1] + 110 * U); ctx.fill(); ctx.restore();
      });
      if (ok(IMG.moon)) { var mr = Wd * .17; ctx.save(); ctx.shadowColor = 'rgba(255,240,170,.55)'; ctx.shadowBlur = 30; ctx.drawImage(IMG.moon, Wd * .74, Hd * .125, mr, mr); ctx.restore(); }
      if (ok(IMG.village)) { var vw = Wd * 1.04, vh = vw * IMG.village.naturalHeight / IMG.village.naturalWidth; ctx.globalAlpha = .95; ctx.drawImage(IMG.village, -Wd * .02, gyH + 4 * U - vh, vw, vh); ctx.globalAlpha = 1; }
      // snowy ground
      var gr = ctx.createLinearGradient(0, gyH, 0, Hd); gr.addColorStop(0, '#eaf2ff'); gr.addColorStop(.35, '#cfe0fb'); gr.addColorStop(1, '#9fb6e6');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, gyH + 14 * U); ctx.quadraticCurveTo(Wd * .25, gyH - 10 * U, Wd * .5, gyH + 8 * U); ctx.quadraticCurveTo(Wd * .78, gyH + 24 * U, Wd, gyH - 4 * U); ctx.lineTo(Wd, Hd); ctx.lineTo(0, Hd); ctx.fill();
      // side firs (decor)
      sprite(IMG.fir, Wd * .035, gyH + 36 * U, Hd * .13); sprite(IMG.fir, Wd * .975, gyH + 40 * U, Hd * .11, true);
      // targets
      targets.forEach(function (t) {
        ctx.save(); ctx.fillStyle = 'rgba(40,60,120,.22)'; ctx.beginPath(); ctx.ellipse(t.x, t.y + 3, t.wpx * .48, 7 * U, 0, 0, 6.283); ctx.fill(); ctx.restore();
        if (t.glow > 0 || t.done) { ctx.save(); ctx.globalAlpha = t.done ? .35 + t.glow * .4 : 0; ctx.fillStyle = '#ffe9a0'; ctx.beginPath(); ctx.ellipse(t.x, t.y - t.hpx * .45, t.wpx * .75, t.hpx * .62, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
        var bob = t.glow > 0 ? Math.sin(t.glow * 20) * 3 * U * t.glow : 0;
        sprite(IMG[t.img], t.x, t.y + bob, t.hpx);
        if (t.done) sprite(IMG.gr, t.x + t.wpx * .46, t.y + 2, Hd * .045);
        if (!t.done && state === 'play') { ctx.save(); ctx.globalAlpha = .55 + .35 * Math.sin(T * 4); ctx.strokeStyle = '#ffe9a0'; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.ellipse(t.x, t.y + 6, t.hw, 10 * U, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }
      });
      // landing preview
      var r = rig();
      if (state === 'play' && left > 0) {
        var px = predict(r), hot = targets.some(function (t) { return !t.done && Math.abs(px - t.x) <= t.hw; });
        ctx.save(); ctx.globalAlpha = .9; ctx.strokeStyle = hot ? '#ffe36e' : 'rgba(255,255,255,.7)'; ctx.fillStyle = hot ? 'rgba(255,227,110,.28)' : 'rgba(255,255,255,.12)'; ctx.lineWidth = 2.4;
        var pr = (13 + 2 * Math.sin(T * 8)) * U + 4; ctx.beginPath(); ctx.ellipse(px, Hd * .875, pr * 1.5, pr * .55, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      // sleigh + reindeer
      var sw = Wd * .30, sh2 = ok(IMG.sleigh) ? sw * IMG.sleigh.naturalHeight / IMG.sleigh.naturalWidth : sw * .7, fr = Math.floor(T * 9);
      ctx.save(); ctx.translate(r.x, r.y); ctx.scale(facing, 1);
      var glow = ctx.createRadialGradient(0, 0, 4, 0, 0, sw * .95); glow.addColorStop(0, 'rgba(255,230,150,.28)'); glow.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, sw * .95, 0, 6.283); ctx.fill();
      var dh = Hd * .075, d1 = IMG['d' + (fr % 4 + 1)], d2 = IMG['d' + ((fr + 2) % 4 + 1)], dw = dh * .78;
      var rx = sw * .5, ry = sh2 * .12;   // rein hook point in sleigh space
      ctx.strokeStyle = '#7a4a22'; ctx.lineWidth = 1.6 * U + .6; ctx.beginPath(); ctx.moveTo(rx - sw * .08, ry); ctx.quadraticCurveTo(rx + dw * .4, ry + 8 * U, rx + dw * 1.1, ry + 4 * U); ctx.moveTo(rx + dw * 1.1, ry + 4 * U); ctx.quadraticCurveTo(rx + dw * 1.55, ry + 10 * U, rx + dw * 2.1, ry + 6 * U); ctx.stroke();
      if (ok(d2)) ctx.drawImage(d2, rx + dw * .45, ry - dh * .58 + Math.sin(fr * 1.3) * 2 * U, dw * 1.1, dh * 1.0);
      if (ok(d1)) ctx.drawImage(d1, rx + dw * 1.5, ry - dh * .62 + Math.sin(fr * 1.3 + 1.6) * 2 * U, dw * 1.1, dh * 1.0);
      if (ok(IMG.sleigh)) ctx.drawImage(IMG.sleigh, -sw * .5, -sh2 * .5, sw, sh2);
      ctx.restore();
      // gifts
      gifts.forEach(function (g) { var im = IMG[g.k]; if (!ok(im)) return; var s = Hd * .05; ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(g.rot); ctx.drawImage(im, -s / 2, -s / 2, s, s); ctx.restore(); });
      // snow + sparkles
      ctx.fillStyle = '#fff';
      snow.forEach(function (p) { p.y += p.v * dt; p.x += (p.dr + Math.sin(p.y * .018) * 8) * dt; if (p.y > Hd + 4) { p.y = -4; p.x = Math.random() * Wd; } if (p.x < -4) p.x = Wd + 4; if (p.x > Wd + 4) p.x = -4; ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); });
      fx.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.life / p.max); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); });
      ctx.globalAlpha = 1;
    }
    function frame(now) {
      if (destroyed) return;
      var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      if (state === 'play' || state === 'win' || state === 'lose' || state === 'intro') { T += dt; step(dt); }
      scene(state === 'pause' ? 0 : dt);
      raf = requestAnimationFrame(frame);
    }

    /* ---------- UI wiring ---------- */
    function show(sel, on) { var n = el.querySelector(sel); if (n) n.classList.toggle('is-on', !!on); }
    function reset() {
      gifts = []; fx = []; left = GIFTS_PER_ROUND; done = 0; cooldown = 0; targets.forEach(function (t) { t.done = false; t.glow = 0; });
      show('.xg-lose', false); show('.xg-win', false); hud(); state = 'play'; say('Tap to drop a gift!', 1500);
    }
    function openLetter() { show('.xg-win', false); show('.xg-lose', false); el.querySelector('.xg-letter').classList.add('is-open'); c.unlock(); var cl = el.querySelector('.xg-close'); if (cl) cl.focus(); }
    function skipToGift() { gifts = []; state = 'win'; endT = 0; done = targets.length; targets.forEach(function (t) { t.done = true; }); hud(); show('.xg-lose', false); show('.xg-win', true); c.unlock(); }

    el.querySelector('.xg-retry').addEventListener('click', reset);
    el.querySelector('.xg-skip').addEventListener('click', function (e) { e.stopPropagation(); skipToGift(); });
    el.querySelector('.xg-skip2').addEventListener('click', skipToGift);
    el.querySelector('.xg-open').addEventListener('click', openLetter);
    el.querySelector('.xg-close').addEventListener('click', function () { el.querySelector('.xg-letter').classList.remove('is-open'); show('.xg-win', true); });
    el.querySelector('.xg-next').addEventListener('click', function () { el.querySelector('.xg-letter').classList.remove('is-open'); c.unlock(); c.next(); });
    var onDown = function (e) { if (e.target.closest && e.target.closest('button,.xg-ov,.xg-letter')) return; e.preventDefault(); drop(); };
    el.addEventListener('pointerdown', onDown);
    var onKey = function (e) { if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); drop(); } };
    document.addEventListener('keydown', onKey);
    var vis = function () { if (document.hidden && state === 'play') { state = 'pause'; } else if (!document.hidden && state === 'pause') { state = 'play'; last = 0; } }; document.addEventListener('visibilitychange', vis);

    layout(); hud(); say('Tap to drop a gift on the cottage, snowman and tree', 3200);
    if (window.ResizeObserver) { ro = new ResizeObserver(function () { layout(); }); ro.observe(el); } else window.addEventListener('resize', layout);
    raf = requestAnimationFrame(frame);
    return { el: el, lock: true, destroy: function () {
      destroyed = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis);
      if (ro) ro.disconnect(); else window.removeEventListener('resize', layout);
          } };
  };
})();
