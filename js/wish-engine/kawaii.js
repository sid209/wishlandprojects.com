/* ===== kawaii.js - "Kawaii Walk" interactive game theme (scene) =====
   Port of the supplied 5_cute_kawaii_animals game. Customisable: animal, scenery palette, which stops appear,
   and the speech-bubble texts. Everything is canvas-drawn, no external assets. Exposes W.kawaii + W.scenes.kawaii. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var GW = 450, GH = 800;
  var ANIMALS = ['puppy', 'panda', 'bunny', 'bear', 'kitty'];
  var SCENES = {
    sunset: { name: 'Sunset', bg: '#faeedc', sky: ['#f38b7d', '#f9b384', '#ffe49e'], sun: ['#fffdf0', '#fff3b8', 'rgba(255,243,184,0)'], cloud1: '#f59c8e', cloud2: '#f8b48c', hill: '#73c95b', path: '#ebd9c3', sw: ['#f38b7d', '#ffe49e'] },
    day:    { name: 'Day',    bg: '#eaf6ff', sky: ['#7cc8ff', '#b4e1ff', '#e6f6ff'], sun: ['#ffffff', '#fff7c2', 'rgba(255,247,194,0)'], cloud1: '#ffffff', cloud2: '#e3f3ff', hill: '#8bd46a', path: '#f0e2c8', sw: ['#7cc8ff', '#8bd46a'] },
    night:  { name: 'Night',  bg: '#d9d2f5', sky: ['#1d1b4a', '#3b2f7a', '#6b4fa3'], sun: ['#ffffff', '#e8e4ff', 'rgba(232,228,255,0)'], cloud1: '#4a3f8c', cloud2: '#5d4fa3', hill: '#3f9a6a', path: '#b9a9d6', sw: ['#1d1b4a', '#6b4fa3'] },
    candy:  { name: 'Candy',  bg: '#fff0f6', sky: ['#ff9ccf', '#ffc2e2', '#fff0b8'], sun: ['#ffffff', '#ffe3f1', 'rgba(255,227,241,0)'], cloud1: '#ffb3dc', cloud2: '#ffd3ec', hill: '#9be29b', path: '#ffe9d2', sw: ['#ff9ccf', '#fff0b8'] }
  };
  var STOPS = { flowers: 'Flowers', cookies: 'Cookies', plushie: 'Plushies' };
  var DEFAULT_LABELS = { flowers: 'FLOWERS?', cookies: 'COOKIES?', plushie: 'PLUSHIES?', love: 'LOVE U' };

  /** Safe, normalised customisation object (used by engine, editor and scene). */
  var BOUQUETS = ['pink', 'white', 'red'], bqImgs = {}, curBq = 'pink';
  function bqImg(id) { var i = bqImgs[id]; if (!i) { i = bqImgs[id] = new Image(); i.src = 'assets/art/bq_' + id + '.webp'; } return i; }
  function normalise(k, defs) {
    k = k && typeof k === 'object' ? k : {};
    var out = { bouquet: BOUQUETS.indexOf(k.bouquet) >= 0 ? k.bouquet : 'pink', animal: ANIMALS.indexOf(k.animal) >= 0 ? k.animal : 'puppy', plushie: ANIMALS.indexOf(k.plushie) >= 0 ? k.plushie : 'same', scene: SCENES[k.scene] ? k.scene : 'sunset', labels: {}, gifts: {} };
    Object.keys(DEFAULT_LABELS).forEach(function (id) {
      var v = k.labels && typeof k.labels[id] === 'string' ? k.labels[id].replace(/[<>]/g, '').trim().slice(0, 12) : '';
      out.labels[id] = v || (defs && defs[id]) || DEFAULT_LABELS[id];
    });
    Object.keys(STOPS).forEach(function (id) { out.gifts[id] = !(k.gifts && k.gifts[id] === false); });
    return out;
  }

  /** Small animal portrait for the customise picker. */
  function portrait(animal, size) {
    var c = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = size * dpr; c.height = size * dpr; c.style.width = c.style.height = size + 'px';
    var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    try { W.kawaiiArt.AnimalRenderer.drawCharacter(x, animal, { x: size * 0.42, y: size * 0.42, scale: size / 228, pose: 'wave', waveAngle: 0.6, blink: false }); } catch (e) { }
    return c;
  }

  function create(c) {
    var K = normalise(c.data && c.data.kawaii); curBq = K.bouquet; BOUQUETS.forEach(bqImg); var pal = SCENES[K.scene], animal = K.animal, plushAnimal = K.plushie === 'same' ? K.animal : K.plushie;
    var AnimalRenderer = W.kawaiiArt.AnimalRenderer;
    var stops = Object.keys(STOPS).filter(function (id) { return K.gifts[id]; });
    var el = document.createElement('div'); el.className = 'sc kw-sc';
    el.innerHTML = '<div class="kw-wrap"><div class="kw-3d"></div><canvas class="kw-canvas" aria-label="Interactive kawaii walk game: hold the dashed circle to walk together"></canvas></div><button class="kw-skip" type="button">Skip ›</button>';
    var canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d');
    var k3 = null; try { k3 = (false && W.kawaii3d) ? W.kawaii3d.create(el.querySelector('.kw-3d'), { pal: pal, scene: K.scene, animal: animal, plush: plushAnimal }) : null; } catch (e3) { console.warn('kawaii 3D off', e3 && e3.message); k3 = null; }
    if (k3) el.classList.add('kw-3dmode');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = GW * dpr; canvas.height = GH * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var wrap = el.querySelector('.kw-wrap'), ro = null;
    function fit() {
      var full = document.documentElement.classList.contains('rcv-full');   // receiver: the game fills the whole screen
      var w = el.clientWidth - (full ? 0 : 8), h = el.clientHeight - (full ? 0 : 8); if (w <= 0 || h <= 0) return;
      var k = Math.min(w / GW, h / GH);
      if (full) {   // receiver: scale up to cover the whole screen (crop at most ~16% of the width), so no empty band is left
        var kc = Math.max(w / GW, h / GH), kmin = w / (GW * 0.84); k = Math.max(k, Math.min(kc, kmin));
        var spare = h - GH * k; el.style.background = (w / h > GW / GH) ? pal.hill : pal.sky[0]; el.style.justifyContent = spare > 1 ? 'flex-end' : 'center';
      }
      wrap.style.width = Math.ceil(GW * k) + 'px'; wrap.style.height = Math.ceil(GH * k) + 'px';
    }
    if (window.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(el); } else window.addEventListener('resize', fit);
    setTimeout(fit, 0);
    var bandTimer = 0;   // receiver: paint any spare space above the scene with the scene's own top colour
    if (document.documentElement.classList.contains('rcv-full')) {
      var tc = document.createElement('canvas'); tc.width = tc.height = 1; var tx = tc.getContext('2d', { willReadFrequently: true });
      bandTimer = setInterval(function () { try { tx.drawImage(canvas, 0, 0, canvas.width, 2, 0, 0, 1, 1); var d = tx.getImageData(0, 0, 1, 1).data; el.style.background = 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; } catch (e) { } }, 150);
    }
    var stage = 'INTRO', stopIdx = 0, stageTimer = 0, globalTime = 0, walkProgress = 0, blinkTimer = 0, isBlinking = false;
    var isHolding = false, pointerPos = { x: 295, y: 540 }, fingerTarget = { x: 295, y: 540 };
    var gifts = { flowers: false, cookies: false, plushie: false }, hearts = [], raf = 0, last = 0, dead = false, unlocked = false;
    var bubbleLabel = { flowers: K.labels.flowers, cookies: K.labels.cookies, plushie: K.labels.plushie };

    function coords(e) {
      var r = canvas.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * GW, y: ((e.clientY - r.top) / r.height) * GH };
    }
    function down(e) {
      e.preventDefault(); var p = coords(e); pointerPos = p;
      try { canvas.setPointerCapture(e.pointerId); } catch (x) { }
      if (stage === 'INTRO') {
        if (Math.hypot(p.x - fingerTarget.x, p.y - fingerTarget.y) < 95) { isHolding = true; stage = 'WALK'; stopIdx = 0; stageTimer = 0; walkProgress = 0; }
      } else isHolding = true;
    }
    function move(e) {
      if (!isHolding) return; var p = coords(e);
      pointerPos = { x: Math.max(180, Math.min(390, p.x)), y: Math.max(360, Math.min(680, p.y)) };
    }
    function up() { isHolding = false; }
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('lostpointercapture', up);
    el.querySelector('.kw-skip').onclick = function () { c.unlock(); c.next(); };

    function curStopId() { return stops[stopIdx]; }
    function update(dt) {
      globalTime += dt; stageTimer += dt; blinkTimer += dt;
      if (!isBlinking && blinkTimer > 3.2) { isBlinking = true; blinkTimer = 0; } else if (isBlinking && blinkTimer > 0.14) { isBlinking = false; blinkTimer = 0; }
      if (isHolding) { fingerTarget.x += (pointerPos.x - fingerTarget.x) * 10 * dt; fingerTarget.y += (pointerPos.y - fingerTarget.y) * 10 * dt; }
      else { fingerTarget.x += (295 - fingerTarget.x) * 4 * dt; fingerTarget.y += (520 - fingerTarget.y) * 4 * dt; }
      var sp = isHolding ? 1.15 : 0.95;
      if (stage === 'WALK') {
        var last = stopIdx >= stops.length;
        walkProgress += dt * (last ? 0.45 : 0.36) * sp;
        if (walkProgress >= 1) { walkProgress = 1; stageTimer = 0; stage = last ? 'FINALE' : 'STOP'; if (last && !unlocked) { unlocked = true; c.unlock(); } }
      } else if (stage === 'STOP') {
        if (stageTimer > 2.2) { gifts[curStopId()] = true; stopIdx++; walkProgress = 0; stage = 'WALK'; stageTimer = 0; }
      } else if (stage === 'FINALE') {
        if (Math.random() < 0.14) hearts.push({ x: (Math.random() < 0.5 ? 70 : 330) + (Math.random() - 0.5) * 70, y: 380, vy: 55 + Math.random() * 45, size: 10 + Math.random() * 8, alpha: 1, wobble: Math.random() * Math.PI * 2 });
      }
      for (var i = hearts.length - 1; i >= 0; i--) {
        var h = hearts[i]; h.y -= h.vy * dt; h.x += Math.sin(globalTime * 4 + h.wobble) * 0.6; h.alpha -= dt * 0.45; if (h.alpha <= 0) hearts.splice(i, 1);
      }
    }

    function drawSunsetWorld() {
      var skyGrad = ctx.createLinearGradient(0, 0, 0, 320);
      skyGrad.addColorStop(0, pal.sky[0]); skyGrad.addColorStop(0.5, pal.sky[1]); skyGrad.addColorStop(1, pal.sky[2]);
      ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, GW, 330);
      if (K.scene === 'night') {
        ctx.fillStyle = 'rgba(255,255,255,.85)';
        for (var s = 0; s < 26; s++) { var sx = (s * 97) % GW, sy = (s * 53) % 200 + 10, tw = 0.5 + 0.5 * Math.sin(globalTime * 2 + s); ctx.globalAlpha = 0.35 + tw * 0.5; ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
      ctx.save();
      var sunGrad = ctx.createRadialGradient(115, 295, 10, 115, 295, 95);
      sunGrad.addColorStop(0, pal.sun[0]); sunGrad.addColorStop(0.65, pal.sun[1]); sunGrad.addColorStop(1, pal.sun[2]);
      ctx.fillStyle = sunGrad; ctx.beginPath(); ctx.arc(115, 295, 95, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      drawSunsetClouds();
      ctx.fillStyle = pal.hill; ctx.strokeStyle = '#43261d'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, 295); ctx.quadraticCurveTo(130, 245, 245, 275); ctx.quadraticCurveTo(355, 250, GW, 285);
      ctx.lineTo(GW, GH); ctx.lineTo(0, GH); ctx.closePath(); ctx.fill(); ctx.stroke();
      drawHillDetails();
      ctx.fillStyle = pal.path; ctx.strokeStyle = '#43261d'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(192, 268); ctx.lineTo(278, 268); ctx.lineTo(445, GH); ctx.lineTo(25, GH); ctx.closePath(); ctx.fill(); ctx.stroke();
      var isWalking = stage === 'WALK';
      var scrollOffset = isWalking ? (globalTime * 110) % 90 : 0;
      ctx.strokeStyle = 'rgba(130, 102, 82, 0.28)'; ctx.lineWidth = 2;
      for (var y = 300 + scrollOffset; y < GH; y += 90) {
        var t = (y - 268) / (GH - 268), lx = 192 + (25 - 192) * t, rx = 278 + (445 - 278) * t;
        ctx.beginPath(); ctx.moveTo(lx + 12, y); ctx.lineTo(rx - 12, y); ctx.stroke();
      }
    }
  function drawSunsetClouds() {
      ctx.save();
      // Upper peach-pink cloud layer
      ctx.fillStyle = pal.cloud1;
      ctx.beginPath();
      ctx.arc(60, 115, 55, 0, Math.PI * 2);
      ctx.arc(130, 105, 65, 0, Math.PI * 2);
      ctx.arc(210, 125, 50, 0, Math.PI * 2);
      ctx.arc(340, 95, 60, 0, Math.PI * 2);
      ctx.arc(410, 115, 55, 0, Math.PI * 2);
      ctx.fill();

      // Highlight gold-coral cloud layer
      ctx.fillStyle = pal.cloud2;
      ctx.beginPath();
      ctx.arc(90, 155, 48, 0, Math.PI * 2);
      ctx.arc(170, 160, 42, 0, Math.PI * 2);
      ctx.arc(275, 148, 52, 0, Math.PI * 2);
      ctx.arc(375, 155, 55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
  }
  function drawHillDetails() {
      // Little green clover tuft on left hill
      ctx.fillStyle = '#38a169';
      ctx.beginPath();
      ctx.arc(42, 342, 7, 0, Math.PI * 2);
      ctx.arc(52, 340, 7, 0, Math.PI * 2);
      ctx.arc(47, 347, 6, 0, Math.PI * 2);
      ctx.fill();

      // Tiny white daisy flowers on right hill
      const daisies = [{ x: 350, y: 332 }, { x: 382, y: 365 }, { x: 88, y: 410 }];
      daisies.forEach(d => {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffd166';
          ctx.beginPath();
          ctx.arc(d.x, d.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
      });
  }

  /* ---- v6.2 reference-style bouquet + cookie box (drawn with the current ctx) ---- */
  function kLeaf(x, y, rot, len, wid, col, edge) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.fillStyle = col; ctx.strokeStyle = edge || '#1f5a2e'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(wid, -len * .5, 0, -len); ctx.quadraticCurveTo(-wid, -len * .5, 0, 0); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -len * .85); ctx.stroke();
      ctx.restore();
  }
  function kFern(x, y, rot, len) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.strokeStyle = '#2f7d3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -len); ctx.stroke();
      for (let t = .12; t < .98; t += .09) { const L = 20 * (1 - t * .7); [-1, 1].forEach(sd => { ctx.save(); ctx.translate(0, -len * t); ctx.rotate(sd * 1.15); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -L); ctx.stroke(); ctx.restore(); }); }
      ctx.restore();
  }
  function kEuc(x, y, rot, len) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.strokeStyle = '#5b7a62'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -len); ctx.stroke();
      ctx.fillStyle = '#9fbfae'; ctx.strokeStyle = '#6a8a74'; ctx.lineWidth = 1;
      for (let t = .2; t <= 1; t += .2) [-1, 1].forEach(sd => { ctx.beginPath(); ctx.ellipse(sd * 6, -len * t, 6, 4.5, sd * .5, 0, 6.3); ctx.fill(); ctx.stroke(); });
      ctx.restore();
  }
  function kRose(x, y, r, c1, c2) {
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = c1; ctx.strokeStyle = 'rgba(40,10,20,.55)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(0, 0, r * .72, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-r * .05, 0, r * .5, .4, 5.4); ctx.stroke();
      ctx.beginPath(); ctx.arc(r * .06, r * .03, r * .28, 3.4, 8.4); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(-r * .4, -r * .5, r * .22, r * .12, -.7, 0, 6.3); ctx.fill();
      ctx.restore();
  }
  /* ---- v7.6 high-quality 2D bouquet (pink wrapped roses + ribbon) ---- */
  function kRose2(x, y, r, c1, c2, c3) {
      ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round';
      const edge = 'rgba(150,40,85,.75)';
      let g = ctx.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r * 1.1); g.addColorStop(0, c3); g.addColorStop(.55, c2); g.addColorStop(1, c1);
      ctx.lineWidth = 1.7; ctx.strokeStyle = edge; ctx.fillStyle = g;
      for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3; ctx.beginPath(); ctx.arc(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .52, 0, 6.3); ctx.fill(); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, 6.3); ctx.fill();
      g = ctx.createRadialGradient(-r * .15, -r * .2, 1, 0, 0, r * .7); g.addColorStop(0, c3); g.addColorStop(1, c2); ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, r * .62, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(r * .04, 0, r * .42, .5, 5.6); ctx.stroke();
      ctx.beginPath(); ctx.arc(-r * .02, r * .03, r * .24, 3.6, 8.6); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * .09, 0, 6.3); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(-r * .38, -r * .5, r * .2, r * .1, -.7, 0, 6.3); ctx.fill();
      ctx.restore();
  }
  function kBow(x, y, s, c1, c2) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineWidth = 2; ctx.strokeStyle = '#a02a5c';
      ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-3, 6); ctx.lineTo(-17, 30); ctx.lineTo(-8, 27); ctx.lineTo(-4, 34); ctx.lineTo(4, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(3, 6); ctx.lineTo(17, 30); ctx.lineTo(8, 27); ctx.lineTo(4, 34); ctx.lineTo(-4, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c1;
      ctx.beginPath(); ctx.moveTo(0, 2); ctx.bezierCurveTo(-10, -14, -34, -12, -30, 2); ctx.bezierCurveTo(-28, 14, -10, 10, 0, 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 2); ctx.bezierCurveTo(10, -14, 34, -12, 30, 2); ctx.bezierCurveTo(28, 14, 10, 10, 0, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(0, 3, 6, 6.5, 0, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-22, -3); ctx.quadraticCurveTo(-14, -7, -8, -2); ctx.stroke();
      ctx.restore();
  }
  /* bouquet: flowers reach y=-78, wrapped tip ends at y=+66, width about 160 */
  function drawBouquetArt() {
      var im = bqImg(curBq);
      if (im.complete && im.naturalWidth) { ctx.drawImage(im, -58, -86, 116, 150); return; }
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      // greenery behind the roses
      kEuc(-24, -2, -1.0, 80); kEuc(26, -4, 1.0, 78); kEuc(0, -14, .1, 88);
      [[-1.3, 70], [-.9, 80], [-.45, 84], [.45, 84], [.9, 80], [1.3, 70]].forEach(function (l, i) { kLeaf(0, 6, l[0], l[1], 19, i % 2 ? '#3a9b52' : '#26803f'); });
      // back paper sheet (cone)
      let g = ctx.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#ff9fc2'); g.addColorStop(.5, '#ffc6dc'); g.addColorStop(1, '#f77fab');
      ctx.fillStyle = g; ctx.strokeStyle = '#9b2a5b'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(-70, -10); ctx.quadraticCurveTo(-72, 28, 0, 70); ctx.quadraticCurveTo(72, 28, 70, -10); ctx.quadraticCurveTo(0, 6, -70, -10); ctx.fill(); ctx.stroke();
      // front paper flap
      g = ctx.createLinearGradient(-60, 0, 30, 60); g.addColorStop(0, '#ffe3ee'); g.addColorStop(1, '#ffb3d0');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-62, -4); ctx.quadraticCurveTo(-8, 4, 36, -12); ctx.quadraticCurveTo(46, 30, 2, 68); ctx.quadraticCurveTo(-52, 34, -62, -4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(155,42,91,.35)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-30, 4); ctx.quadraticCurveTo(-16, 36, 2, 64); ctx.moveTo(14, 0); ctx.quadraticCurveTo(24, 30, 4, 62); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.75)'; [[-40, 12], [-22, 26], [-6, 42], [12, 20], [-30, 40], [20, 40], [2, 56]].forEach(function (d) { ctx.beginPath(); ctx.arc(d[0], d[1], 2.2, 0, 6.3); ctx.fill(); });
      // roses
      [[0, -54, 21, '#f27fa8', '#fcb4cf', '#ffe3ed'], [-30, -38, 20, '#f891b5', '#fdc1d6', '#fff0f5'], [30, -38, 20, '#ee6b9b', '#f99cbc', '#ffd6e5'], [-52, -12, 16, '#f27fa8', '#fcb4cf', '#ffe3ed'], [52, -12, 16, '#f891b5', '#fdc1d6', '#fff0f5'], [-14, -22, 23, '#ee6b9b', '#f99cbc', '#ffd6e5'], [20, -16, 22, '#f27fa8', '#fcb4cf', '#fff0f5'], [-38, 0, 12, '#fff0f5', '#ffe3ed', '#ffffff'], [42, 0, 12, '#fff0f5', '#ffe3ed', '#ffffff']].forEach(function (r) { kRose2(r[0], r[1], r[2], r[3], r[4], r[5]); });
      ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(150,40,85,.4)'; ctx.lineWidth = 1; [[-58, -32], [-62, -22], [60, -34], [64, -24], [18, -72], [-20, -68], [4, -78]].forEach(function (d) { ctx.beginPath(); ctx.arc(d[0], d[1], 2.6, 0, 6.3); ctx.fill(); ctx.stroke(); });
      // ribbon + bow
      ctx.fillStyle = '#e8639a'; ctx.strokeStyle = '#a02a5c'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-24, 14); ctx.quadraticCurveTo(0, 24, 24, 14); ctx.lineTo(26, 24); ctx.quadraticCurveTo(0, 34, -26, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
      kBow(0, 20, .95, '#f6679d', '#d9407f');
      ctx.restore();
  }
  function kCookie(x, y, r, rot) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
      ctx.fillStyle = '#f2bd62'; ctx.strokeStyle = '#43261d'; ctx.lineWidth = 3;
      ctx.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.2832, rr = r * (1 + (i % 2 ? .035 : -.02) + Math.sin(i * 2.3) * .03); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(rr, 0); } ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(160,100,30,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r * .82, .4, 2.6); ctx.stroke();
      [[-.45, -.35, .2], [.3, -.5, .17], [.5, .1, .21], [-.1, .1, .22], [-.5, .45, .16], [.15, .55, .15]].forEach(function (c) {
          ctx.fillStyle = '#4b2417'; ctx.strokeStyle = '#2d140c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(c[0] * r, c[1] * r, c[2] * r, c[2] * r * .8, c[0], 0, 6.3); ctx.fill(); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(c[0] * r - c[2] * r * .3, c[1] * r - c[2] * r * .3, c[2] * r * .22, 0, 6.3); ctx.fill();
      });
      ctx.restore();
  }
  /* open kraft box of chocolate-chip cookies, centred around (0,0), about 150 wide */
  function drawCookieBoxArt() {
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#43261d';
      ctx.fillStyle = 'rgba(120,120,190,.28)'; ctx.beginPath(); ctx.ellipse(10, 46, 82, 12, 0, 0, 6.3); ctx.fill();
      kCookie(-20, -40, 30, -.2); kCookie(22, -46, 30, .25);
      const poly = function (pts, col) { ctx.fillStyle = col; ctx.beginPath(); pts.forEach(function (q, i) { i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill(); ctx.stroke(); };
      poly([[-55, -28], [8, -14], [8, 42], [-55, 26]], '#c48f5e');
      poly([[8, -14], [56, -34], [56, 20], [8, 42]], '#a9764a');
      poly([[-55, -28], [8, -14], [0, -34], [-66, -50]], '#e0b27e');
      poly([[8, -14], [56, -34], [68, -54], [14, -34]], '#d6a46f');
      ctx.strokeStyle = 'rgba(67,38,29,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-50, 4); ctx.lineTo(0, 14); ctx.stroke();
      kCookie(66, 24, 27, .5); kCookie(40, 44, 23, -.4);
      ctx.restore();
  }
  function kStripes(x0, x1, yTop, yBot, n, c1, c2) {
      const w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? c2 : c1; ctx.beginPath(); ctx.moveTo(x0 + i * w, yBot); ctx.lineTo(x0 + i * w + w, yBot); ctx.lineTo(x0 + (i + 1) * w * .86 + (x1 - x0) * .07, yTop); ctx.lineTo(x0 + i * w * .86 + (x1 - x0) * .07, yTop); ctx.closePath(); ctx.fill(); }
  }
  function kScallops(x0, x1, y, n, c1, c2) {
      const w = (x1 - x0) / n;
      for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? c2 : c1; ctx.beginPath(); ctx.moveTo(x0 + i * w, y); ctx.arc(x0 + i * w + w / 2, y, w / 2, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  }
  function drawFlowerCart(p) {
      const scale = 0.16 + p * 0.88, x = 290 + p * 80, y = 268 + p * 165;
      ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.lineWidth = 3.5; ctx.strokeStyle = '#43261d'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.fillStyle = 'rgba(90,70,160,.22)'; ctx.beginPath(); ctx.ellipse(0, 62, 92, 9, 0, 0, 6.3); ctx.fill();
      // handle
      ctx.strokeStyle = '#43261d'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(70, -14); ctx.lineTo(104, -34); ctx.stroke();
      ctx.strokeStyle = '#c98b5a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(70, -14); ctx.lineTo(104, -34); ctx.stroke();
      ctx.lineWidth = 3.5; ctx.strokeStyle = '#43261d';
      // bouquets in the cart
      ctx.save(); ctx.translate(-4, -70); ctx.scale(.86, .86); drawBouquetArt(); ctx.restore();
      ctx.save(); ctx.translate(-50, -48); ctx.rotate(-.18); ctx.scale(.5, .5); drawBouquetArt(); ctx.restore();
      ctx.save(); ctx.translate(48, -50); ctx.rotate(.18); ctx.scale(.46, .46); drawBouquetArt(); ctx.restore();
      ctx.strokeStyle = '#43261d'; ctx.lineWidth = 3.5;
      // cart body (teal wood)
      let g = ctx.createLinearGradient(0, -34, 0, 26); g.addColorStop(0, '#79e0ee'); g.addColorStop(1, '#3fb6d3');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-78, -34); ctx.lineTo(74, -34); ctx.lineTo(66, 26); ctx.lineTo(-70, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(40,90,120,.4)'; ctx.lineWidth = 1.6; [-14, 6].forEach(function (yy) { ctx.beginPath(); ctx.moveTo(-74, yy); ctx.lineTo(70, yy); ctx.stroke(); });
      // striped rim
      ctx.strokeStyle = '#43261d'; ctx.lineWidth = 3; ctx.save(); ctx.beginPath(); ctx.rect(-80, -40, 156, 12); ctx.clip(); kStripes(-80, 76, -40, -28, 12, '#ff8fb8', '#fff'); ctx.restore(); ctx.strokeRect(-80, -40, 156, 12);
      // sign board
      ctx.fillStyle = '#fffdf6'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-54, -22, 104, 30, 8); else ctx.rect(-54, -22, 104, 30); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d9407f'; ctx.font = 'bold 15px "Comic Sans MS", "Quicksand", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('flower shop', -2, -1);
      ctx.fillStyle = '#ff7aa8'; ctx.beginPath(); ctx.moveTo(-42, -4); ctx.bezierCurveTo(-46, -10, -38, -12, -42, -7); ctx.fill();
      // wheels
      [-40, 36].forEach(function (wx) {
          ctx.lineWidth = 3.5; ctx.strokeStyle = '#43261d';
          ctx.fillStyle = '#35a9cf'; ctx.beginPath(); ctx.arc(wx, 34, 26, 0, 6.3); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#c5f1fa'; ctx.beginPath(); ctx.arc(wx, 34, 16, 0, 6.3); ctx.fill(); ctx.stroke();
          ctx.lineWidth = 2.2; for (let i = 0; i < 6; i++) { const a = i * 1.047; ctx.beginPath(); ctx.moveTo(wx, 34); ctx.lineTo(wx + Math.cos(a) * 16, 34 + Math.sin(a) * 16); ctx.stroke(); }
          ctx.fillStyle = '#ffd05a'; ctx.beginPath(); ctx.arc(wx, 34, 4.5, 0, 6.3); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
  }

  function drawCookieTable(p) {
      const scale = 0.16 + p * 0.9, x = 290 + p * 72, y = 268 + p * 175;
      ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.strokeStyle = '#43261d'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.fillStyle = 'rgba(90,70,160,.22)'; ctx.beginPath(); ctx.ellipse(0, 66, 100, 9, 0, 0, 6.3); ctx.fill();
      // posts
      let g = ctx.createLinearGradient(0, 0, 12, 0); g.addColorStop(0, '#c48a66'); g.addColorStop(1, '#8d5b4c');
      ctx.fillStyle = g; [-84, 74].forEach(function (px) { ctx.fillRect(px, -112, 11, 178); ctx.strokeRect(px, -112, 11, 178); });
      // back wall with shelf
      ctx.fillStyle = '#fff3dd'; ctx.fillRect(-76, -104, 152, 70); ctx.strokeRect(-76, -104, 152, 70);
      ctx.strokeStyle = 'rgba(160,100,40,.28)'; ctx.lineWidth = 2; for (let i = -56; i < 76; i += 28) { ctx.beginPath(); ctx.moveTo(i, -104); ctx.lineTo(i, -34); ctx.stroke(); }
      ctx.strokeStyle = '#43261d'; ctx.lineWidth = 3.5;
      // awning
      ctx.save(); ctx.beginPath(); ctx.moveTo(-100, -128); ctx.lineTo(100, -128); ctx.lineTo(108, -96); ctx.lineTo(-108, -96); ctx.closePath(); ctx.clip();
      kStripes(-108, 108, -128, -96, 10, '#ff8fb8', '#fffaf2'); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-100, -128); ctx.lineTo(100, -128); ctx.lineTo(108, -96); ctx.lineTo(-108, -96); ctx.closePath(); ctx.stroke();
      kScallops(-108, 108, -96, 10, '#ff8fb8', '#fffaf2');
      // hanging sign
      ctx.strokeStyle = '#43261d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-26, -88); ctx.lineTo(-26, -78); ctx.moveTo(26, -88); ctx.lineTo(26, -78); ctx.stroke();
      ctx.lineWidth = 3; ctx.fillStyle = '#f2b36b'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-42, -80, 84, 20, 6); else ctx.rect(-42, -80, 84, 20); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#5b2a14'; ctx.font = 'bold 13px "Comic Sans MS", "Quicksand", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('COOKIES', 0, -65);
      // counter front
      g = ctx.createLinearGradient(0, -32, 0, 56); g.addColorStop(0, '#d9a07c'); g.addColorStop(1, '#a8714f');
      ctx.fillStyle = g; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.rect(-90, -30, 180, 86); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(67,38,29,.35)'; ctx.lineWidth = 1.8; [-4, 20, 40].forEach(function (yy) { ctx.beginPath(); ctx.moveTo(-88, yy); ctx.lineTo(88, yy); ctx.stroke(); });
      ctx.fillStyle = '#ff7aa8'; ctx.strokeStyle = '#8f2a58'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 36); ctx.bezierCurveTo(-30, 14, -12, 0, 0, 14); ctx.bezierCurveTo(12, 0, 30, 14, 0, 36); ctx.fill(); ctx.stroke();
      // counter top
      ctx.strokeStyle = '#43261d'; ctx.lineWidth = 3.5; ctx.fillStyle = '#f1c9a5'; ctx.beginPath(); ctx.moveTo(-98, -44); ctx.lineTo(98, -44); ctx.lineTo(104, -28); ctx.lineTo(-104, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      // goodies on counter
      ctx.save(); ctx.translate(0, -76); ctx.scale(.46, .46); drawCookieBoxArt(); ctx.restore();
      ctx.save(); ctx.translate(-70, -50); ctx.scale(.5, .5); kCookie(0, 0, 24, .2); kCookie(4, -14, 24, -.3); ctx.restore();
      ctx.save(); ctx.translate(72, -50); ctx.scale(.5, .5); kCookie(0, 0, 24, -.2); ctx.restore();
      // a-frame sign
      ctx.save(); ctx.translate(-118, 24); ctx.lineWidth = 3; ctx.fillStyle = '#fffdf6'; ctx.beginPath(); ctx.moveTo(-18, -34); ctx.lineTo(14, -34); ctx.lineTo(24, 38); ctx.lineTo(-26, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#5b2a14'; ctx.font = 'bold 11px "Comic Sans MS", "Quicksand", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Cookies', -2, -14); ctx.fillText('4', -2, 1); ctx.fillStyle = '#d9407f'; ctx.fillText('SALE', -2, 16); ctx.restore();
      ctx.restore();
  }

  function drawPlushieShelf(p) {
      const scale = 0.16 + p * 0.92;
      const x = 285 + p * 95;
      const y = 268 + p * 145;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.strokeStyle = '#43261d';
      ctx.lineWidth = 3.5;

      // Display Shelf Cabinet
      ctx.fillStyle = '#b8c0ff';
      ctx.fillRect(-75, -125, 145, 210);
      ctx.strokeRect(-75, -125, 145, 210);

      // 3 Shelf Rows filled with mini versions of the active cute animal!
      for (let row = 0; row < 3; row++) {
          const sy = -65 + row * 68;
          ctx.fillStyle = '#e2eafc';
          ctx.fillRect(-68, sy - 48, 130, 54);
          ctx.strokeRect(-68, sy - 48, 130, 54);

          for (let col = 0; col < 3; col++) {
              const sx = -42 + col * 40;
              AnimalRenderer.drawCharacter(ctx, plushAnimal, {
                  x: sx,
                  y: sy - 16,
                  scale: 0.34,
                  pose: 'stand'
              });
          }
      }

      ctx.restore();
  }
  function drawSpeechBubble(text, x, y) {
      ctx.save();
      ctx.translate(x, y);

      // Pop-in bounce animation
      const pop = Math.min(1, stageTimer * 5);
      const s = 0.7 + Math.sin(pop * Math.PI * 0.5) * 0.3;
      ctx.scale(s, s);

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#43261d';
      ctx.lineWidth = 4;

      // Oval bubble
      ctx.beginPath();
      ctx.ellipse(0, 0, 96, 46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pointer tail toward animal's mouth
      ctx.beginPath();
      ctx.moveTo(-12, 42);
      ctx.lineTo(-4, 72);
      ctx.lineTo(14, 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cover seam line
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 0, 92, 42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bold comic text
      ctx.fillStyle = '#43261d';
      ctx.font = '900 26px "Comic Sans MS", "Quicksand", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var fs = 26; ctx.font = '900 ' + fs + 'px "Comic Sans MS", "Quicksand", sans-serif'; while (ctx.measureText(text).width > 156 && fs > 11) { fs -= 1; ctx.font = '900 ' + fs + 'px "Comic Sans MS", "Quicksand", sans-serif'; }
      ctx.fillText(text, 0, 2);

      ctx.restore();
  }
  function drawCollectedGifts() {
      // 1. Rose Bouquet (Bottom Left)
      if (gifts.flowers) {
          ctx.save();
          ctx.translate(75, 735);
          ctx.translate(0, -34); ctx.scale(.95, .95); drawBouquetArt();
          ctx.restore();
      }

      // 2. Steaming Cookie Box
      if (gifts.cookies) {
          ctx.save();
          ctx.translate(185, 738);
          ctx.rotate(-0.12);
          ctx.strokeStyle = '#43261d';
          ctx.lineWidth = 3.5;

          ctx.translate(0, 18); ctx.scale(.8, .8); drawCookieBoxArt(); ctx.scale(1.25, 1.25); ctx.translate(0, -18);

          // Warm steam wisps rising
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          const wave = Math.sin(globalTime * 4) * 6;
          ctx.beginPath();
          ctx.moveTo(-12, -55);
          ctx.quadraticCurveTo(-22 + wave, -90, -10, -125);
          ctx.moveTo(14, -55);
          ctx.quadraticCurveTo(4 + wave, -95, 16, -130);
          ctx.stroke();

          ctx.restore();
      }

      // 3. Cute Mini Plushie Keychain (Bottom Right-Center)
      if (gifts.plushie) {
          AnimalRenderer.drawCharacter(ctx, plushAnimal, {
              x: 335,
              y: 725,
              scale: 1.08,
              pose: 'plushie'
          });
      }
  }
  function drawIntroScene() {
      // Warm cream background matching frame 00:00 - 00:04
      if (!k3) { ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, GW, GH); }

      // "put your finger" white outlined text
      ctx.save();
      ctx.font = '900 30px "Comic Sans MS", "Quicksand", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#3d2219';
      ctx.strokeText('put your finger', GW / 2, 230);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('put your finger', GW / 2, 230);
      ctx.restore();

      // Big bold brown "HERE" text
      ctx.save();
      ctx.font = '900 58px "Comic Sans MS", "Quicksand", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#4a2c23';
      ctx.fillText('HERE', 122, 395);
      ctx.restore();

      // Animal peeking from left, then stepping out and waving!
      const introEase = Math.min(1, stageTimer / 1.1);
      const charX = 28 + introEase * 48;
      const pose = introEase < 0.85 ? 'peek' : 'wave';

      if (!k3) AnimalRenderer.drawCharacter(ctx, animal, {
          x: charX,
          y: 365,
          scale: 1.05,
          pose: pose,
          waveAngle: globalTime * 8,
          blink: isBlinking
      });

      // Red dashed target circle + hand-drawn curved arrow
      const pulse = 1 + Math.sin(globalTime * 5) * 0.06;
      ctx.save();
      ctx.translate(fingerTarget.x, fingerTarget.y);

      // Dashed red circle
      ctx.save();
      ctx.scale(pulse, pulse);
      ctx.rotate(globalTime * 0.4);
      ctx.strokeStyle = '#e62e2d';
      ctx.lineWidth = 6;
      ctx.setLineDash([22, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Curved brown arrow pointing into circle
      ctx.strokeStyle = '#4a2c23';
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(45, -110);
      ctx.quadraticCurveTo(75, -35, 8, -4);
      ctx.stroke();

      // Arrowhead
      ctx.beginPath();
      ctx.moveTo(22, -20);
      ctx.lineTo(6, -3);
      ctx.lineTo(28, 6);
      ctx.stroke();
      ctx.restore();
  }

    function drawRoadsideStands() {
      if (stage !== 'WALK' && stage !== 'STOP') return;
      var id = curStopId(); if (!id) return;
      var p = stage === 'STOP' ? 1 : walkProgress;
      if (id === 'flowers') drawFlowerCart(p); else if (id === 'cookies') drawCookieTable(p); else drawPlushieShelf(p);
    }

    function render() {
      ctx.clearRect(0, 0, GW, GH);
      if (stage === 'INTRO') { if (k3) k3.set({ stage: stage, introT: stageTimer, collected: {} }); drawIntroScene(); return; }
      if (!k3) { drawSunsetWorld(); drawRoadsideStands(); }
      var charX = 165, charY = 475;
      var holdAngle = Math.atan2(fingerTarget.y - (charY + 22), fingerTarget.x - (charX + 32));
      var pose = 'walkBack', bubbleText = '';
      if (stage === 'STOP') { pose = 'offer'; bubbleText = bubbleLabel[curStopId()]; }
      else if (stage === 'WALK' && stops.length > 0 && stopIdx === stops.length - 1 && stopIdx > 0) pose = 'walkFrontLook';
      else if (stage === 'FINALE') { pose = 'love'; bubbleText = K.labels.love; }
      if (!k3) AnimalRenderer.drawCharacter(ctx, animal, { x: charX, y: charY, scale: 1.48, pose: pose, walkPhase: globalTime * 8.5, waveAngle: globalTime * 6, blink: isBlinking, holdAngle: holdAngle });
      if (!k3) drawCollectedGifts();
      hearts.forEach(function (h) {
        ctx.save(); ctx.globalAlpha = Math.max(0, h.alpha); ctx.translate(h.x, h.y);
        ctx.fillStyle = '#ff4d6d'; ctx.strokeStyle = '#43261d'; ctx.lineWidth = 2.5; var s = h.size;
        ctx.beginPath(); ctx.moveTo(0, s * 0.3); ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.4, s * 0.5, 0, s * 1.2); ctx.bezierCurveTo(s * 1.4, s * 0.5, s, -s * 0.5, 0, s * 0.3); ctx.fill(); ctx.stroke(); ctx.restore();
      });
      if (k3) {
        k3.set({ stage: stage, p: walkProgress, introT: stageTimer, stopId: curStopId() || '', collected: gifts, pose: pose });
        if (bubbleText) { var hp = k3.headPoint(); drawSpeechBubble(bubbleText, Math.max(100, Math.min(350, hp.x + 4)), Math.max(60, hp.y - 74)); }
      } else if (bubbleText) drawSpeechBubble(bubbleText, charX + 10, charY - 165);
      if (isHolding) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fingerTarget.x, fingerTarget.y, 26, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    }

    function loop(now) {
      if (dead) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      update(dt); render(); raf = requestAnimationFrame(loop);
    }
    last = performance.now(); raf = requestAnimationFrame(loop);
    return { el: el, lock: true, destroy: function () { dead = true; clearInterval(bandTimer); cancelAnimationFrame(raf); if (k3) { try { k3.destroy(); } catch (e) { } k3 = null; } if (ro) ro.disconnect(); else window.removeEventListener('resize', fit); } };
  }

  W.kawaii = { BOUQUETS: BOUQUETS, ANIMALS: ANIMALS, SCENES: SCENES, STOPS: STOPS, DEFAULT_LABELS: DEFAULT_LABELS, normalise: normalise, portrait: portrait };
  W.scenes = W.scenes || {};
  W.scenes.kawaii = create;
})();
