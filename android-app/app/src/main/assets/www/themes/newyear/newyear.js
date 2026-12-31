/* New Year playable theme. Use: NewYearTheme.mount(element, data). No libraries, works from file://. */
(function () {
  'use strict';

  var S = window.NYSound, unlock = S.unlock;

  var A = window.NYArt, Show = window.NYShow;
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function youtubeId(u) { var m = String(u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; }

  /* Theme colours from the app's customise panel (optional). Sets CSS variables used by style.css. */
  function applyPal(pal) {
    if (!pal || typeof pal !== 'object') return;
    var hex = function (v) { return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : ''; };
    var h = document.documentElement.style, p = {};
    ['bg1', 'bg2', 'accent', 'paper', 'ink', 'glow', 'btn'].forEach(function (k) { var v = hex(pal[k]); if (v) p[k] = v; });
    /* derive a darker third stop for background gradients */
    function darken(v, f) {
      var n = parseInt(v.slice(1), 16), r = Math.round((n >> 16 & 255) * f), g = Math.round((n >> 8 & 255) * f), b = Math.round((n & 255) * f);
      return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    if (p.bg1) h.setProperty('--ny-bg1', p.bg1);
    if (p.bg2) { h.setProperty('--ny-bg2', p.bg2); h.setProperty('--ny-bg3', darken(p.bg2, .62)); }
    if (p.accent) { h.setProperty('--ny-accent', p.accent); h.setProperty('--ny-glow', p.glow || p.accent); }
    if (p.btn) h.setProperty('--ny-btn2', p.btn);
    if (p.paper) h.setProperty('--ny-paper', p.paper);
    if (p.ink) h.setProperty('--ny-ink', p.ink);
    if (p.btn) h.setProperty('--ny-btn-ink', p.ink || '#2a1800');
    document.documentElement.classList.add('ny-pal');
  }

  var FRAME_COLORS = { gold: '#e8b94a', white: '#ffffff', rose: '#ff8fb1' };
  function normPhoto(p, themeDefault) {
    p = p && typeof p === 'object' ? p : {};
    var style = ['auto', 'polaroid', 'carousel', 'book', 'orbit'].indexOf(p.style) >= 0 ? p.style : 'auto';
    var frame = ['none', 'gold', 'white', 'rose'].indexOf(p.frame) >= 0 ? p.frame : 'none';
    var label = typeof p.label === 'string' && p.label.trim() ? p.label.trim().slice(0, 20) : 'Memory';
    return { style: style === 'auto' ? (themeDefault || 'polaroid') : style, frame: frame, captions: p.captions !== false, label: label };
  }

  function mount(root, data) {
    var cfg = Object.assign({ pin: '2027', name: '', sender: '', year: '2027', message: '', photos: [], video: '', youtube: '', signoff: '', title: '', showSetup: true, pal: null, photo: null, themePhotoStyle: 'polaroid' }, data || {});
    cfg.photos = (cfg.photos || []).slice(0, 8);
    cfg.photo = normPhoto(cfg.photo, cfg.themePhotoStyle);
    applyPal(cfg.pal);
    var stage = el('<div class="stage"><canvas class="fx"></canvas></div>');
    root.innerHTML = ''; root.appendChild(stage);
    var cv = stage.firstChild, cx = cv.getContext('2d'), parts = [], flames = [], current = null, timers = [], frameHook = null, last = 0, VW = 0, VH = 0;
    var year = String(cfg.year).replace(/\D/g, ''), stickImg = A.stick(false), burntImg = A.stick(true), rocketCv = A.rocket(), rocketImg = rocketCv.toDataURL();

    function size() { var k = Math.min(2, window.devicePixelRatio || 1); VW = stage.clientWidth; VH = stage.clientHeight; cv.width = VW * k; cv.height = VH * k; cx.setTransform(k, 0, 0, k, 0, 0); }
    window.addEventListener('resize', size); size();
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

    function add(p) { if (parts.length < 1400) parts.push(p); }
    function spark(x, y, n, spread, color, life, grav) {
      for (var i = 0; i < n; i++) {
        var a = Math.random() * 6.283, s = spread * (.25 + Math.random() * .75);
        add({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, c: color, t: life * (.5 + Math.random() * .7), max: life, g: grav, r: .7 + Math.random() * 1.3 });
      }
    }
    function smoke(x, y, k) { add({ smoke: 1, x: x, y: y, vx: (Math.random() - .5) * .4, vy: -.6 - Math.random() * .5, t: 90, max: 90, g: -.004, r: 5 * k }); }
    function flame(x, y, k) {
      flames.push({ x: x, y: y, k: k });
      if (Math.random() < .25) smoke(x, y - 40 * k, k);
      if (Math.random() < .2) spark(x, y - 14 * k, 1, 1.8, '#ffb347', 34, -.02);
    }
    function burst(x, y) {
      var cols = [['#ffd36e', '255,200,80'], ['#ff5c93', '255,70,140'], ['#62e6ff', '60,200,255'], ['#9dff7a', '120,255,90'], ['#c9a6ff', '170,120,255']];
      var c = cols[Math.random() * cols.length | 0];
      for (var i = 0; i < 150; i++) {
        var a = Math.random() * 6.283, s = 7 * Math.sqrt(Math.random()) + .4;
        add({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, c: i % 7 ? c[0] : '#ffffff', t: 60 + Math.random() * 55, max: 115, g: .045, r: 1 + Math.random(), trail: 4.5, twinkle: i % 3 === 0 });
      }
      add({ flash: c[1], x: x, y: y, vx: 0, vy: 0, g: 0, t: 24, max: 24 });
      for (i = 0; i < 5; i++) smoke(x + (Math.random() - .5) * 70, y + (Math.random() - .5) * 70, 2.4);
      var pan = Math.max(-.8, Math.min(.8, x / VW * 2 - 1));
      S.play('boom', .9, { echo: .55, pan: pan, rate: .85 + Math.random() * .35 });
      S.play('sparkle', .35, { delay: .28, echo: .4, pan: pan, rate: .9 + Math.random() * .3 });
    }
    function loop(now) {
      if (!stage.isConnected) return;
      var dt = Math.min(3, (now - last) / 16.7 || 1); last = now;
      cx.clearRect(0, 0, VW, VH); flames.length = 0;
      if (frameHook) frameHook(dt, now);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; p.t -= dt;
        if (p.t <= 0) { parts.splice(i, 1); continue; }
        p.vy += p.g * dt; p.vx *= Math.pow(.975, dt); if (p.trail) p.vy *= Math.pow(.975, dt); p.x += p.vx * dt; p.y += p.vy * dt;
        var life = Math.max(0, Math.min(1, p.t / p.max));
        if (p.smoke) {
          var r = p.r * (1 + (1 - life) * 5);
          cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = life * .13;
          cx.drawImage(A.sprite('150,150,165'), p.x - r, p.y - r, r * 2, r * 2);
        } else if (p.flash) {
          cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = life * .7;
          cx.drawImage(A.sprite(p.flash), p.x - 230, p.y - 230, 460, 460);
        } else {
          cx.globalCompositeOperation = 'lighter';
          cx.globalAlpha = p.twinkle && life < .5 ? (Math.random() < .5 ? .1 : 1) : Math.min(1, life * 1.6);
          cx.strokeStyle = p.c; cx.lineWidth = p.r; cx.lineCap = 'round';
          var k = p.trail || 2.2;
          cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * k, p.y - p.vy * k); cx.stroke();
          cx.fillStyle = '#fff8e0'; cx.beginPath(); cx.arc(p.x, p.y, p.r * .6, 0, 6.283); cx.fill();
        }
      }
      cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
      flames.forEach(function (f) { A.flame(cx, f.x, f.y, f.k, now + f.x * 3); });
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    /* book page turn: the new page sits under the old one, which turns away */
    function go(build) {
      var old = current; frameHook = null; timers.forEach(clearTimeout); timers = []; S.stopAll();
      var page = el('<section class="page"><div class="stars"></div></section>');
      stage.insertBefore(page, stage.firstChild.nextSibling);
      current = page;
      if (old) {
        page.style.zIndex = 1; old.style.zIndex = 2; old.style.pointerEvents = 'none';
        old.classList.add('turn'); S.play('page', .35);
        later(function () { old.remove(); }, 1000);
      }
      build(page);
    }
    function nextBtn(page, label, fn) {
      var b = el('<button type="button" class="btn next">' + label + '</button>');
      b.onclick = function () { b.disabled = true; unlock(); go(fn); };
      page.appendChild(b); return b;
    }

    /* ---------- 1. PIN ---------- */
    function pinPage(page) {
      var dots = el('<div class="dots"><i></i><i></i><i></i><i></i></div>'), pad = el('<div class="pad"></div>'), typed = '';
      page.appendChild(dots); page.appendChild(pad);
      function paint() { [].forEach.call(dots.children, function (d, i) { d.className = i < typed.length ? 'on' : ''; }); }
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach(function (k) {
        var b = el('<button type="button"' + (k ? '' : ' class="blank"') + '>' + k + '</button>');
        b.onclick = function () {
          unlock();
          if (k === '⌫') typed = typed.slice(0, -1);
          else if (typed.length < 4) { typed += k; S.play('key', .45, { rate: 1 + +k * .03 }); }
          paint();
          if (typed.length === 4) {
            if (typed === String(cfg.pin)) { typed = 'done'; later(function () { go(ridePage); S.play('open', .5, { echo: .4 }); }, 300); }
            else { S.play('wrong', .4); dots.classList.add('shake'); later(function () { typed = ''; paint(); dots.classList.remove('shake'); }, 450); }
          }
        };
        pad.appendChild(b);
      });
      if (cfg.showSetup !== false) {
        var gear = el('<button type="button" class="gear" aria-label="Test setup">⚙</button>');
        gear.onclick = setup; page.appendChild(gear);
      }
    }

    /* ---------- shared: match box + match stick ---------- */
    function makeMatch(play, o) {
      var W = play.clientWidth, H = play.clientHeight, box = o.box;
      var strip = { x: box.x, y: box.y + box.h * .62, w: box.w, h: box.h * .28 };
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'matchlayer'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.innerHTML =
        '<g class="mbox"><image href="' + A.matchbox(box.w, box.h, year) + '" x="' + (box.x - 10) + '" y="' + (box.y - 8) + '" width="' + (box.w + 20) + '" height="' + (box.h + 24) + '"/>' +
        '<rect class="strip" x="' + strip.x + '" y="' + strip.y + '" width="' + strip.w + '" height="' + strip.h + '" fill="transparent"/></g>' +
        '<g class="stick"><image href="' + stickImg + '" x="-14" y="-16" width="62" height="116"/><circle class="head" r="10" fill="transparent"/><circle cx="18" cy="48" r="48" fill="transparent"/></g>';
      play.appendChild(svg);
      var stick = svg.querySelector('.stick'), img = svg.querySelector('.stick image'), drag = null, rub = 0, soundAt = 0;
      var m = { svg: svg, lit: false, off: false, pos: { x: o.start.x, y: o.start.y } };
      function place() { stick.setAttribute('transform', 'translate(' + m.pos.x + ' ' + m.pos.y + ')'); }
      place();
      m.offset = function () { var r = play.getBoundingClientRect(), s = stage.getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top }; };
      m.hide = function () { m.off = true; drag = null; svg.style.display = 'none'; };
      stick.addEventListener('pointerdown', function (e) {
        if (m.off) return;
        unlock(); e.preventDefault(); try { play.setPointerCapture(e.pointerId); } catch (x) {}
        var r = play.getBoundingClientRect();
        drag = { dx: m.pos.x - (e.clientX - r.left), dy: m.pos.y - (e.clientY - r.top) };
      });
      play.addEventListener('pointermove', function (e) {
        if (!drag || m.off) return;
        var r = play.getBoundingClientRect(), nx = Math.max(0, Math.min(W, e.clientX - r.left + drag.dx)), ny = Math.max(0, Math.min(H, e.clientY - r.top + drag.dy));
        var moved = Math.hypot(nx - m.pos.x, ny - m.pos.y); m.pos.x = nx; m.pos.y = ny; place();
        if (!m.lit && nx > strip.x - 12 && nx < strip.x + strip.w + 12 && ny > strip.y - 22 && ny < strip.y + strip.h + 22) {
          rub += moved;
          var f = m.offset(); spark(nx + f.x, ny + f.y, 2, 3, '#ffd36e', 18, .15);
          if (performance.now() - soundAt > 90) { S.play('scratch', .5, { rate: .8 + Math.random() * .5 }); soundAt = performance.now(); }
          if (rub > strip.w * 1.5) { m.lit = true; img.setAttribute('href', burntImg); S.play('ignite', .35); if (o.onLit) o.onLit(); }
        }
      });
      function end() { drag = null; }
      play.addEventListener('pointerup', end); play.addEventListener('pointercancel', end);
      m.draw = function () { if (m.lit && !m.off) { var f = m.offset(); flame(m.pos.x + f.x, m.pos.y + f.y - 4, .95); } };
      return m;
    }

    /* ---------- 2 + 3. light the fuse, camera follows it to the rocket, then celebration ---------- */
    function ridePage(page) {
      var play = el('<div class="play"><svg class="world"><g></g></svg></div>'); page.appendChild(play);
      page.style.background = 'url(' + A.sky(page.clientWidth, page.clientHeight) + ') center/cover';
      var W = play.clientWidth, H = play.clientHeight, svg = play.firstChild, cam = svg.firstChild;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var gy = H * .5;
      var tip = { x: W * .2, y: H * .34 }, pad = { x: W * 3.5, y: H * .7 };          // y = rocket nozzle
      var d = 'M' + tip.x + ' ' + tip.y +
        ' C ' + W * .35 + ' ' + H * .22 + ',' + W * .55 + ' ' + gy + ',' + W * .85 + ' ' + gy +
        ' S ' + W * 1.3 + ' ' + H * .46 + ',' + W * 1.6 + ' ' + gy +
        ' S ' + W * 2.1 + ' ' + H * .56 + ',' + W * 2.4 + ' ' + gy +
        ' S ' + W * 2.95 + ' ' + H * .42 + ',' + (W * 3.12) + ' ' + H * .5 +
        ' C ' + W * 3.28 + ' ' + H * .62 + ',' + W * 3.28 + ' ' + H * .92 + ',' + pad.x + ' ' + pad.y;
      /* a framed photo hanging on a string */
      function hanging(x, y, cls, n) {
        var src = cfg.photos[n], w = Math.min(130, W * .36), h = w * 1.3;
        var pic = src ? '<image href="' + String(src).replace(/&/g, '&amp;').replace(/"/g, '%22') + '" x="' + (-w / 2 + 6) + '" y="6" width="' + (w - 12) + '" height="' + (h - 22) + '" preserveAspectRatio="xMidYMid slice"/>'
          : '<rect x="' + (-w / 2 + 6) + '" y="6" width="' + (w - 12) + '" height="' + (h - 22) + '" fill="#262b5c"/><text y="' + (h * .48) + '" text-anchor="middle" font-size="26" fill="#ff8fab">♥</text>';
        var fc = FRAME_COLORS[cfg.photo.frame];
        var frameR = (fc && src) ? '<rect x="' + (-w / 2 + 6) + '" y="6" width="' + (w - 12) + '" height="' + (h - 22) + '" fill="none" stroke="' + fc + '" stroke-width="' + (cfg.photo.frame === 'white' ? 5 : 3) + '"/>' : '';
        return '<g transform="translate(' + x + ' ' + y + ')"><g class="hang" data-x="' + x + '"><g class="sway ' + cls + '"><path d="M0 -' + y + ' V0" stroke="#c9a86a" stroke-width="1.2"/><circle cy="' + h / 2 + '" r="' + w + '" fill="url(#glow)"/>' +
          '<rect x="' + (-w / 2) + '" width="' + w + '" height="' + h + '" rx="4" fill="#fdf8ee"/>' + pic + frameR +
          '<rect x="-7" y="-5" width="14" height="12" rx="2" fill="#d99f2b"/></g></g></g>';
      }
      var rope = function (color, width, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round" ' + (extra || '') + '/>'; };
      cam.innerHTML =
        '<defs><radialGradient id="glow"><stop offset="0" stop-color="#ffb347" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
        '<mask id="unburnt" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W * 4.2 + '" height="' + H + '">' + rope('#fff', 16, 'class="keep"') + '</mask></defs>' +
        '<image href="' + A.sky(W * 4, H * .36, true, false, true) + '" preserveAspectRatio="none" x="-20" y="' + H * .66 + '" width="' + W * 4 + '" height="' + H * .36 + '" opacity=".9"/>' +
        hanging(W * 1.2, H * .09, '', 0) + hanging(W * 1.75, H * .13, 'd2', 1) + hanging(W * 2.3, H * .07, 'd3', 2) + hanging(W * 2.82, H * .1, '', 3) +
        '<g class="rocket" transform="translate(' + pad.x + ' ' + pad.y + ')"><ellipse cx="-9" cy="146" rx="46" ry="8" fill="#000" opacity=".5"/>' +
        '<g class="shaker"><image href="' + rocketImg + '" x="-60" y="-200" width="120" height="320"/></g>' +
        '<path d="M-19 62 H-7 V84 C-7 94 9 96 9 112 V140 Q9 146 3 146 H-29 Q-35 146 -35 140 V112 C-35 96 -19 94 -19 84 Z" fill="#2f8f5b" fill-opacity=".55" stroke="#bff5d6" stroke-opacity=".6" stroke-width="1.5"/>' +
        '<path d="M-29 112 V138 M-16 66 V86" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><rect x="-22" y="59" width="18" height="6" rx="2" fill="#57b583"/></g>' +
        '<path class="ash" d="' + d + '" fill="none" stroke="#77726e" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 4 5 7 1 6"/>' +
        '<g mask="url(#unburnt)">' + rope('#2a1a0c', 10) + rope('#a97f4b', 7.5) + rope('#e6c791', 6, 'stroke-dasharray="3 6"') + rope('#5c4020', 6, 'stroke-dasharray="1.2 7.8" stroke-dashoffset="4"') + '</g>' +
        '<path id="fuse" d="' + d + '" fill="none" stroke="none"/>' +
        '<circle id="ring" cx="' + tip.x + '" cy="' + tip.y + '" r="26" fill="none" stroke="#ffd36e" stroke-width="2" stroke-dasharray="4 7" opacity="0"/>';
      var fuse = cam.querySelector('#fuse'), keep = cam.querySelector('.keep'), ash = cam.querySelector('.ash'), ring = cam.querySelector('#ring'), rocket = cam.querySelector('.rocket'), body = cam.querySelector('.shaker');
      ash.style.opacity = '0';
      var hidden = [].slice.call(cam.querySelectorAll('.hang'));
      var len = fuse.getTotalLength(), heat = 0, burn = 0, camX = 0, phase = 0, t = 0, camY = 0, trail = [], rk = null, show = null, next = null;
      var box = { x: W * .08, y: H * .76, w: Math.min(220, W * .62), h: Math.min(104, H * .19) };
      var match = makeMatch(play, { box: box, start: { x: W * .78, y: H * .66 }, onLit: function () { ring.setAttribute('opacity', '1'); } });
      function sizzle(now, v) { S.loop('fuse', v); }

      frameHook = function (dt, now) {
        var o = match.offset();
        if (phase === 0) {                                   // heating the fuse end
          match.draw();
          if (match.lit && Math.hypot(match.pos.x - tip.x, match.pos.y - tip.y) < 42) {
            heat = Math.min(100, heat + dt * .6); spark(tip.x + o.x, tip.y + o.y, 2, 2.5, '#ffdf6b', 20, .08); sizzle(now, .22);
          }
          if (heat >= 100) { phase = 1; match.hide(); ring.setAttribute('opacity', '0'); ash.style.opacity = '1'; }
        } else if (phase === 1) {                            // flame runs, camera follows
          burn = Math.min(1, burn + dt / 620);
          var pt = fuse.getPointAtLength(burn * len);
          keep.setAttribute('stroke-dasharray', '0 ' + burn * len + ' ' + len);
          hidden.forEach(function (h) { if (pt.x > +h.getAttribute('data-x') - W * .22) h.classList.add('shown'); });
          var want = Math.max(0, Math.min(W * 3, pt.x - W * (burn < .9 ? .42 : .5)));
          camX += (want - camX) * Math.min(1, .12 * dt); cam.setAttribute('transform', 'translate(' + -camX + ' 0)');
          flame(pt.x - camX + o.x, pt.y + o.y, 1); spark(pt.x - camX + o.x, pt.y + o.y, 3, 3, '#ffdf6b', 18, .1); sizzle(now, .3);
          if (burn === 1) { phase = 2; t = 0; }
        } else if (phase === 2) {                            // the fuse catches: hiss and sparks, rocket still
          t += dt; camX += (W * 3 - camX) * .15; cam.setAttribute('transform', 'translate(' + -camX + ' 0)');
          var k = Math.min(1, t / 70), nx = pad.x - camX + o.x, ny = pad.y + o.y;
          body.setAttribute('transform', 'translate(' + (Math.random() - .5) * 2.5 * k + ' 0)');
          jet(nx, ny, 0, .25 + k * .5, now);
          if (Math.random() < .5 * k) puff(nx, ny + 70 * k, (Math.random() - .5) * 4, 1.6);
          S.loop('fuse', .25 + .35 * k);
          if (t > 75) { phase = 3; t = 0; rk = { x: nx, y: ny, v: .8, a: 0, s: 1 }; body.style.display = 'none'; S.play('whistle', .4, { echo: .35 });
            for (var m = 0; m < 16; m++) puff(nx + (Math.random() - .5) * 30, ny + 100 + Math.random() * 40, (Math.random() - .5) * 7, 2.4); }
        } else if (phase === 3) {                            // lift off: fast climb, slight drift and wobble, burn out
          t += dt;
          var burning = t < 105;
          rk.v = burning ? Math.min(15, rk.v + .34 * dt) : rk.v * Math.pow(.94, dt);
          rk.a = .09 * Math.min(1, t / 90) + Math.sin(t * .33) * .025 * Math.max(0, 1 - t / 80);
          var dy = Math.cos(rk.a) * rk.v * dt;
          rk.x += Math.sin(rk.a) * rk.v * dt * .8; rk.s = Math.max(.34, 1 - Math.max(0, t - 30) / 130);
          var lift = Math.max(0, VH * .46 - (rk.y - dy));     // camera tilts up once the rocket is mid screen
          rk.y = rk.y - dy + lift; camY += lift; cam.setAttribute('transform', 'translate(' + -camX + ' ' + camY + ')');
          parts.forEach(function (p) { p.y += lift; }); trail.forEach(function (p) { p.y += lift; });
          trail.push({ x: rk.x, y: rk.y });  if (trail.length > 34) trail.shift();
          cx.save(); cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
          for (var i = 1; i < trail.length; i++) {
            var f = i / trail.length;
            cx.strokeStyle = 'rgba(255,' + (110 + f * 130 | 0) + ',70,' + f * f * (burning ? .75 : .25) + ')'; cx.lineWidth = (1 + f * 5) * rk.s;
            cx.beginPath(); cx.moveTo(trail[i - 1].x, trail[i - 1].y); cx.lineTo(trail[i].x, trail[i].y); cx.stroke();
          }
          cx.restore();
          if (burning) {
            jet(rk.x, rk.y, rk.a, rk.s, now);
            for (var n = 0; n < 7; n++) add({ x: rk.x, y: rk.y + 4, vx: (Math.random() - .5) * 2.6, vy: 1 + Math.random() * 5, c: n % 3 ? '#ffc25a' : '#fff3cf', t: 20 + Math.random() * 34, max: 54, g: .09, r: .6 + Math.random() * 1.1 });
            S.loop('fuse', .55);
          }
          puff(rk.x + (Math.random() - .5) * 6, rk.y + 26 * rk.s, (Math.random() - .5) * .6, 1.1);
          cx.save(); cx.translate(rk.x, rk.y); cx.rotate(rk.a); cx.scale(rk.s, rk.s); cx.drawImage(rocketCv, -50, -167, 100, 267); cx.restore();
          if (t >= 135) { phase = 4; t = 0; celebrate(); }
        } else {                                             // midnight show
          if (show.draw(cx, dt) && next) next.hidden = false;
        }
      };

      /* short bright flame and spark spray out of the nozzle */
      function jet(x, y, rot, size, now) {
        cx.save(); cx.translate(x, y); cx.rotate(rot); cx.globalCompositeOperation = 'lighter';
        var h = (26 + Math.random() * 16) * size, w = 7 * size, g = cx.createLinearGradient(0, 0, 0, h * 1.6);
        g.addColorStop(0, '#fffdf2'); g.addColorStop(.3, '#ffd25a'); g.addColorStop(1, 'rgba(255,90,0,0)');
        cx.fillStyle = g; cx.beginPath(); cx.moveTo(-w, 0); cx.quadraticCurveTo(-w * .6, h, 0, h * 1.6); cx.quadraticCurveTo(w * .6, h, w, 0); cx.fill();
        cx.drawImage(A.sprite('255,160,60'), -45 * size, -35 * size, 90 * size, 90 * size);
        cx.restore();
        if (Math.random() < .8) spark(x, y + 6, 2, 3 * size, '#ffd27a', 20, .14);
      }
      function puff(x, y, vx, size) { add({ smoke: 1, x: x, y: y, vx: vx, vy: -Math.random() * .25, t: 120, max: 120, g: -.001, r: 5 * size }); }

      function celebrate() {
        play.remove();
        var pw = page.clientWidth, ph = page.clientHeight;
        page.style.background = 'url(' + Show.city(pw, ph) + ') center/cover';
        var crowd = el('<img class="crowd" alt="">'); crowd.src = Show.crowd(pw, ph * .24); page.appendChild(crowd);
        page.classList.add('showtime');
        parts.length = 0;
        show = Show.create({ w: VW, h: VH, year: cfg.year, name: cfg.name, title: cfg.title, add: add, sprite: A.sprite, sound: S });
        next = nextBtn(page, 'Next ›', photoPage); next.hidden = true;
      }
      page.addEventListener('pointerdown', function (e) { if (show && !e.target.closest('button')) { var s = stage.getBoundingClientRect(); show.tap(e.clientX - s.left, e.clientY - s.top); } });
    }

    /* ---------- blind papers that burn away from where the lit match is held ----------
       opts (optional): { only: index } - only that paper can be burned right now (photo book pages);
                        { onDone: function (index) } - called when that paper is fully burnt. */
    function burnReveal(page, content, targets, done, opts) {
      opts = opts || {};
      var play = el('<div class="play"><div class="under"></div></div>'); page.appendChild(play);
      var under = play.firstChild; under.appendChild(content);
      var W = play.clientWidth, H = play.clientHeight, left = targets.length;
      var box = { x: W * .06, y: H - Math.min(92, H * .2) - 4, w: Math.min(190, W * .56), h: Math.min(92, H * .2) };
      var match = makeMatch(play, { box: box, start: { x: W * .78, y: H - 96 } });
      var papers = targets.map(function (t) {
        var c = document.createElement('canvas'); c.className = 'blind'; t.node.appendChild(c);
        var w = c.clientWidth, h = c.clientHeight; c.width = w; c.height = h;
        var g = c.getContext('2d', { willReadFrequently: true }); A.paper(g, w, h);
        return { c: c, g: g, w: w, h: h, hold: 0, at: null, r: 0 };
      });
      function ignite(p, x, y) {
        p.at = { x: x, y: y }; p.src = p.g.getImageData(0, 0, p.w, p.h); p.out = p.g.createImageData(p.w, p.h);
        var n = A.noiseField(p.w, p.h), f = new Float32Array(p.w * p.h), far = 0;
        for (var j = 0; j < p.h; j++) for (var i = 0; i < p.w; i++) {
          var k = j * p.w + i, v = Math.hypot(i - x, j - y) + (n[k] - .5) * 62; f[k] = v; if (v > far) far = v;
        }
        p.f = f; p.far = far; S.play('ignite', .25, { rate: 1.2 });
      }
      function render(p) {
        var f = p.f, s = p.src.data, o = p.out.data, R = p.r, edge = [];
        for (var k = 0; k < f.length; k++) {
          var q = k * 4, d = f[k] - R;
          if (d <= 0) { o[q + 3] = 0; continue; }
          var r = s[q], g = s[q + 1], b = s[q + 2];
          if (d < 2.6) { var hot = Math.random(); r = 255; g = 90 + hot * 150; b = hot * 60; if (hot < .012) edge.push(k); }
          else if (d < 11) { var m = (d - 2.6) / 8.4; r = 14 + m * 30 + (Math.random() < .03 ? 190 : 0); g = 8 + m * 14; b = 5 + m * 6; }
          else if (d < 34) { var u = (d - 11) / 23; r = 44 + (r - 44) * u; g = 22 + (g - 22) * u; b = 10 + (b - 10) * u; }
          o[q] = r; o[q + 1] = g; o[q + 2] = b; o[q + 3] = 255;
        }
        p.g.putImageData(p.out, 0, 0);
        return edge;
      }
      frameHook = function (dt, now) {
        match.draw();
        var s = stage.getBoundingClientRect(), o = match.offset(), hx = match.pos.x + o.x, hy = match.pos.y + o.y, burning = false;
        papers.forEach(function (p, idx) {
          if (p.done) return;
          if (opts.only != null && idx !== opts.only) return;
          var b = p.c.getBoundingClientRect(), bx = b.left - s.left, by = b.top - s.top;
          if (!p.at) {
            var x = hx - bx, y = hy - by, inside = !match.off && match.lit && x > 12 && x < p.w - 12 && y > 12 && y < p.h - 12;
            p.hold = inside ? p.hold + dt : 0;
            if (inside) { spark(hx, hy, 1, 1.5, '#ff7a1a', 16, -.03); if (p.hold > 28) ignite(p, x, y); }
            return;
          }
          burning = true; p.r += dt * (.5 + p.r * .007);
          var edge = render(p), sx = b.width / p.w;
          for (var i = 0; i < edge.length && i < 7; i++) {
            var ex = bx + (edge[i] % p.w) * sx, ey = by + (edge[i] / p.w | 0) * sx;
            if (i < 4) flame(ex, ey + 2, .28 + Math.random() * .22); else add({ x: ex, y: ey, vx: Math.random() - .5, vy: .3, c: '#8d867f', t: 70, max: 70, g: .03, r: 2 });
          }
          if (p.r > p.far) {
            p.done = true; p.c.remove(); left--;
            if (opts.onDone) { try { opts.onDone(idx); } catch (e) { } }
            if (!left) { match.hide(); play.classList.add('open'); done(); }
          }
        });
        if (burning) S.loop('burn', .25);
      };
      return { play: play, match: match };
    }

    /* ---------- 4. photos: each has its own paper (style, frame and captions follow the app's photo settings) ---------- */
    function photoPage(page) {
      var cp = cfg.photo, style = cp.style, frame = cp.frame, cap = cp.captions ? cp.label : '', capCls = frame !== 'none' ? ' pf-' + frame : '';
      var grid = el('<div class="grid g-' + style + '"></div>'), targets = [], cards = [];
      if (style === 'orbit') { var ring = el('<div class="ring"></div>'); grid.appendChild(ring); }
      for (var i = 0; i < 4; i++) (function (i) {
        var src = cfg.photos[i + 4];
        var c = el('<div class="pola' + capCls + (style === 'book' ? ' bpage' + (i === 0 ? ' cur' : '') : '') + '" style="--r:' + (style === 'polaroid' ? [-2, 2, 2, -2][i] : 0) + 'deg"><span></span>' + (cap && src ? '<em class="pcap">' + esc(cap) + ' ' + (i + 1) + '</em>' : '') + '</div>');
        if (style === 'orbit') c.style.transform = 'rotateY(' + (i * 90) + 'deg) translateZ(150px)';
        if (src) {
          c.firstChild.style.backgroundImage = 'url("' + String(src).replace(/"/g, '%22') + '")';
          c.onclick = function () { if (c.querySelector('.blind')) return; var z = el('<div class="zoom"></div>'); z.style.backgroundImage = c.firstChild.style.backgroundImage; z.onclick = function () { z.remove(); }; page.appendChild(z); };
        } else c.firstChild.textContent = '';
        (style === 'orbit' ? grid.firstChild : grid).appendChild(c); targets.push({ node: c }); cards.push(c);
      })(i);
      if (style === 'carousel') grid.appendChild(el('<p class="phint">Swipe the photos &rsaquo;</p>'));
      if (style === 'book') {
        grid.appendChild(el('<p class="phint">Tap/light each page &rsaquo;</p>'));
        var opts = { only: 0, onDone: function (idx) { cards[idx].classList.remove('cur'); if (cards[idx + 1]) { cards[idx + 1].classList.add('cur'); opts.only = idx + 1; } } };
        var next;
        burnReveal(page, grid, targets, function () { next.hidden = false; }, opts);
        next = nextBtn(page, 'Next ›', letterPage); next.hidden = true;
        return;
      }
      var next2;
      var rv = burnReveal(page, grid, targets, function () { next2.hidden = false; });
      if (style === 'orbit' && rv) {
        /* hold the pointer down (dragging the match) to pause the ring, so a photo can be burned */
        rv.play.addEventListener('pointerdown', function () { grid.classList.add('paused'); });
        window.addEventListener('pointerup', function () { grid.classList.remove('paused'); });
        window.addEventListener('pointercancel', function () { grid.classList.remove('paused'); });
      }
      next2 = nextBtn(page, 'Next ›', letterPage); next2.hidden = true;
    }

    /* ---------- 5. letter ---------- */
    function letterPage(page) {
      var wrap = el('<div class="letterwrap"><div class="paper"></div></div>');
      var tail = cfg.signoff ? (cfg.signoff + '\n' + cfg.sender) : ('- ' + cfg.sender);
      wrap.firstChild.textContent = 'Dear ' + cfg.name + ',\n\n' + cfg.message + '\n\n' + tail;
      var next;
      burnReveal(page, wrap, [{ node: wrap }], function () { next.hidden = false; });
      next = nextBtn(page, 'Next ›', videoPage); next.hidden = true;
    }

    /* ---------- 6. video ---------- */
    function videoPage(page) {
      var box = el('<div class="screen"></div>'), id = youtubeId(cfg.youtube);
      if (cfg.video) {
        var v = document.createElement('video'); v.src = cfg.video; v.controls = true; v.playsInline = true; v.preload = 'metadata';
        v.onerror = function () { box.innerHTML = '<p>This video cannot play. Try an MP4.</p>'; };
        box.appendChild(v);
      } else if (id) box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '" allow="encrypted-media; fullscreen" allowfullscreen></iframe>';
      else box.innerHTML = '<p class="ph">▶</p>';
      page.appendChild(box);
      nextBtn(page, '↻ Replay', pinPage);
    }

    /* ---------- test setup (not saved after reload) ---------- */
    function setup() {
      var p = el('<form class="setup"><h1>Test setup</h1>' +
        '<label>Name<input name="name" maxlength="40"></label><label>From<input name="sender" maxlength="40"></label>' +
        '<label>PIN (4 digit)<input name="pin" inputmode="numeric" maxlength="4" pattern="\\d{4}" required></label>' +
        '<label>Letter<textarea name="message" rows="4" maxlength="600"></textarea></label>' +
        '<label>Rope photos (4)<input type="file" name="ph1" accept="image/*" multiple></label>' +
        '<label>Photo page (4)<input type="file" name="ph2" accept="image/*" multiple></label>' +
        '<label>Video file<input type="file" name="vid" accept="video/*"></label>' +
        '<label>Or YouTube link<input name="youtube"></label>' +
        '<button class="btn">Save</button></form>');
      ['name', 'sender', 'pin', 'message', 'youtube'].forEach(function (k) { p.elements[k].value = cfg[k]; });
      p.onsubmit = function (e) {
        e.preventDefault();
        ['name', 'sender', 'pin', 'message', 'youtube'].forEach(function (k) { cfg[k] = p.elements[k].value.trim(); });
        var vid = p.elements.vid.files[0];
        ['ph1', 'ph2'].forEach(function (name, g) {
          var files = p.elements[name].files;
          if (!files.length) return;
          for (var i = 0; i < 4; i++) cfg.photos[g * 4 + i] = files[i] ? URL.createObjectURL(files[i]) : '';
        });
        if (vid) cfg.video = URL.createObjectURL(vid);
        else if (cfg.youtube) cfg.video = '';
        p.remove();
      };
      stage.appendChild(p);
    }

    go(pinPage);
    return { destroy: function () { timers.forEach(clearTimeout); window.removeEventListener('resize', size); root.innerHTML = ''; } };
  }

  window.NewYearTheme = { mount: mount };
})();
