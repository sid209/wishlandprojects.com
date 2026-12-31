/* Realistic art made in code: matchbox, match stick, rocket, night sky, flame, paper. No image files. */
(function () {
  'use strict';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function cnv(w, h, s) { var c = document.createElement('canvas'); c.width = Math.ceil(w * (s || 1)); c.height = Math.ceil(h * (s || 1)); var g = c.getContext('2d'); g.scale(s || 1, s || 1); return [c, g]; }
  function lin(g, x0, y0, x1, y1, stops) { var l = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s, i) { l.addColorStop(i / (stops.length - 1), s); }); return l; }
  function grain(g, x, y, w, h, n, a, b) { for (var i = 0; i < n; i++) { g.fillStyle = Math.random() < .5 ? a : b; g.fillRect(x + Math.random() * w, y + Math.random() * h, rnd(.5, 1.8), rnd(.5, 1.4)); } }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  function matchbox(w, h, year) {                 // image has 10px padding for the shadow
    var a = cnv(w + 20, h + 24, 2), c = a[0], g = a[1]; g.translate(10, 8);
    g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 14; g.shadowOffsetY = 8;
    g.fillStyle = '#5d0712'; rr(g, 0, 0, w, h, 6); g.fill(); g.shadowColor = 'transparent';
    var top = h * .6;
    g.fillStyle = lin(g, 0, 0, w, top, ['#d8172f', '#a50d20', '#c4142a', '#7e0816']); rr(g, 0, 0, w, top, 6); g.fill();
    g.strokeStyle = lin(g, 0, 0, w, top, ['#fff2b0', '#b8862b', '#ffe79a', '#8a5f14']); g.lineWidth = 2; rr(g, 7, 6, w - 14, top - 12, 4); g.stroke();
    g.fillStyle = lin(g, 0, top * .25, 0, top * .75, ['#fff6c4', '#e2ae3f', '#fff0a8']);
    g.beginPath(); for (var j = 0; j < 16; j++) { var an = j / 16 * 6.284, ra = top * (j % 2 ? .08 : .26); g[j ? 'lineTo' : 'moveTo'](w / 2 + Math.cos(an) * ra, top * .5 + Math.sin(an) * ra); } g.fill();
    g.fillStyle = lin(g, 0, top, 0, h, ['#4a2a1a', '#2b170d', '#3b2114']); g.fillRect(0, h * .62, w, h * .3);
    grain(g, 0, h * .62, w, h * .3, w * 9, 'rgba(190,130,90,.55)', 'rgba(10,4,0,.6)');
    g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(2, 1, w - 4, 1.5);
    grain(g, 0, 0, w, top, w * 4, 'rgba(255,255,255,.07)', 'rgba(0,0,0,.12)');
    return c.toDataURL();
  }

  function stick(burnt) {                         // head centre sits at (14,16)
    var a = cnv(62, 116, 3), c = a[0], g = a[1];
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 5; g.shadowOffsetX = 4; g.shadowOffsetY = 4;
    g.translate(14, 16); g.rotate(-Math.atan2(30, 84));
    var L = 89;
    g.fillStyle = lin(g, -4.5, 0, 4.5, 0, ['#f7dcab', '#dcb277', '#9b7141']); g.fillRect(-4.5, 4, 9, L - 4);
    g.shadowColor = 'transparent';
    for (var i = 0; i < 26; i++) { g.strokeStyle = 'rgba(120,80,40,' + rnd(.15, .45) + ')'; g.lineWidth = .5; var x = rnd(-4, 4), y = rnd(8, L - 10); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-.6, .6), y + rnd(6, 20)); g.stroke(); }
    if (burnt) { g.fillStyle = lin(g, 0, 4, 0, 34, ['#120b07', '#2c1a0e', 'rgba(60,35,15,0)']); g.fillRect(-4.5, 4, 9, 30); }
    var hg = g.createRadialGradient(-3, -5, 1, 0, 0, 14);
    (burnt ? ['#6b625c', '#231c18', '#0a0706'] : ['#ff8a7a', '#b8122a', '#4d030d']).forEach(function (s, i) { hg.addColorStop(i / 2, s); });
    g.fillStyle = hg; g.beginPath(); g.ellipse(0, 0, 8, 12.5, 0, 0, 6.284); g.fill();
    for (i = 0; i < 70; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,190,170,.25)' : 'rgba(0,0,0,.35)'; var q = rnd(0, 6.284), r = Math.sqrt(Math.random()); g.fillRect(Math.cos(q) * 7 * r, Math.sin(q) * 11 * r, 1, 1); }
    return c.toDataURL();
  }

  function rocket() {                             // Diwali rocket: 120 x 320, nozzle at (60,200)
    var a = cnv(120, 320, 3), c = a[0], g = a[1];
    var gold = lin(g, 34, 0, 86, 0, ['#6b4708', '#f4c851', '#fff3b8', '#d49a26', '#5c3d06']);
    var green = lin(g, 34, 0, 86, 0, ['#1d2c06', '#6f8f1c', '#a8c63e', '#557214', '#172204']);
    var red = lin(g, 26, 0, 94, 0, ['#8e0b10', '#ff4a38', '#ff6a4a', '#c40f18', '#6d050b']);
    /* candy-striped stick */
    g.save(); g.beginPath(); g.rect(43, 196, 8, 122); g.clip(); g.fillStyle = '#f7f1e6'; g.fillRect(43, 196, 8, 122);
    for (var y = 190; y < 330; y += 14) { g.fillStyle = (y / 14 | 0) % 2 ? '#d0202c' : '#3f8fd0'; g.beginPath(); g.moveTo(43, y + 7); g.lineTo(51, y); g.lineTo(51, y + 5); g.lineTo(43, y + 12); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(48.5, 196, 2.5, 122); g.restore();
    /* tube */
    g.fillStyle = green; rr(g, 34, 76, 52, 124, 4); g.fill();
    function band(y, h) { g.fillStyle = gold; g.fillRect(34, y, 52, h); }
    band(80, 9); band(94, 4); band(178, 4); band(187, 10);
    g.fillStyle = 'rgba(70,40,0,.65)'; for (var x = 38; x < 84; x += 7) { g.beginPath(); g.arc(x, 84.5, 1.6, 0, 6.284); g.arc(x, 192, 1.6, 0, 6.284); g.fill(); }
    g.lineWidth = 3.2; g.strokeStyle = lin(g, 34, 0, 86, 0, ['#5c060a', '#e0252b', '#ff6b55', '#b00f17', '#4a0306']);
    for (y = 108; y <= 170; y += 12) { g.beginPath(); for (x = 34; x <= 86; x += 2) g[x > 34 ? 'lineTo' : 'moveTo'](x, y + Math.sin((x - 34) / 13 * 6.284) * 3.2); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(48, 78, 4, 120);
    /* cone */
    g.fillStyle = red; g.beginPath(); g.moveTo(60, 6); g.lineTo(95, 76); g.quadraticCurveTo(60, 88, 25, 76); g.closePath(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.moveTo(60, 6); g.lineTo(95, 76); g.quadraticCurveTo(80, 81, 70, 82); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,210,190,.55)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(60, 8); g.lineTo(38, 74); g.stroke();
    return c;
  }

  function sky(w, h, city, water, clear) {   // clear = buildings only
    var a = cnv(w, h, 1.5), c = a[0], g = a[1], base = water ? h * .8 : h;
    g.fillStyle = lin(g, 0, 0, 0, base, ['#01020a', '#08102e', '#1b2353', '#4a3158']); if (!clear) g.fillRect(0, 0, w, h);
    for (var i = 0; i < (clear ? 0 : w * h / 900); i++) { var y = Math.random() * base * .8; g.fillStyle = 'rgba(255,255,255,' + rnd(.15, .9) * (1 - y / base) + ')'; g.fillRect(Math.random() * w, y, rnd(.4, 1.5), rnd(.4, 1.5)); }
    if (!city) return c.toDataURL();
    [[.2, '#161a3c', .35], [.14, '#090b1c', .75]].forEach(function (L) {
      for (var x = -10; x < w;) {
        var bw = rnd(24, 62), bh = rnd(h * .04, h * L[0]);
        g.fillStyle = L[1]; g.fillRect(x, base - bh, bw, bh);
        if (Math.random() < .25) g.fillRect(x + bw / 2 - 1, base - bh - 14, 2, 14);
        for (var wy = base - bh + 6; wy < base - 5; wy += 8) for (var wx = x + 4; wx < x + bw - 5; wx += 7)
          if (Math.random() < .28) { g.fillStyle = 'rgba(255,' + (rnd(180, 235) | 0) + ',' + (rnd(110, 190) | 0) + ',' + L[2] * rnd(.5, 1) + ')'; g.fillRect(wx, wy, 3, 4); }
        x += bw + rnd(0, 4);
      }
    });
    if (water) {
      g.fillStyle = lin(g, 0, base, 0, h, ['#141a3f', '#02030b']); g.fillRect(0, base, w, h - base);
      for (i = 0; i < 520; i++) { var yy = rnd(base, h); g.fillStyle = 'rgba(255,' + (rnd(150, 230) | 0) + ',120,' + rnd(.05, .45) * (1 - (yy - base) / (h - base)) + ')'; g.fillRect(rnd(0, w), yy, rnd(4, 22), 1.2); }
    }
    return c.toDataURL();
  }

  /* ----- soft sprites + flame (drawn every frame) ----- */
  var cache = {};
  function sprite(col) {
    if (cache[col]) return cache[col];
    var a = cnv(64, 64), g = a[1], r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(' + col + ',1)'); r.addColorStop(.35, 'rgba(' + col + ',.5)'); r.addColorStop(1, 'rgba(' + col + ',0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return (cache[col] = a[0]);
  }
  function tongue(g, w, h, sway, stops) {
    g.fillStyle = lin(g, 0, 6, 0, -h, stops);
    g.beginPath(); g.moveTo(0, 6);
    g.bezierCurveTo(w, 6, w * .95, -h * .32, w * .35 + sway * .4, -h * .62);
    g.quadraticCurveTo(sway * .8, -h * .8, sway, -h);
    g.quadraticCurveTo(sway * .2 - w * .15, -h * .72, -w * .45 + sway * .3, -h * .55);
    g.bezierCurveTo(-w * 1.05, -h * .28, -w, 6, 0, 6); g.fill();
  }
  function flame(g, x, y, k, t) {
    var f = Math.sin(t * .017) * .5 + Math.sin(t * .041 + 2) * .3 + rnd(-.2, .2), h = 46 * k * (1 + f * .14), sway = f * 6 * k;
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y);
    g.globalAlpha = .3 + f * .04; g.drawImage(sprite('255,120,30'), -70 * k, -90 * k, 140 * k, 140 * k);
    g.globalAlpha = .9; tongue(g, 13 * k, h, sway, ['rgba(255,110,10,.2)', 'rgba(255,130,20,.95)', 'rgba(255,70,0,0)']);
    tongue(g, 8 * k, h * .68, sway * .6, ['rgba(255,210,90,.4)', 'rgba(255,225,120,1)', 'rgba(255,150,30,0)']);
    tongue(g, 4.5 * k, h * .4, sway * .3, ['rgba(255,255,220,.6)', 'rgba(255,255,240,1)', 'rgba(255,230,150,0)']);
    g.globalAlpha = .75; g.drawImage(sprite('60,120,255'), -12 * k, -4 * k, 24 * k, 14 * k);
    g.restore();
  }

  /* ----- value noise used by the paper and its burn edge ----- */
  function noiseField(w, h) {
    var out = new Float32Array(w * h);
    [[46, .55], [19, .3], [7, .15]].forEach(function (o) {
      var s = o[0], gw = Math.ceil(w / s) + 2, gh = Math.ceil(h / s) + 2, v = [];
      for (var i = 0; i < gw * gh; i++) v.push(Math.random());
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var fx = x / s, fy = y / s, ix = fx | 0, iy = fy | 0, tx = fx - ix, ty = fy - iy; tx *= tx * (3 - 2 * tx); ty *= ty * (3 - 2 * ty);
        var a = v[iy * gw + ix], b = v[iy * gw + ix + 1], c = v[(iy + 1) * gw + ix], d = v[(iy + 1) * gw + ix + 1];
        out[y * w + x] += o[1] * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    });
    return out;
  }
  function paper(g, w, h) {
    g.fillStyle = lin(g, 0, 0, w, h, ['#c9a877', '#b8935f', '#caa978', '#a98352']); g.fillRect(0, 0, w, h);
    var n = noiseField(w, h), im = g.getImageData(0, 0, w, h), p = im.data;
    for (var i = 0; i < n.length; i++) { var d = (n[i] - .5) * 46 + (Math.random() - .5) * 20; p[i * 4] += d; p[i * 4 + 1] += d; p[i * 4 + 2] += d * .8; }
    g.putImageData(im, 0, 0);
    for (i = 0; i < w * h / 260; i++) { g.strokeStyle = Math.random() < .5 ? 'rgba(80,50,20,.22)' : 'rgba(255,240,210,.25)'; g.lineWidth = .6; var x = rnd(0, w), y = rnd(0, h); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + rnd(-6, 6), y + rnd(-6, 6), x + rnd(-10, 10), y + rnd(-10, 10)); g.stroke(); }
    for (i = 0; i < 4; i++) { x = rnd(0, w); y = rnd(0, h); var q = rnd(0, 3.14), dx = Math.cos(q) * w, dy = Math.sin(q) * w;
      [['rgba(255,245,220,.28)', 0], ['rgba(70,40,10,.2)', 1.5]].forEach(function (s) { g.strokeStyle = s[0]; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - dx, y - dy + s[1]); g.lineTo(x + dx, y + dy + s[1]); g.stroke(); }); }
    var v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .3, w / 2, h / 2, Math.max(w, h) * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(50,25,0,.4)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
    var s = Math.min(w, h), R = Math.min(30, s * .17);
    var wax = g.createRadialGradient(w / 2 - R * .4, h * .5 - R * .4, 2, w / 2, h * .5, R); wax.addColorStop(0, '#e2485a'); wax.addColorStop(1, '#6e0a17');
    g.fillStyle = wax; g.beginPath(); for (i = 0; i <= 24; i++) { var an = i / 24 * 6.284, r = R * rnd(.92, 1.08); g[i ? 'lineTo' : 'moveTo'](w / 2 + Math.cos(an) * r, h * .5 + Math.sin(an) * r); } g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f7b6bd'; g.font = R + 'px serif'; g.fillText('♥', w / 2, h * .5 + 1);
  }

  window.NYArt = { matchbox: matchbox, stick: stick, rocket: rocket, sky: sky, sprite: sprite, flame: flame, noiseField: noiseField, paper: paper };
})();
