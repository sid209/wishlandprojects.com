/* Midnight show: city over a river, golden clock, glowing greeting, heart, fountains, crowd. */
(function () {
  'use strict';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function cnv(w, h) { var c = document.createElement('canvas'); c.width = Math.ceil(w * 2); c.height = Math.ceil(h * 2); var g = c.getContext('2d'); g.scale(2, 2); return { c: c, g: g, w: w, h: h }; }

  function city(W, H) {
    var k = cnv(W, H), g = k.g, water = H * .7;
    var sky = g.createLinearGradient(0, 0, 0, water); sky.addColorStop(0, '#03040a'); sky.addColorStop(.7, '#10121f'); sky.addColorStop(1, '#2b2530'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    for (var i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,' + rnd(.1, .5) + ')'; g.fillRect(rnd(0, W), rnd(0, water * .7), 1, 1); }
    for (var x = 0; x < W;) {
      var bw = rnd(8, 22), tall = Math.random() < .1, bh = tall ? rnd(H * .08, H * .12) : rnd(H * .018, H * .055);
      g.fillStyle = '#0b0d17'; g.fillRect(x, water - bh, bw, bh);
      for (var y = water - bh + 3; y < water - 2; y += 4) for (var wx = x + 2; wx < x + bw - 2; wx += 4)
        if (Math.random() < (tall ? .7 : .4)) { g.fillStyle = Math.random() < .75 ? 'rgba(255,205,130,.9)' : 'rgba(200,225,255,.85)'; g.fillRect(wx, y, 1.6, 2); }
      x += bw + rnd(0, 3);
    }
    g.fillStyle = 'rgba(255,190,90,.9)'; for (x = 0; x < W; x += 9) g.fillRect(x, water - 3, 3, 2);
    var w = g.createLinearGradient(0, water, 0, H); w.addColorStop(0, '#1c1a22'); w.addColorStop(1, '#030308'); g.fillStyle = w; g.fillRect(0, water, W, H - water);
    for (i = 0; i < 900; i++) { var yy = water + Math.pow(Math.random(), 1.4) * (H - water), f = 1 - (yy - water) / (H - water); g.fillStyle = 'rgba(255,' + (rnd(170, 225) | 0) + ',' + (rnd(90, 190) | 0) + ',' + rnd(.05, .5) * f + ')'; g.fillRect(rnd(0, W), yy, rnd(3, 16), 1); }
    return k.c.toDataURL();
  }

  function crowd(W, H) {
    var k = cnv(W, H), g = k.g;
    [[H * .5, '#14100f', 24], [H * .7, '#0a0808', 16], [H * .9, '#030203', 11]].forEach(function (row, r) {
      for (var i = 0; i < row[2]; i++) {
        var x = (i + rnd(.1, .9)) * W / row[2], y = row[0] + rnd(-8, 8), s = 9 + r * 4;
        g.fillStyle = row[1];
        g.beginPath(); g.arc(x, y, s * .75, 0, 6.284); g.fill();
        g.beginPath(); g.ellipse(x, y + s * 2, s * 1.4, s * 1.7, 0, 0, 6.284); g.fill();
        if (Math.random() < .42) {
          var px = x + rnd(-16, 16), py = y - rnd(18, 34), pw = 8 + r * 2.5, ph = pw * 1.8;
          g.strokeStyle = row[1]; g.lineWidth = 3 + r; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + s); g.lineTo(px, py + ph); g.stroke();
          g.fillStyle = '#000'; g.fillRect(px - pw / 2 - 1.5, py - 1.5, pw + 3, ph + 3);
          var sc = g.createRadialGradient(px, py + ph * .35, 0, px, py + ph * .5, ph * .7); sc.addColorStop(0, '#fff0c0'); sc.addColorStop(.3, '#b9863a'); sc.addColorStop(1, '#171b2c'); g.fillStyle = sc; g.fillRect(px - pw / 2, py, pw, ph);
        }
      }
    });
    return k.c.toDataURL();
  }

  function clockFace(R) {
    var k = cnv(R * 2.4, R * 2.4), g = k.g; g.translate(R * 1.2, R * 1.2);
    g.strokeStyle = g.fillStyle = '#ffe2a0'; g.shadowColor = '#ffab30'; g.shadowBlur = 16;
    [[1, 3], [.93, 1], [.68, 2]].forEach(function (c) { g.lineWidth = c[1]; g.beginPath(); g.arc(0, 0, R * c[0], 0, 6.284); g.stroke(); });
    for (var i = 0; i < 60; i++) { var a = i / 60 * 6.284; g.lineWidth = i % 5 ? 1 : 2.5; g.beginPath(); g.moveTo(Math.cos(a) * R * .93, Math.sin(a) * R * .93); g.lineTo(Math.cos(a) * R, Math.sin(a) * R); g.stroke(); }
    g.font = Math.round(R * .15) + 'px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach(function (n, i) { g.save(); g.rotate(i / 12 * 6.284); g.fillText(n, 0, -R * .805); g.restore(); });
    return k;
  }

  /* Split a custom show title into two lines (e.g. "Happy New Year" -> HAPPY / NEW YEAR). */
  function titleLines(t) {
    t = String(t || '').replace(/\s+/g, ' ').trim().toUpperCase();
    if (!t) return ['HAPPY', 'NEW YEAR'];
    var w = t.split(' ');
    if (w.length === 1) return [w[0], ''];
    if (w.length === 2) return w;
    var a = [w[0]], b = w.slice(1);
    /* keep the two lines roughly balanced */
    while (b.length > 1 && a.join(' ').length < b.join(' ').length) a.push(b.shift());
    return [a.join(' '), b.join(' ')];
  }
  function neon(W, year, title) {
    var fs = Math.min(50, W * .13), k = cnv(W, fs * 4.2), g = k.g, TL = titleLines(title);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    [TL[0] ? [TL[0], fs, fs * .8] : null, TL[1] ? [TL[1], fs, TL[0] ? fs * 1.95 : fs * .8] : null, [year, fs * 1.4, TL[1] ? fs * 3.35 : fs * 1.95]].filter(Boolean).forEach(function (L) {
      L = L.slice();
      g.font = '900 ' + L[1] + 'px Arial, Helvetica, sans-serif';
      while (g.measureText(L[0]).width > W * .9 && L[1] > 12) { L[1] -= 2; g.font = '900 ' + L[1] + 'px Arial, Helvetica, sans-serif'; }
      g.shadowColor = '#ff9d1c'; g.shadowBlur = 24; g.strokeStyle = '#ffb84a'; g.lineWidth = 5; g.strokeText(L[0], W / 2, L[2]);
      g.shadowBlur = 8; g.strokeStyle = '#fff6d8'; g.lineWidth = 2; g.strokeText(L[0], W / 2, L[2]);
      g.shadowBlur = 0; g.fillStyle = 'rgba(60,30,0,.55)'; g.fillText(L[0], W / 2, L[2]);
    });
    /* bright points on the letters, used for twinkling */
    var d = g.getImageData(0, 0, k.c.width, k.c.height).data, pts = [];
    for (var y = 0; y < k.c.height; y += 5) for (var x = 0; x < k.c.width; x += 5) { var q = (y * k.c.width + x) * 4; if (d[q] > 230 && d[q + 1] > 220 && d[q + 3] > 200) pts.push([x / 2, y / 2]); }
    k.pts = pts; return k;
  }

  function create(o) {                 // o: {w, h, year, name, title, add, sprite, sound}
    var W = o.w, H = o.h, S = o.sound, cy = H * .3, R = Math.min(W * .4, H * .21);
    var face = clockFace(R), text = neon(W, o.year, o.title), t = 0, nextBurst = 0, fount = 0, lastTick = -1, struck = false, rang = false, hearted = false, heart = [];
    for (var i = 0; i < 110; i++) {
      var a = i / 110 * 6.284, s = Math.min(W * .0285, H * .017);
      heart.push([W / 2 + 16 * Math.pow(Math.sin(a), 3) * s, cy - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s]);
    }
    /* long golden chrysanthemum */
    function burst(x, y, n, speed, rgb, col) {
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.284 + rnd(-.04, .04), v = speed * (i % 3 ? rnd(.85, 1) : rnd(.4, .65)), life = rnd(70, 105);
        o.add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: col, t: life, max: life, g: .028, r: rnd(1, 2), trail: 7, twinkle: i % 5 === 0 });
      }
      o.add({ flash: rgb, x: x, y: y, vx: 0, vy: 0, g: 0, t: 26, max: 26 });
    }
    function boom(x, vol) { S.play('boom', vol, { echo: .6, pan: (x / W * 2 - 1) * .7, rate: rnd(.85, 1.15) }); S.play('sparkle', vol * .35, { delay: .3, echo: .4 }); }
    function glow(cx, x, y, r, rgb, al) { cx.globalAlpha = al; cx.drawImage(o.sprite(rgb), x - r, y - r, r * 2, r * 2); }

    function draw(cx, dt) {
      var was = t; t += dt;
      var at = function (n) { return was < n && t >= n; };
      if (was === 0) { burst(W / 2, cy, 190, 8.5, '255,190,80', '#ffd98a'); boom(W / 2, .9); }
      /* fountains on the water */
      fount += dt;
      if (t > 40 && t < 1500 && fount > 1) {
        fount = 0;
        [.5, .14, .86].forEach(function (fx, j) {
          if (j && t < 260) return;
          for (var n = 0; n < (j ? 2 : 4); n++) { var an = rnd(-.55, .55), v = rnd(3.5, j ? 5 : 6.5), life = rnd(30, 48); o.add({ x: W * fx, y: H * .7, vx: Math.sin(an) * v, vy: -Math.cos(an) * v, c: '#ffe3a8', t: life, max: life, g: .12, r: rnd(.7, 1.5), trail: 3 }); }
        });
      }
      cx.save(); cx.globalCompositeOperation = 'lighter';
      glow(cx, W * .5, H * .72, W * .45, '255,170,60', t > 40 ? .22 + Math.random() * .06 : 0);
      /* clock: five to twelve, hands run up to midnight */
      if (t > 50 && t < 300) {
        var al = Math.min(1, (t - 50) / 40) * Math.min(1, (300 - t) / 30), p = Math.min(1, (t - 80) / 170); p = Math.max(0, p);
        cx.globalAlpha = al; cx.drawImage(face.c, W / 2 - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4);
        var mins = 55 + 5 * (1 - Math.pow(1 - p, 2)), tick = Math.floor(mins);
        if (tick !== lastTick && t > 80) { lastTick = tick; S.play('key', .5, { rate: .55, echo: .4 }); }
        cx.strokeStyle = '#fff0c0'; cx.lineCap = 'round'; cx.shadowColor = '#ffab30'; cx.shadowBlur = 12;
        [[mins / 60 * 6.284, R * .84, 4], [(11 + mins / 60) / 12 * 6.284, R * .5, 7]].forEach(function (h) { cx.lineWidth = h[2]; cx.beginPath(); cx.moveTo(W / 2, cy); cx.lineTo(W / 2 + Math.sin(h[0]) * h[1], cy - Math.cos(h[0]) * h[1]); cx.stroke(); });
        cx.shadowBlur = 0;
      }
      if (at(265)) { struck = true; burst(W / 2, cy, 220, 9.5, '255,200,90', '#ffe7a8'); burst(W * .18, cy + R * .8, 80, 4.5, '255,190,80', '#ffd98a'); burst(W * .82, cy + R * .8, 80, 4.5, '255,190,80', '#ffd98a'); boom(W / 2, 1); S.play('party', .3, { delay: .4, echo: .5 }); }
      if (at(400)) { hearted = true; boom(W / 2, .7); }
      if (hearted && t < 800) {                         // red heart of lights
        var ha = Math.min(1, (t - 400) / 35) * Math.min(1, (800 - t) / 80), grow = 1 - Math.pow(1 - Math.min(1, (t - 400) / 45), 3);
        heart.forEach(function (h, i) {
          var x = W / 2 + (h[0] - W / 2) * grow, y = cy + (h[1] - cy) * grow + Math.sin(t * .03 + i) * 1.2;
          glow(cx, x, y, 7 + Math.random() * 3, '255,50,80', ha); glow(cx, x, y, 2.5, '255,215,220', ha);
        });
      }
      if (t > 290) {                                     // the greeting
        var ta = Math.min(1, (t - 290) / 50), sc = 1 + .25 * Math.pow(1 - ta, 2), ty = cy - text.h * .5;
        cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = ta;
        cx.drawImage(text.c, W / 2 - W * sc / 2, ty + text.h / 2 * (1 - sc), W * sc, text.h * sc);
        cx.globalCompositeOperation = 'lighter';
        for (var n = 0; n < 16 && text.pts.length; n++) { var q = text.pts[Math.random() * text.pts.length | 0]; glow(cx, q[0], ty + q[1], rnd(2, 6), '255,240,200', ta * rnd(.4, 1)); }
      }
      if (o.name && t > 430) {
        cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = Math.min(1, (t - 430) / 60);
        cx.font = 'italic 30px Georgia, serif'; cx.textAlign = 'center'; cx.fillStyle = '#fff1cc'; cx.shadowColor = '#000'; cx.shadowBlur = 8; cx.fillText(o.name, W / 2, H * .595); cx.shadowBlur = 0;
      }
      cx.restore();
      if (struck && t > nextBurst && t < 1500) {
        nextBurst = t + rnd(34, 60);
        var bx = rnd(.08, .92) * W; burst(bx, rnd(.08, .42) * H, t < 800 ? 90 : 120, rnd(4, 6.5), '255,190,80', '#ffd98a'); boom(bx, .35);
      }
      return t > 470;
    }
    return { draw: draw, tap: function (x, y) { burst(x, y, 90, 5, '255,190,80', '#ffd98a'); boom(x, .5); } };
  }

  window.NYShow = { city: city, crowd: crowd, create: create };
})();
