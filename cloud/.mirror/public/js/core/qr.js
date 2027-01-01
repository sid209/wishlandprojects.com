/* ===== qr.js - small self-contained QR Code generator (byte mode, error-correction level M, versions 1-10).
   Handles links up to ~210 characters. W.qr.matrix(text) -> array of rows of booleans; W.qr.draw(canvas, text). ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ECC_PER_BLOCK = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];   // level M, index = version
  var NUM_BLOCKS    = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var na = Math.floor(v / 7) + 2; r -= (25 * na - 10) * na - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v) { return Math.floor(rawModules(v) / 8) - ECC_PER_BLOCK[v] * NUM_BLOCKS[v]; }

  /* Reed-Solomon over GF(256), poly 0x11D */
  function rsMul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
  function rsDivisor(deg) {
    var r = []; for (var i = 0; i < deg - 1; i++) r.push(0); r.push(1);
    var root = 1;
    for (i = 0; i < deg; i++) {
      for (var j = 0; j < r.length; j++) { r[j] = rsMul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      root = rsMul(root, 2);
    }
    return r;
  }
  function rsRemainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= rsMul(c, f); }); });
    return r;
  }

  function alignPositions(v) {
    if (v === 1) return [];
    var na = Math.floor(v / 7) + 2, size = v * 4 + 17, step = Math.floor((v * 8 + na * 3 + 5) / (na * 4 - 4)) * 2, res = [6];
    for (var pos = size - 7; res.length < na; pos -= step) res.splice(1, 0, pos);
    return res;
  }

  function build(text) {
    var bytes = unescape(encodeURIComponent(text)).split('').map(function (c) { return c.charCodeAt(0); });
    var v, capBits;
    for (v = 1; v <= 10; v++) { capBits = dataCodewords(v) * 8; if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= capBits) break; }
    if (v > 10) throw new Error('Link too long for the QR code');
    var bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, capBits - bits.length)); put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < capBits; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var k = 0; k < 8; k++) b = (b << 1) | bits[i + k]; data.push(b); }

    var nb = NUM_BLOCKS[v], ecc = ECC_PER_BLOCK[v], raw = Math.floor(rawModules(v) / 8), shortLen = Math.floor(raw / nb) - ecc, numShort = nb - raw % nb, div = rsDivisor(ecc), blocks = [], pos = 0;
    for (i = 0; i < nb; i++) {
      var len = shortLen + (i < numShort ? 0 : 1), dat = data.slice(pos, pos + len); pos += len;
      var e = rsRemainder(dat, div); if (i < numShort) dat.push(0); blocks.push(dat.concat(e));
    }
    var all = [];
    for (i = 0; i < blocks[0].length; i++) blocks.forEach(function (bl, j) { if (i !== shortLen || j >= numShort) all.push(bl[i]); });

    var size = v * 4 + 17, mod = [], fn = [];
    for (i = 0; i < size; i++) { mod.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
    function setFn(x, y, dark) { mod[y][x] = dark; fn[y][x] = true; }
    for (i = 0; i < size; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
    function finder(cx, cy) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var d2 = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < size && y >= 0 && y < size) setFn(x, y, d2 !== 2 && d2 !== 4); } }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var ap = alignPositions(v);
    ap.forEach(function (ax, ix) { ap.forEach(function (ay, iy) {
      if ((ix === 0 && iy === 0) || (ix === 0 && iy === ap.length - 1) || (ix === ap.length - 1 && iy === 0)) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) setFn(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }); });
    function formatBits(mask) {
      var d = (0 << 3) | mask, r = d; for (var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412, g = function (n) { return ((b >>> n) & 1) !== 0; }, q2;
      for (q2 = 0; q2 <= 5; q2++) setFn(8, q2, g(q2)); setFn(8, 7, g(6)); setFn(8, 8, g(7)); setFn(7, 8, g(8));
      for (q2 = 9; q2 < 15; q2++) setFn(14 - q2, 8, g(q2));
      for (q2 = 0; q2 < 8; q2++) setFn(size - 1 - q2, 8, g(q2));
      for (q2 = 8; q2 < 15; q2++) setFn(8, size - 15 + q2, g(q2));
      setFn(8, size - 8, true);
    }
    formatBits(0);
    if (v >= 7) {
      var rem = v; for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      var vb = (v << 12) | rem;
      for (i = 0; i < 18; i++) { var bit = ((vb >>> i) & 1) !== 0, a = size - 11 + i % 3, bb = Math.floor(i / 3); setFn(a, bb, bit); setFn(bb, a, bit); }
    }
    /* place data bits in the zigzag */
    var bi = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (var j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!fn[y][x] && bi < all.length * 8) { mod[y][x] = ((all[bi >>> 3] >>> (7 - (bi & 7))) & 1) !== 0; bi++; }
      }
    }
    function applyMask(m) {
      for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) {
        var inv; switch (m) {
          case 0: inv = (x + y) % 2 === 0; break; case 1: inv = y % 2 === 0; break; case 2: inv = x % 3 === 0; break; case 3: inv = (x + y) % 3 === 0; break;
          case 4: inv = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break; case 5: inv = x * y % 2 + x * y % 3 === 0; break;
          case 6: inv = (x * y % 2 + x * y % 3) % 2 === 0; break; default: inv = ((x + y) % 2 + x * y % 3) % 2 === 0;
        }
        if (!fn[y][x] && inv) mod[y][x] = !mod[y][x];
      }
    }
    function penalty() {
      var res = 0, x, y, run, col;
      function lines(get) {
        for (var a = 0; a < size; a++) {
          run = 1; col = get(a, 0); var hist = [0, 0, 0, 0, 0, 0, 0];
          for (var b2 = 1; b2 < size; b2++) { var c = get(a, b2); if (c === col) { run++; if (run === 5) res += 3; else if (run > 5) res++; } else { run = 1; col = c; } }
          /* finder-like patterns 1:1:3:1:1 */
          var s = ''; for (b2 = 0; b2 < size; b2++) s += get(a, b2) ? '1' : '0';
          var m1 = s.match(/(?=(0000101110|0111010000))/g); if (m1) res += m1.length * 40; void hist;
        }
      }
      lines(function (a, b2) { return mod[a][b2]; }); lines(function (a, b2) { return mod[b2][a]; });
      for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { var c0 = mod[y][x]; if (c0 === mod[y][x + 1] && c0 === mod[y + 1][x] && c0 === mod[y + 1][x + 1]) res += 3; }
      var dark = 0; mod.forEach(function (r) { r.forEach(function (c) { if (c) dark++; }); });
      res += (Math.ceil(Math.abs(dark * 20 - size * size * 10) / (size * size)) - 1) * 10;
      return res;
    }
    var best = 0, bestP = Infinity;
    for (var m = 0; m < 8; m++) { applyMask(m); formatBits(m); var p = penalty(); if (p < bestP) { bestP = p; best = m; } applyMask(m); }
    applyMask(best); formatBits(best);
    return mod;
  }

  W.qr = {
    matrix: build,
    draw: function (canvas, text, opt) {
      opt = opt || {}; var m = build(text), n = m.length, quiet = 4, px = Math.floor(canvas.width / (n + quiet * 2)) || 1, off = Math.floor((canvas.width - px * n) / 2), ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = opt.color || '#3b2233';
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (m[y][x]) ctx.fillRect(off + x * px, off + y * px, px, px);
    }
  };
})();
