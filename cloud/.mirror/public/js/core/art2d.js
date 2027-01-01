/* ===== art2d.js - v7.3 high-quality 2D illustrations (home template cards, theme icons, featured icons)
   Loads right after art.js and REPLACES the flat art of: cake, bear, tree, diya, fireworks, book, jar, playheart, frames, envelope
   and adds: cakeCard, bearCard, catCard, diyaCard, themeIcon(key). Same signatures as before (cake(candles), bear(text)). ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var A = W.art; if (!A) return;
  var q = 0; function gid() { return 'z' + (++q); }
  function stops(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join(''); }
  function LG(id, a, x1, y1, x2, y2) { return '<linearGradient id="' + id + '" x1="' + (x1 || 0) + '" y1="' + (y1 || 0) + '" x2="' + (x2 == null ? 0 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '">' + stops(a) + '</linearGradient>'; }
  function RG(id, a, cx, cy, r) { return '<radialGradient id="' + id + '" cx="' + (cx == null ? .5 : cx) + '" cy="' + (cy == null ? .5 : cy) + '" r="' + (r || .5) + '">' + stops(a) + '</radialGradient>'; }
  function svg(vb, inner, defs, cls) { return '<svg viewBox="' + vb + '" class="art' + (cls ? ' ' + cls : '') + '" xmlns="http://www.w3.org/2000/svg"><defs>' + (defs || '') + '</defs>' + inner + '</svg>'; }
  function spark(x, y, s, f, o) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-5Q.8-.8 5 0 .8.8 0 5-.8.8-5 0-.8-.8 0-5z" fill="' + (f || '#fff') + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  var HP = 'M50 87C12 58 2 33 19 15 31 3 46 9 50 22 54 9 69 3 81 15 98 33 88 58 50 87z';
  function miniHeart(x, y, s, f, r) { return '<path transform="translate(' + (x - 50 * s) + ' ' + (y - 46 * s) + ') rotate(' + (r || 0) + ' ' + (50 * s) + ' ' + (46 * s) + ') scale(' + s + ')" d="' + HP + '" fill="' + f + '"/>'; }
  function rose(x, y, r, c1, c2, c3) {
    var g = gid();
    return '<defs>' + RG(g, [[0, c1], [.6, c2], [1, c3]], .4, .35, .8) + '</defs><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + g + ')" stroke="' + c3 + '" stroke-width=".7"/>' +
      '<path d="M' + (x - r * .62) + ' ' + (y - r * .05) + 'a' + (r * .62) + ' ' + (r * .62) + ' 0 0 1 ' + (r * 1.24) + ' 0M' + (x - r * .42) + ' ' + (y + r * .2) + 'a' + (r * .45) + ' ' + (r * .45) + ' 0 1 0 ' + (r * .84) + ' -' + (r * .12) + 'M' + (x - r * .18) + ' ' + y + 'a' + (r * .2) + ' ' + (r * .2) + ' 0 1 1 ' + (r * .36) + ' ' + (r * .05) + '" stroke="' + c3 + '" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".75"/>' +
      '<ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .5) + '" rx="' + (r * .28) + '" ry="' + (r * .13) + '" transform="rotate(-35 ' + (x - r * .35) + ' ' + (y - r * .5) + ')" fill="#fff" opacity=".5"/>';
  }
  function leaf(x, y, rot, s, c) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')" d="M0 0C4-7 12-7 16 0 12 7 4 7 0 0z" fill="' + (c || '#4aa356') + '" stroke="#2f7a3c" stroke-width=".7"/>'; }
  /* square card wrapper: soft gradient background + inner art placed with translate/scale */
  function card(c1, c2, body, defs, glow) {
    var g = gid(), r = gid();
    return svg('0 0 120 120', '<rect width="120" height="120" rx="12" fill="url(#' + g + ')"/>' + (glow ? '<circle cx="60" cy="56" r="52" fill="url(#' + r + ')"/>' : '') + body,
      LG(g, [[0, c1], [1, c2]], 0, 0, 0, 1) + RG(r, [[0, glow || '#fff', .75], [1, glow || '#fff', 0]]) + (defs || ''), 'card-art');
  }

  /* ================= CAKE (pink drip cake, twisted candles, roses) ================= */
  function cakeInner(cn) {
    var n = Math.max(1, Math.min(7, cn || 3)), sp = n > 5 ? 10 : n > 3 ? 14 : 17, bd = gid(), pl = gid(), dr = gid(), cr = gid(), cd = gid(), fl = gid(), gl = gid(), rs = gid(), tp = gid();
    var defs = LG(bd, [[0, '#ee8fb1'], [.3, '#ffc6d9'], [.62, '#ffb4cd'], [1, '#df789c']], 0, 0, 1, 0) + LG(pl, [[0, '#d6d1e4'], [.5, '#ffffff'], [1, '#cbc5dc']], 0, 0, 1, 0) +
      LG(dr, [[0, '#ea4f8a'], [1, '#b02a5e']]) + RG(cr, [[0, '#ffffff'], [1, '#f1d9bd']], .35, .3, .85) + LG(cd, [[0, '#ffa9c6'], [1, '#ff7aa1']], 0, 0, 1, 0) +
      LG(fl, [[0, '#ff9a5c'], [.55, '#ffc46a'], [1, '#ffe9a0']]) + RG(gl, [[0, '#fff1a6', .9], [1, '#ffd98a', 0]]) + RG(rs, [[0, '#ff93b5'], [1, '#d8366f']], .4, .35, .85) + LG(tp, [[0, '#fff3f6'], [1, '#ffdce8']]);
    var b = '<ellipse cx="70" cy="121" rx="60" ry="6" fill="#4a1d3a" opacity=".16"/>' +
      '<ellipse cx="70" cy="109" rx="65" ry="12" fill="url(#' + pl + ')" stroke="#cfc8de" stroke-width="1"/><ellipse cx="70" cy="107" rx="57" ry="9" fill="#fff" opacity=".85"/>' +
      '<path d="M22 68V104C22 109 44 113 70 113S118 109 118 104V68Z" fill="url(#' + bd + ')"/><path d="M30 76v26" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/><path d="M112 78v22" stroke="#a83a68" stroke-opacity=".18" stroke-width="5" stroke-linecap="round"/>';
    var d = 'M22 74H118V82', xs = [[112, 12], [100, 24], [88, 13], [76, 27], [62, 11], [50, 22], [38, 12], [28, 20]];
    xs.forEach(function (p) { d += 'H' + (p[0] + 4) + 'V' + (82 + p[1] - 4) + 'a4 4 0 0 1 -8 0V82'; });
    d += 'H22Z';
    b += '<path d="' + d + '" fill="url(#' + dr + ')"/><path d="M30 86v8M64 86v7M102 88v8" stroke="#fff" stroke-opacity=".38" stroke-width="1.6" stroke-linecap="round"/>' +
      [[34, 98], [60, 104], [86, 100], [108, 96]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.1" fill="#f6c95e"/><circle cx="' + (p[0] - .6) + '" cy="' + (p[1] - .7) + '" r=".7" fill="#fff6c8"/>'; }).join('') +
      '<ellipse cx="70" cy="68" rx="48" ry="10" fill="url(#' + tp + ')"/>';
    for (var a = 200; a <= 340; a += 20) { var r = a * Math.PI / 180; b += '<circle cx="' + (70 + 44 * Math.cos(r)).toFixed(1) + '" cy="' + (68 + 8 * Math.sin(r)).toFixed(1) + '" r="5" fill="url(#' + cr + ')" stroke="#ecd2b2" stroke-width=".6"/>'; }
    for (var i = 1; i <= n; i++) {
      var x = 70 + (i - (n + 1) / 2) * sp;
      b += '<g><ellipse cx="' + x + '" cy="66.5" rx="5" ry="1.8" fill="#8a2a55" opacity=".25"/><rect x="' + (x - 2.8) + '" y="38" width="5.6" height="28" rx="2.8" fill="url(#' + cd + ')"/>' +
        [42, 48, 54, 60].map(function (yy) { return '<path d="M' + (x - 2.8) + ' ' + (yy + 3) + 'L' + (x + 2.8) + ' ' + (yy - 1.4) + '" stroke="#fff" stroke-width="1.7" opacity=".8"/>'; }).join('') +
        '<path d="M' + (x - 1.3) + ' 40v24" stroke="#fff" stroke-width="1" opacity=".45" stroke-linecap="round"/><path d="M' + x + ' 38v-3" stroke="#5b3a2a" stroke-width="1.2" stroke-linecap="round"/>' +
        '<g class="flame"><circle cx="' + x + '" cy="28" r="13" fill="url(#' + gl + ')"/>' +
        '<path d="M' + x + ' 14C' + (x + 1.5) + ' 22 ' + (x + 5.2) + ' 26 ' + (x + 5.2) + ' 31.5A5.2 5.2 0 0 1 ' + (x - 5.2) + ' 31.5C' + (x - 5.2) + ' 26 ' + (x - 1.5) + ' 22 ' + x + ' 14Z" fill="url(#' + fl + ')"/>' +
        '<path d="M' + x + ' 24C' + (x + 1) + ' 28 ' + (x + 3) + ' 29.5 ' + (x + 3) + ' 32.5A3 3 0 0 1 ' + (x - 3) + ' 32.5C' + (x - 3) + ' 29.5 ' + (x - 1) + ' 28 ' + x + ' 24Z" fill="#fff8d2"/></g></g>';
    }
    [[44, 66, 6.4], [96, 66, 6.4], [70, 71, 5]].forEach(function (p) { if (p[0] === 70 && n % 2) return; b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="url(#' + rs + ')" stroke="#c42b66" stroke-width=".6"/><path d="M' + (p[0] - 3) + ' ' + p[1] + 'a3 3 0 1 1 3 3M' + (p[0] - 1) + ' ' + (p[1] - 1.4) + 'a1.6 1.6 0 1 1 1.6 1.6" stroke="#b02458" stroke-width=".8" fill="none" opacity=".7" stroke-linecap="round"/>' + leaf(p[0] + (p[0] < 70 ? -9 : 5), p[1] + 2, p[0] < 70 ? 200 : -20, .45, '#6fbf6a'); });
    for (a = 12; a <= 168; a += 17) { r = a * Math.PI / 180; var rx = 70 + 45 * Math.cos(r), ry = 69 + 9.6 * Math.sin(r); b += '<circle cx="' + rx.toFixed(1) + '" cy="' + ry.toFixed(1) + '" r="6.6" fill="url(#' + cr + ')" stroke="#ecd2b2" stroke-width=".7"/><path d="M' + (rx - 3.2).toFixed(1) + ' ' + (ry + .5).toFixed(1) + 'q3.2-4.4 6.4 0M' + (rx - 1.8).toFixed(1) + ' ' + (ry - 1.4).toFixed(1) + 'q1.8-2 3.6 0" stroke="#e2c39d" stroke-width=".9" fill="none" stroke-linecap="round"/>'; }
    b += [[11, 36, 1.6], [128, 44, 2], [22, 18, 1.4], [120, 16, 1.7], [7, 80, 1.5], [133, 84, 1.7]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ff8fb3" opacity=".75"/>'; }).join('') + miniHeart(15, 56, .12, '#ff7fa6') + miniHeart(126, 64, .1, '#ff7fa6') + spark(130, 26, 1.1, '#ffd36e') + spark(8, 24, .9, '#ffd36e');
    [[16, 112], [124, 112], [34, 119], [108, 119], [54, 121], [90, 121]].forEach(function (p, i) { b += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.2" ry="1.3" transform="rotate(' + (i * 40) + ' ' + p[0] + ' ' + p[1] + ')" fill="#e95c8e"/>'; });
    return { d: defs, b: b };
  }
  function cake(cn) { var o = cakeInner(cn); return svg('0 0 140 130', o.b, o.d); }
  function cakeCard() { var o = cakeInner(3); return card('#fff6ef', '#ffd6e5', '<g transform="translate(6 14) scale(.77)">' + o.b + '</g>', o.d, '#fff1a8'); }

  /* ================= BEAR holding a heart ================= */
  function bearText(t) {
    var w = String(t).split(' '), mid = Math.ceil(w.length / 2), a = w.slice(0, mid).join(' '), b = w.slice(mid).join(' ');
    var fs = Math.max(9, Math.min(14, 120 / Math.max(a.length, b.length, 1)));
    return '<text text-anchor="middle" font-family="Great Vibes,Brush Script MT,cursive" font-size="' + fs + '" fill="#fff" transform="rotate(-8) translate(0 -2)"><tspan x="0">' + W.esc(a) + '</tspan>' + (b ? '<tspan x="0" dy="' + (fs + 1) + '">' + W.esc(b) + '</tspan>' : '') + '</text>';
  }
  function bearInner(text, roses) {
    var f = gid(), h = gid(), ar = gid(), defs = RG(f, [[0, '#fff2d6'], [.55, '#f6d6a4'], [1, '#e0ad78']], .38, .3, .85) + RG(h, [[0, '#ff8294'], [.45, '#e5243f'], [1, '#a30f26']], .35, .3, .85) + LG(ar, [[0, '#f9dcae'], [1, '#e8b985']], 0, 0, 1, 0);
    var ol = ' stroke="#d9a76c" stroke-width="1.2"';
    var b = '<ellipse cx="75" cy="164" rx="56" ry="6" fill="#6b2a3a" opacity=".16"/>';
    if (roses !== false) b += leaf(8, 150, -30, 1, '#79b46c') + leaf(142, 150, 210, 1, '#79b46c') + rose(16, 152, 11, '#ffe3ea', '#f6a7bf', '#d96d92') + rose(134, 152, 11, '#fff3ea', '#f9c2d2', '#de7c9c') + rose(30, 160, 6.5, '#ffe3ea', '#f6a7bf', '#d96d92') + rose(120, 160, 6.5, '#ffe3ea', '#f6a7bf', '#d96d92');
    b += '<circle cx="36" cy="34" r="19" fill="url(#' + f + ')"' + ol + '/><circle cx="36" cy="35" r="10" fill="#e9a58c"/><circle cx="114" cy="34" r="19" fill="url(#' + f + ')"' + ol + '/><circle cx="114" cy="35" r="10" fill="#e9a58c"/>' +
      '<ellipse cx="75" cy="130" rx="45" ry="34" fill="url(#' + f + ')"' + ol + '/>' +
      '<ellipse cx="40" cy="152" rx="19" ry="14" fill="url(#' + f + ')"' + ol + '/><ellipse cx="40" cy="153" rx="11" ry="8" fill="#ffe9c8"/><ellipse cx="110" cy="152" rx="19" ry="14" fill="url(#' + f + ')"' + ol + '/><ellipse cx="110" cy="153" rx="11" ry="8" fill="#ffe9c8"/>' +
      '<circle cx="75" cy="65" r="47" fill="url(#' + f + ')"' + ol + '/>' +
      '<path d="M50 26q2-10 8-5 2-9 8-4 4-8 9-2 5-7 9 1 6-5 9 4 5-1 4 7 2 3-4 4H52z" fill="url(#' + f + ')" opacity=".95"/>' +
      '<ellipse cx="55" cy="38" rx="14" ry="6" fill="#fff" opacity=".4" transform="rotate(-25 55 38)"/>' +
      '<path d="M50 53q7-5 14 0M86 53q7-5 14 0" stroke="#9a6b44" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      [57, 93].map(function (x, i) { return '<ellipse cx="' + x + '" cy="66" rx="7" ry="8.5" fill="#3e2014"/><ellipse cx="' + x + '" cy="66" rx="7" ry="8.5" fill="none" stroke="#2a140c" stroke-width="1.2"/><circle cx="' + (x - 2.4) + '" cy="62.6" r="2.7" fill="#fff"/><circle cx="' + (x + 2.6) + '" cy="69.6" r="1.4" fill="#fff" opacity=".9"/><path d="M' + (i ? x + 6.5 : x - 6.5) + ' 62l' + (i ? 3 : -3) + '-2' + '" stroke="#2a140c" stroke-width="1.5" stroke-linecap="round"/>'; }).join('') +
      '<ellipse cx="75" cy="83" rx="15" ry="11" fill="#fff6e2"/><path d="M69.5 76Q75 72.5 80.5 76Q80 81.5 75 82.5Q70 81.5 69.5 76z" fill="#5a2d1e"/><ellipse cx="73" cy="75.4" rx="2.3" ry="1" fill="#fff" opacity=".6"/>' +
      '<path d="M75 82.5v3M68.5 87q3.2 3.4 6.5-.4 3.3 3.8 6.5.4" stroke="#5a2d1e" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<ellipse cx="44" cy="80" rx="7.5" ry="4.2" fill="#ff8fa3" opacity=".55"/><ellipse cx="106" cy="80" rx="7.5" ry="4.2" fill="#ff8fa3" opacity=".55"/>' +
      '<g transform="translate(75 131) rotate(-5) scale(.88)"><path d="M0 28C-40 6-46-18-26-30-14-38-2-32 0-20 2-32 14-38 26-30 46-18 40 6 0 28z" fill="url(#' + h + ')" stroke="#8c0c22" stroke-width="1"/><path d="M-30-22C-26-28-16-30-10-26" stroke="#fff" stroke-opacity=".75" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-34" cy="-12" r="2.2" fill="#fff" opacity=".7"/>' + (text ? bearText(text) : '') + '</g>' +
      '<ellipse cx="44" cy="122" rx="13" ry="21" transform="rotate(22 44 122)" fill="url(#' + ar + ')"' + ol + '/><ellipse cx="106" cy="122" rx="13" ry="21" transform="rotate(-22 106 122)" fill="url(#' + ar + ')"' + ol + '/>' +
      '<path d="M44 120l5 6M47 116l5 6M106 120l-5 6M103 116l-5 6" stroke="#d6a56d" stroke-width="1.3" stroke-linecap="round"/>' + spark(18, 70, 1.3, '#fff', .9) + spark(134, 90, 1, '#fff', .9);
    return { d: defs, b: b };
  }
  function bear(text) { var o = bearInner(text); return svg('0 0 150 170', o.b, o.d); }
  function bearCard() { var o = bearInner('', true), g = gid(); return card('#ffe4ee', '#ffc3d8', '<circle cx="18" cy="22" r="9" fill="#fff" opacity=".35"/><circle cx="102" cy="16" r="7" fill="#fff" opacity=".4"/><circle cx="106" cy="52" r="5" fill="#fff" opacity=".3"/><g transform="translate(14 6) scale(.62)">' + o.b + '</g>' + miniHeart(14, 62, .12, '#ff7fa6') + miniHeart(106, 38, .1, '#ff7fa6') + spark(100, 80, 1, '#fff'), o.d, '#fff4f8'); }

  /* ================= FLUFFY CAT with "I love You" sign ================= */
  function fuzz(cx, cy, rx, ry, n, amp) {
    var pts = [], i, a, d;
    for (i = 0; i < n; i++) { a = i / n * Math.PI * 2; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (i = 0; i < n; i++) { var am = (i + .5) / n * Math.PI * 2, c = [cx + Math.cos(am) * rx * (1 + amp), cy + Math.sin(am) * ry * (1 + amp)], p = pts[(i + 1) % n]; d += 'Q' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
    return d + 'Z';
  }
  function catInner() {
    var f = gid(), m = gid(), defs = RG(f, [[0, '#f8dcb0'], [.55, '#e6aa6e'], [1, '#c4834b']], .4, .3, .85) + RG(m, [[0, '#fffaf0'], [1, '#f7e2c4']], .5, .4, .7);
    var eye = function (x) { return '<circle cx="' + x + '" cy="62" r="14" fill="#a05a1e"/><circle cx="' + x + '" cy="62" r="12" fill="#150b06"/><path d="M' + (x - 9) + ' 67a10 10 0 0 0 18 0" stroke="#e39a3c" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="' + (x - 3.8) + '" cy="57.2" r="4.4" fill="#fff"/><circle cx="' + (x + 4) + '" cy="67" r="2.1" fill="#fff" opacity=".9"/>'; };
    var b = '<ellipse cx="75" cy="146" rx="46" ry="5" fill="#5a3a22" opacity=".18"/>' +
      '<path d="' + fuzz(75, 112, 40, 33, 22, .07) + '" fill="url(#' + f + ')"/>' +
      '<path d="M30 44L24 8Q44 12 62 28Z" fill="url(#' + f + ')"/><path d="M35 36L32 18Q43 21 52 28Z" fill="#f4a9a0"/><path d="M120 44L126 8Q106 12 88 28Z" fill="url(#' + f + ')"/><path d="M115 36L118 18Q107 21 98 28Z" fill="#f4a9a0"/>' +
      '<path d="' + fuzz(75, 64, 50, 40, 28, .06) + '" fill="url(#' + f + ')"/>' +
      '<path d="M69 42q1-7 3-9M75 41v-9M81 42q-1-7-3-9" stroke="#b5733a" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".75"/>' +
      '<ellipse cx="75" cy="82" rx="19" ry="12" fill="url(#' + m + ')"/>' + eye(52) + eye(98) +
      '<path d="M70.5 74.5Q75 72 79.5 74.5Q78.5 78.5 75 80Q71.5 78.5 70.5 74.5z" fill="#d36a58"/><path d="M75 80v2.6M69.4 84.5q2.8 3 5.6-1.2 2.8 4.2 5.6 1.2" stroke="#7a3a28" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M54 80q-14-2-24-7M54 84q-14 1-24 0M96 80q14-2 24-7M96 84q14 1 24 0" stroke="#fff" stroke-width="1.1" fill="none" opacity=".85" stroke-linecap="round"/>' +
      '<g transform="rotate(-5 75 120)"><rect x="42" y="103" width="70" height="40" rx="3" fill="#5a3a22" opacity=".18"/><rect x="40" y="100" width="70" height="40" rx="3" fill="#fff" stroke="#e4e0dc" stroke-width="1"/>' +
      '<text x="75" y="118" text-anchor="middle" font-family="\'Caveat\',\'Patrick Hand\',\'Segoe Print\',\'Comic Sans MS\',cursive" font-weight="700" font-size="17" fill="#1b1b1b">I love</text><text x="78" y="135" text-anchor="middle" font-family="\'Caveat\',\'Patrick Hand\',\'Segoe Print\',\'Comic Sans MS\',cursive" font-weight="700" font-size="17" fill="#1b1b1b">You</text></g>' +
      '<path d="' + fuzz(45, 116, 11, 9, 12, .12) + '" fill="url(#' + f + ')"/><path d="' + fuzz(106, 116, 11, 9, 12, .12) + '" fill="url(#' + f + ')"/><path d="M41 118v-5M45 119v-6M49 118v-5M102 118v-5M106 119v-6M110 118v-5" stroke="#b5733a" stroke-width="1.1" stroke-linecap="round"/>' +
      '<ellipse cx="58" cy="143" rx="12" ry="6.5" fill="url(#' + f + ')"/><ellipse cx="92" cy="143" rx="12" ry="6.5" fill="url(#' + f + ')"/><path d="M54 144v-3M58 145v-4M62 144v-3M88 144v-3M92 145v-4M96 144v-3" stroke="#b5733a" stroke-width="1" stroke-linecap="round"/>';
    return { d: defs, b: b };
  }
  function catLove() { var o = catInner(); return svg('0 0 150 150', o.b, o.d); }
  function catCard() { var o = catInner(); return card('#fff4e4', '#ffd9c4', '<g transform="translate(6 8) scale(.76)">' + o.b + '</g>' + miniHeart(16, 22, .13, '#ff7fa6', -15) + miniHeart(104, 30, .1, '#ff9ab8', 12) + spark(104, 94, 1.1, '#ffd36e') + spark(14, 84, .9, '#ffd36e'), o.d, '#fff'); }

  /* ================= DIYA + LOTUS ================= */
  function lotus(x, y, s, rot) {
    var g = gid(), o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')"><defs>' + LG(g, [[0, '#fff0f8'], [.55, '#f9b4d4'], [1, '#e1569a']]) + '</defs>';
    var P = 'M0 0C-9-6-10-20 0-30C10-20 9-6 0 0Z';
    [-72, 72, -48, 48, -24, 24, 0].forEach(function (a) { o += '<path d="' + P + '" transform="rotate(' + a + ')" fill="url(#' + g + ')" stroke="#d9528f" stroke-width=".7"/>'; });
    [-30, 30, 0].forEach(function (a) { o += '<path d="' + P + '" transform="rotate(' + a + ') scale(.62)" fill="url(#' + g + ')" stroke="#d9528f" stroke-width=".8"/>'; });
    return o + '<ellipse cx="0" cy="-4" rx="5.5" ry="3.4" fill="#ffd23f"/><path d="M-3-4h6" stroke="#e29a10" stroke-width=".8"/></g>';
  }
  function diyaShape(cx, cy, s, defsIds) {
    var bw = defsIds.bw, fl = defsIds.fl, gl = defsIds.gl, o = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">';
    o += '<circle class="dglow" cx="0" cy="-16" r="24" fill="url(#' + gl + ')"/>' +
      '<g class="flame"><path d="M0-40C2-30 8-24 8-15A8 8 0 0 1-8-15C-8-24-2-30 0-40Z" fill="url(#' + fl + ')"/><path d="M0-26C1-21 4-19 4-14A4 4 0 0 1-4-14C-4-19-1-21 0-26Z" fill="#fffbe0"/></g>' +
      '<path d="M-23 0H23C23 9 15 16 0 16S-23 9-23 0Z" fill="url(#' + bw + ')"/><path d="M-23 0H23C23 3 20 6 17 8H-17C-20 6-23 3-23 0Z" fill="#7a3512" opacity=".25"/>' +
      '<ellipse cx="0" cy="0" rx="23" ry="5.4" fill="#f5cb6e" stroke="#fff0b0" stroke-width=".8"/><ellipse cx="0" cy=".6" rx="17.5" ry="3.5" fill="#b36a1c"/>';
    for (var a = 0; a <= 180; a += 15) { var r = a * Math.PI / 180; o += '<circle cx="' + (23 * Math.cos(r)).toFixed(1) + '" cy="' + (5.4 * Math.sin(r)).toFixed(1) + '" r="1.5" fill="#ffe28a" stroke="#c98a2a" stroke-width=".4"/>'; }
    return o + '<path d="M-14 6q4 6 12 7" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/></g>';
  }
  function diyaCard() {
    var bw = gid(), fl = gid(), gl = gid(), pd = gid(), tp = gid(), bg = gid(), ids = { bw: bw, fl: fl, gl: gl };
    var defs = LG(bw, [[0, '#d98a3a'], [.5, '#a9531b'], [1, '#6e2f10']]) + LG(fl, [[0, '#ff8f2a'], [.6, '#ffc83d'], [1, '#fff0a0']]) + RG(gl, [[0, '#ffd27a', .75], [1, '#ffb347', 0]]) +
      LG(pd, [[0, '#e07aa6'], [.4, '#ffc6de'], [1, '#d96d9c']], 0, 0, 1, 0) + LG(tp, [[0, '#d9ad5b'], [.45, '#fff4d6'], [1, '#d9ad5b']], 0, 0, 1, 0) + LG(bg, [[0, '#7a35c9'], [1, '#34106e']]) + RG(bg + 'g', [[0, '#c68bff', .55], [1, '#c68bff', 0]]);
    var b = '<rect width="120" height="120" rx="12" fill="url(#' + bg + ')"/><circle cx="60" cy="58" r="58" fill="url(#' + bg + 'g)"/>' +
      '<ellipse cx="60" cy="106" rx="54" ry="7" fill="#c68bff" opacity=".22"/>' +
      lotus(20, 82, .72, -18) + lotus(100, 82, .72, 18) + lotus(32, 100, .48, -8) + lotus(88, 100, .48, 8) +
      '<ellipse cx="60" cy="92" rx="34" ry="8" fill="#b84f82"/><path d="M26 80V92a34 8 0 0 0 68 0V80Z" fill="url(#' + pd + ')"/><path d="M26 86a34 8 0 0 0 68 0" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-dasharray="1.6 2.2" fill="none"/><path d="M26 91a34 8 0 0 0 68 0" stroke="#fff" stroke-opacity=".4" stroke-width="1" fill="none"/>' +
      '<ellipse cx="60" cy="80" rx="34" ry="8.4" fill="url(#' + tp + ')" stroke="#fff6dc" stroke-width="1"/>' +
      diyaShape(60, 67, .92, ids) +
      diyaShape(26, 106, .46, ids) + diyaShape(94, 106, .46, ids) + diyaShape(60, 112, .42, ids) +
      lotus(44, 111, .38, 0) + lotus(76, 111, .38, 0) + spark(104, 22, 1.3, '#ffe9a6') + spark(14, 30, 1, '#ffe9a6') + spark(98, 50, .8, '#fff');
    return svg('0 0 120 120', b, defs, 'card-art');
  }
  function diya() { return diyaCard(); }

  /* ================= FIREWORKS ================= */
  function fwBurst(cx, cy, r, n, c1, c2, gid2) {
    var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .62) + '" fill="url(#' + gid2 + ')" opacity=".55"/>', i;
    for (i = 0; i < n; i++) {
      var an = i * 2 * Math.PI / n + (r % 7) * .1, rr = r * (i % 3 === 0 ? .78 : 1), col = i % 2 ? c1 : c2, ca = Math.cos(an), sa = Math.sin(an);
      var x1 = cx + ca * r * .16, y1 = cy + sa * r * .16, x2 = cx + ca * rr, y2 = cy + sa * rr;
      o += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M' + (cx + ca * r * .4).toFixed(1) + ' ' + (cy + sa * r * .4).toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="#fff" stroke-width=".6" stroke-linecap="round" opacity=".9"/>' +
        '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="2" fill="' + col + '" opacity=".45"/><circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r=".95" fill="#fff"/>';
      if (i % 3 === 1) o += '<circle cx="' + (cx + ca * r * 1.14).toFixed(1) + '" cy="' + (cy + sa * r * 1.14).toFixed(1) + '" r=".6" fill="' + col + '"/>';
      if (sa > .5 && i % 2) o += '<path d="M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + 'q1.2 4-.4 8" stroke="' + col + '" stroke-width=".8" fill="none" opacity=".4" stroke-linecap="round"/>';
    }
    return o + '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="url(#' + gid2 + ')"/><circle cx="' + cx + '" cy="' + cy + '" r="1.8" fill="#fff"/>';
  }
  function fireInner(card) {
    var bg = gid(), a = gid(), d = LG(bg, [[0, '#06051a'], [1, '#1d1243']]) + RG(a, [[0, '#fff', .95], [1, '#ffb02e', 0]]);
    var b = (card ? '<rect width="120" height="120" rx="12" fill="url(#' + bg + ')"/>' : '') +
      fwBurst(34, 38, 25, 22, '#9fe3ff', '#d2c2ff', a) + fwBurst(86, 32, 29, 26, '#ffd36e', '#ff8a4c', a) + fwBurst(58, 72, 27, 24, '#ff6fa8', '#ffd0e4', a) + fwBurst(100, 80, 17, 16, '#c78bff', '#ffffff', a) + fwBurst(20, 88, 15, 14, '#6ee7d0', '#ffffff', a) +
      '<path d="M52 118q2-14 6-24M82 118q-1-8 2-14" stroke="#ffd36e" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".85"/>' +
      [[8, 12], [108, 14], [70, 10], [14, 62], [112, 54], [46, 102], [92, 108], [66, 98], [30, 110], [60, 22], [76, 52]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (.6 + (i % 3) * .4) + '" fill="#ffe9a6"/>'; }).join('') + spark(104, 100, 1.3, '#fff', .9) + spark(10, 40, 1.1, '#fff', .9);
    return { d: d, b: b };
  }
  function nyRocket() {
    var b = '<g transform="rotate(40 60 60)"><path d="M60 14C73 28 76 52 72 74H48C44 52 47 28 60 14Z" fill="#fff" stroke="#e5e1ef" stroke-width="1"/><path d="M60 14C66 20 70 28 72 36H48C50 28 54 20 60 14Z" fill="#ff5d8f"/><circle cx="60" cy="52" r="7" fill="#7fd6ff" stroke="#fff" stroke-width="2.5"/><path d="M48 62L36 82L48 78Z" fill="#ff5d8f"/><path d="M72 62L84 82L72 78Z" fill="#ff5d8f"/><path d="M52 74H68L60 98Z" fill="#ffb02e"/><path d="M55 74H65L60 90Z" fill="#fff3a8"/></g>' + spark(24, 28, 1.3, '#ffd36e') + spark(100, 90, 1.1, '#ff8ab4') + spark(100, 26, .9, '#7fd6ff') + spark(18, 94, .9, '#c78bff');
    return svg('0 0 120 120', b, '');
  }
  function fireworks() { return nyRocket(); }
  function nyCard() { var o = fireInner(true); return svg('0 0 120 120', o.b, o.d, 'card-art'); }

  /* ================= CHRISTMAS TREE (glossy cartoon, garland, baubles) ================= */
  function treeInner(withBg) {
    var g = gid(), d = gid(), t = gid(), s = gid(), bg = gid(), gm = gid();
    function tier(top, bot, hw, nS) { var cx = 60, r = (hw * 2) / nS / 2, p = 'M' + cx + ' ' + top + 'L' + (cx + hw) + ' ' + bot; for (var i = 0; i < nS; i++) p += 'A' + r.toFixed(2) + ' ' + (r * .85).toFixed(2) + ' 0 0 1 ' + (cx + hw - (i + 1) * 2 * r).toFixed(2) + ' ' + bot; return p + 'Z'; }
    var T = [[13, 38, 17, 3], [28, 60, 26, 4], [48, 83, 36, 5], [68, 103, 46, 6]];
    var defs = LG(g, [[0, '#c3f26f'], [.45, '#74cf3c'], [1, '#3f9f2c']], 0, 0, 1, 1) + LG(d, [[0, '#2f8a22'], [1, '#215f18']]) + LG(t, [[0, '#9a6a30'], [1, '#5f3f18']], 0, 0, 1, 0) + LG(s, [[0, '#fff3a0'], [1, '#f0b21a']], 0, 0, 1, 1) + LG(bg, [[0, '#fdf3ea'], [1, '#ffffff']]) + LG(gm, [[0, '#ffd06a'], [1, '#e48a1c']], 0, 0, 1, 0);
    var tiers = T.slice().reverse().map(function (q) { return '<path d="' + tier(q[0] + 3, q[1] + 3.5, q[2], q[3]) + '" fill="url(#' + d + ')"/><path d="' + tier(q[0], q[1], q[2], q[3]) + '" fill="url(#' + g + ')" stroke="#2c7a1f" stroke-width="1.3" stroke-linejoin="round"/>'; }).join('');
    var gar = ['M44 36Q60 41 77 29', 'M36 56Q60 66 86 46', 'M26 78Q60 92 96 64', 'M14 98Q60 114 104 84'].map(function (q2) { return '<path d="' + q2 + '" fill="none" stroke="#c9801c" stroke-width="3.6" stroke-linecap="round"/><path d="' + q2 + '" fill="none" stroke="url(#' + gm + ')" stroke-width="2.7" stroke-linecap="round"/><path d="' + q2 + '" fill="none" stroke="#fff3b0" stroke-width=".7" stroke-linecap="round" transform="translate(0 -.9)"/>'; }).join('');
    var B = [[64, 36, '#ff4f6a'], [52, 61, '#4aa8ff'], [74, 57, '#ffd23f'], [38, 72, '#e53b52'], [60, 79, '#3cc46a'], [86, 68, '#b36cff'], [26, 90, '#ffd23f'], [46, 94, '#4aa8ff'], [74, 97, '#e53b52'], [96, 91, '#3cc46a'], [60, 108, '#ffd23f']];
    var balls = B.map(function (b) { return '<path d="M' + b[0] + ' ' + (b[1] - 7) + 'v-3" stroke="#c9a46a" stroke-width=".9"/><rect x="' + (b[0] - 1.6) + '" y="' + (b[1] - 7.6) + '" width="3.2" height="2.4" rx=".8" fill="#e9b13a"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="5" fill="' + b[2] + '" stroke="#0000003a" stroke-width=".7"/><circle cx="' + (b[0] - 1.7) + '" cy="' + (b[1] - 1.8) + '" r="1.5" fill="#fff" opacity=".9"/><path d="M' + (b[0] + 1) + ' ' + (b[1] + 3.6) + 'a4 4 0 0 0 3-3" stroke="#fff" stroke-opacity=".45" stroke-width=".9" fill="none"/>'; }).join('');
    var body = (withBg ? '<rect width="120" height="120" rx="12" fill="url(#' + bg + ')"/>' : '') + '<ellipse cx="60" cy="114" rx="40" ry="4" fill="#000" opacity=".12"/><path d="M53 98h14l1 15H52z" fill="url(#' + t + ')"/><g transform="translate(3 -1) scale(.95)">' + tiers +
      T.map(function (q) { var h = q[1] - q[0], y1 = q[0] + h * .3, y2 = q[0] + h * .72, lx = function (y) { return 60 - q[2] * (y - q[0]) / h + 8; }; return '<path d="M' + lx(y1).toFixed(1) + ' ' + y1.toFixed(1) + 'L' + lx(y2).toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="#fff" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>'; }).join('') +
      gar + balls + '<path transform="translate(60 7) scale(1.1)" d="M0-8l2.4 5.4 5.8.6-4.4 4 1.3 5.8L0 4.6-5.1 7.8-3.8 2 -8.2-2l5.8-.6z" fill="url(#' + s + ')" stroke="#e29a10" stroke-width="1" stroke-linejoin="round"/>' +
      '</g>' + spark(14, 24, 1.1, '#f2c94c') + spark(108, 40, 1.2, '#f2c94c') + spark(108, 96, .9, '#f2c94c');
    return { d: defs, b: body };
  }
  function tree() { var o = treeInner(false); return svg('0 0 120 120', o.b, o.d); }
  function xmasCard() { var o = treeInner(true); return svg('0 0 120 120', o.b, o.d, 'card-art'); }

  /* ================= WEDDING RINGS (line art: two rings, diamond, flower, leaf sprigs) ================= */
  function weddingCard() {
    var ink = '#3a2a44', bg = '#f8f4ec', c = gid(), sw = 2.3;
    var lf = function (x, y, r, s) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0C4-9 12-9 17 0 12 9 4 9 0 0z" fill="' + bg + '" stroke="' + ink + '" stroke-width="' + (sw * .75) + '" stroke-linejoin="round"/><path d="M2 0h11" stroke="' + ink + '" stroke-width="1"/></g>'; };
    var stem = function (d) { return '<path d="' + d + '" fill="none" stroke="' + ink + '" stroke-width="' + (sw * .8) + '" stroke-linecap="round"/>'; };
    var fl = ''; for (var i = 0; i < 5; i++) fl += '<path transform="rotate(' + (i * 72) + ')" d="M0 0C-8-4-9-13 0-17 9-13 8-4 0 0z" fill="' + bg + '" stroke="' + ink + '" stroke-width="' + (sw * .75) + '" stroke-linejoin="round"/><path transform="rotate(' + (i * 72) + ')" d="M0-5V-13" stroke="' + ink + '" stroke-width=".9"/>';
    var spark4 = function (x, y, s) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-5Q.8-.8 5 0 .8.8 0 5-.8.8-5 0-.8-.8 0-5z" fill="' + bg + '" stroke="' + ink + '" stroke-width="1.1"/>'; };
    var b = '<rect width="120" height="120" rx="12" fill="' + bg + '"/><g transform="translate(60 60) scale(.82) translate(-60 -60)">' +
      /* left sprig with leaves */
      stem('M14 70Q8 44 20 20') + lf(16, 62, -150, .8) + lf(11, 50, -20, .8) + lf(11, 40, -155, .8) + lf(14, 31, -25, .75) + lf(20, 22, -100, .8) +
      /* right sprig */
      stem('M108 56Q116 78 100 104') + lf(112, 62, -30, .8) + lf(113, 72, 150, .8) + lf(111, 82, -35, .8) + lf(106, 92, 150, .75) + lf(100, 102, 60, .8) +
      /* bottom sprig */
      stem('M62 112Q84 108 96 112') + lf(70, 110, 160, .7) + lf(80, 108, 20, .7) + lf(90, 111, 165, .7) +
      /* back ring (with diamond) */
      '<g transform="rotate(12 78 62)"><ellipse cx="78" cy="62" rx="22" ry="33" fill="' + bg + '" stroke="' + ink + '" stroke-width="' + sw + '"/><ellipse cx="76" cy="60" rx="16" ry="27" fill="none" stroke="' + ink + '" stroke-width="' + sw + '"/><path d="M95 48q3 14-1 28" stroke="' + ink + '" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>' +
      /* front ring */
      '<g transform="rotate(-20 46 76)"><ellipse cx="46" cy="76" rx="24" ry="30" fill="' + bg + '" stroke="' + ink + '" stroke-width="' + sw + '"/><ellipse cx="49" cy="73" rx="16" ry="23" fill="none" stroke="' + ink + '" stroke-width="' + sw + '"/><path d="M28 86q4 14 18 18" stroke="' + ink + '" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>' +
      /* back ring passes in front of front ring (weave) */
      '<clipPath id="' + c + '"><rect x="52" y="64" width="30" height="40"/></clipPath><g clip-path="url(#' + c + ')"><g transform="rotate(12 78 62)"><path d="M58 70Q60 92 76 94" stroke="' + ink + '" stroke-width="' + sw + '" fill="none"/><path d="M63 68Q64 86 77 88" stroke="' + ink + '" stroke-width="' + sw + '" fill="none"/></g></g>' +
      /* diamond */
      '<g transform="translate(86 22) rotate(8)"><path d="M-14-6L-8-15h16l6 9-14 18z" fill="#fff" stroke="' + ink + '" stroke-width="' + sw + '" stroke-linejoin="round"/><path d="M-14-6h28M-8-15l4 9 4 18 4-18 4-9M-4-6l4-9 4 9" fill="none" stroke="' + ink + '" stroke-width="1.2" stroke-linejoin="round"/></g>' +
      /* flower on the front ring */
      '<g transform="translate(30 56)">' + fl + '<circle r="3.2" fill="' + bg + '" stroke="' + ink + '" stroke-width="1.4"/><circle r="1" fill="' + ink + '"/></g>' + lf(18, 70, 150, .9) + lf(22, 44, -150, .9) + lf(40, 42, -60, .85) + lf(16, 58, 175, .85) +
      spark4(52, 16, 1.3) + spark4(106, 30, 1.1) + spark4(106, 52, 1.2) + spark4(12, 92, 1) + spark4(58, 100, .9) + '<circle cx="66" cy="62" r="1.2" fill="' + ink + '"/><circle cx="40" cy="96" r="1.2" fill="' + ink + '"/></g>';
    return svg('0 0 120 120', b, '', 'card-art');
  }


  /* ================= GIFT BOX (bow + floating ornaments), RINGS, HEART : used inside wish scenes ================= */
  function gift(c1, c2) {
    var fancy = !c1, a = gid(), l = gid(), r = gid(), sd = gid(); c1 = c1 || '#e8528a'; c2 = c2 || '#ffcf4d';
    var defs = LG(a, [[0, '#ffffff', .0], [1, '#000000', .0]]) + LG(l, [[0, c1], [1, c1]]) + LG(r, [[0, '#fff2a8'], [.5, c2], [1, '#c98a0c']], 0, 0, 1, 0) + RG(sd, [[0, '#ffffff', .55], [1, '#ffffff', 0]]);
    var gb = gid(), gl = gid(), gp = gid();
    defs += LG(gb, [[0, c1], [1, c1]]) + RG(gp, [[0, '#ffb3d1'], [.6, '#e8528a'], [1, '#a8245c']], .35, .3, .8) + RG(gl, [[0, '#ffe39a'], [.6, '#e6a93a'], [1, '#a8741c']], .35, .3, .8);
    var b = '<ellipse cx="70" cy="121" rx="46" ry="6" fill="#3a1a40" opacity=".2"/>';
    if (fancy) b += '<circle cx="24" cy="36" r="12" fill="url(#' + gp + ')"/><circle cx="20" cy="31" r="3" fill="#fff" opacity=".7"/>' + '<circle cx="118" cy="40" r="9" fill="url(#' + gl + ')"/><circle cx="115" cy="36" r="2.4" fill="#fff" opacity=".7"/>' +
      miniHeart(116, 72, .2, '#ff7fb0', 12) + miniHeart(22, 70, .14, '#c4a2ff', -14) + '<path transform="translate(12 52)" d="M0-8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L0 4l-5 3.2 1.2-5.6-4.2-3.8 5.6-.6z" fill="#f3c04a" stroke="#c98a0c" stroke-width=".8"/><path transform="translate(128 18) scale(.8)" d="M0-8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L0 4l-5 3.2 1.2-5.6-4.2-3.8 5.6-.6z" fill="#e84a8a" stroke="#a8245c" stroke-width=".8"/>' +
      '<path d="M38 14c-8-4-12 2-6 5s8-2 6-5zM104 10c8-4 12 2 6 5s-8-2-6-5z" fill="none" stroke="#e6a93a" stroke-width="2.2" stroke-linecap="round"/>' + spark(70, 8, 1.2, '#fff', .9) + spark(94, 24, .9, '#ffe08a');
    b += '<rect x="28" y="62" width="84" height="54" rx="5" fill="' + c1 + '"/><rect x="28" y="62" width="84" height="54" rx="5" fill="#000" opacity=".04"/><rect x="28" y="62" width="30" height="54" rx="5" fill="#fff" opacity=".12"/>' +
      '<rect x="22" y="48" width="96" height="20" rx="6" fill="' + c1 + '"/><rect x="22" y="48" width="96" height="20" rx="6" fill="#fff" opacity=".2"/><path d="M24 66h92" stroke="#000" stroke-opacity=".2" stroke-width="2.4"/>' +
      '<rect x="62" y="48" width="16" height="68" fill="url(#' + r + ')"/><path d="M70 48C52 18 28 26 40 40c6 7 24 8 30 8zM70 48C88 18 112 26 100 40c-6 7-24 8-30 8z" fill="url(#' + r + ')" stroke="#b67a0a" stroke-width="1.6" stroke-linejoin="round"/><path d="M50 32c-6 2-8 6-4 8M90 32c6 2 8 6 4 8" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="70" cy="47" r="8" fill="url(#' + r + ')" stroke="#b67a0a" stroke-width="1.4"/>' +
      '<path d="M70 52c-6 14-12 20-16 22M70 52c6 14 12 20 16 22" stroke="#c98a0c" stroke-width="2" fill="none" opacity=".0"/><path d="M34 70v38M28 54h24" stroke="#fff" stroke-opacity=".4" stroke-width="3.4" stroke-linecap="round"/><circle cx="66" cy="44" r="2.2" fill="#fff" opacity=".9"/>';
    return svg('0 0 140 130', b, defs);
  }
  function rings() {
    var g1 = gid(), g2 = gid(), gem = gid(), cl = gid();
    var defs = LG(g1, [[0, '#fff6b8'], [.4, '#f6c445'], [.75, '#d99a1c'], [1, '#f7d56a']], 0, 0, 1, 1) + LG(g2, [[0, '#ffe98f'], [.5, '#e8b230'], [1, '#b9780f']], 1, 0, 0, 1) + LG(gem, [[0, '#f4fdff'], [.5, '#bfe6ff'], [1, '#79b8ee']], 0, 0, 1, 1);
    var band = function (cx, cy, rx, ry, rot, gr) {
      return '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#a8700f" stroke-width="11.5"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="url(#' + gr + ')" stroke-width="9"/><ellipse cx="' + (cx - 1.4) + '" cy="' + (cy - 1.2) + '" rx="' + (rx - 1) + '" ry="' + (ry - 1) + '" fill="none" stroke="#fffbd2" stroke-width="1.6" opacity=".8" stroke-dasharray="' + (rx * 2.2) + ' ' + (rx * 20) + '" transform="rotate(200 ' + cx + ' ' + cy + ')"/></g>';
    };
    var fl = function (x, y, s) { var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">'; for (var i = 0; i < 5; i++) o += '<ellipse cx="0" cy="-6" rx="4.4" ry="6.4" transform="rotate(' + (i * 72) + ')" fill="#fff" stroke="#e6d6e2" stroke-width=".7"/>'; return o + '<circle r="2.8" fill="#ffd23f"/></g>'; };
    var b = '<ellipse cx="70" cy="104" rx="52" ry="5" fill="#3a1a40" opacity=".2"/>' +
      '<path d="M20 86c10-16 28-22 40-14-6 12-24 20-40 14zM106 82c-8-14-24-20-36-12 6 12 22 18 36 12z" fill="#5fb56a" stroke="#2f7a3c" stroke-width="1"/>' +
      band(86, 58, 26, 34, 14, g2) + band(52, 64, 28, 32, -14, g1) +
      '<clipPath id="' + cl + '"><rect x="56" y="60" width="40" height="50"/></clipPath><g clip-path="url(#' + cl + ')">' + band(86, 58, 26, 34, 14, g2) + '</g>' +
      '<g transform="translate(94 22) rotate(14)"><path d="M-3 12L-9 4h18L3 12z" fill="#e6a93a" stroke="#a8700f" stroke-width="1"/><path d="M-12-4L-7-12h14l5 8-12 17z" fill="url(#' + gem + ')" stroke="#4a8cc2" stroke-width="1.3" stroke-linejoin="round"/><path d="M-12-4h24M-7-12l3 8 4 17 4-17 3-8M-4-4l4-8 4 8" stroke="#fff" stroke-width=".9" fill="none" opacity=".9"/></g>' +
      fl(26, 46, .9) + fl(36, 38, .7) + '<path d="M18 52c-6 0-10 6-8 10 6 0 10-4 8-10zM44 40c6-4 12 0 12 5-6 3-12 0-12-5z" fill="#5fb56a" stroke="#2f7a3c" stroke-width=".8"/>' +
      spark(112, 16, 1.4, '#fff') + spark(14, 20, 1.1, '#ffe08a') + spark(120, 66, 1, '#ffe08a') + spark(68, 8, .9, '#fff');
    return svg('0 0 140 110', b, defs);
  }
  function heart(c1, c2) {
    var g = gid(); c1 = c1 || '#ff4f7d'; c2 = c2 || '#b3123c';
    return svg('0 0 100 92', '<ellipse cx="50" cy="89" rx="26" ry="3.4" fill="#3a1a40" opacity=".22"/><path d="' + HP + '" fill="url(#' + g + ')" stroke="' + c2 + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M24 24c4-7 12-9 18-5" stroke="#fff" stroke-opacity=".85" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="20" cy="34" r="2.4" fill="#fff" opacity=".75"/><path d="M62 70c6-4 12-10 14-18" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round" fill="none"/>' + miniHeart(88, 18, .17, '#ff9ab8', 14) + miniHeart(10, 38, .12, '#ffb3c7', -14) + miniHeart(92, 56, .09, '#ffc2d2', 8) + spark(88, 40, 1, '#ffe08a') + spark(10, 60, .9, '#ffe08a') + spark(50, 3, .8, '#fff'),
      RG(g, [[0, '#ffb3c7'], [.3, c1], [1, c2]], .35, .3, .85));
  }

  /* ================= theme icons (100 x 100, no background) ================= */
  function iconHeart() {
    var h = gid(), d = RG(h, [[0, '#ff9aae'], [.4, '#ef2f55'], [1, '#a50f2c']], .35, .3, .85);
    return svg('0 0 100 100', '<ellipse cx="50" cy="94" rx="28" ry="4" fill="#000" opacity=".2"/><g transform="translate(5 3) scale(.9)"><path d="' + HP + '" fill="url(#' + h + ')" stroke="#8c0c22" stroke-width="1.4"/><path d="M24 26c4-7 13-9 19-4" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="20" cy="36" r="2.4" fill="#fff" opacity=".7"/></g>' +
      miniHeart(82, 20, .2, '#ff8fb0', 14) + miniHeart(16, 66, .14, '#ffc2d2', -12) + spark(84, 56, 1.3, '#ffe08a') + spark(10, 30, 1.1, '#fff') + spark(70, 8, .9, '#fff'), d);
  }
  function iconGift() {
    var a = gid(), b = gid(), c = gid(), d = LG(a, [[0, '#3a3a46'], [1, '#13131a']], 0, 0, 1, 0) + LG(b, [[0, '#fff0a8'], [.5, '#f6c445'], [1, '#b8800f']], 0, 0, 1, 0) + LG(c, [[0, '#4a4a58'], [1, '#1a1a22']]);
    return svg('0 0 100 100', '<ellipse cx="50" cy="93" rx="36" ry="4.5" fill="#000" opacity=".25"/><rect x="15" y="48" width="70" height="42" rx="4" fill="url(#' + a + ')"/><rect x="10" y="36" width="80" height="16" rx="4" fill="url(#' + c + ')"/><path d="M10 50h80" stroke="#000" stroke-opacity=".35" stroke-width="2"/>' +
      '<rect x="44" y="36" width="12" height="54" fill="url(#' + b + ')"/><path d="M50 36C38 14 18 18 26 30 31 37 46 36 50 36zM50 36C62 14 82 18 74 30 69 37 54 36 50 36z" fill="url(#' + b + ')" stroke="#a86f0a" stroke-width="1.4"/><circle cx="50" cy="35" r="6" fill="url(#' + b + ')" stroke="#a86f0a" stroke-width="1.2"/>' +
      '<path d="M20 56v26M14 41h28" stroke="#fff" stroke-opacity=".2" stroke-width="3" stroke-linecap="round"/>' + spark(88, 22, 1.4, '#ffe08a') + spark(10, 22, 1, '#ffe08a') + spark(90, 72, .9, '#fff'), d);
  }
  function iconCrown() {
    var a = gid(), r = gid(), d = LG(a, [[0, '#fff2a8'], [.45, '#f7c844'], [1, '#b8800f']], 0, 0, 1, 1) + RG(r, [[0, '#ff8aa0'], [1, '#c4102f']], .4, .35, .8);
    return svg('0 0 100 100', '<ellipse cx="50" cy="90" rx="36" ry="4.5" fill="#000" opacity=".25"/><path d="M13 72L8 32 32 52 50 22 68 52 92 32 87 72Z" fill="url(#' + a + ')" stroke="#a86f0a" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="13" y="70" width="74" height="14" rx="4" fill="url(#' + a + ')" stroke="#a86f0a" stroke-width="2"/><path d="M22 58L19 40M50 56V34M78 58L81 40" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="8" cy="30" r="5" fill="#fff6c8" stroke="#a86f0a" stroke-width="1.4"/><circle cx="50" cy="20" r="5.4" fill="#fff6c8" stroke="#a86f0a" stroke-width="1.4"/><circle cx="92" cy="30" r="5" fill="#fff6c8" stroke="#a86f0a" stroke-width="1.4"/>' +
      '<circle cx="50" cy="77" r="4.6" fill="url(#' + r + ')" stroke="#7a0a1c" stroke-width=".8"/><circle cx="30" cy="77" r="3.4" fill="#5ab6ff" stroke="#1d5a9a" stroke-width=".8"/><circle cx="70" cy="77" r="3.4" fill="#4fd18a" stroke="#1d7a4a" stroke-width=".8"/><circle cx="48.6" cy="75.4" r="1.2" fill="#fff"/>' + spark(88, 12, 1.2, '#ffe08a') + spark(12, 12, 1, '#fff'), d);
  }
  function iconClapper() {
    var s = '', i;
    for (i = 0; i < 6; i++) s += '<path d="M' + (12 + i * 13) + ' 22l9 0-7 14h-9z" fill="' + (i % 2 ? '#fff' : '#1b1535') + '"/>';
    var st = ''; for (i = 0; i < 6; i++) st += '<path d="M' + (14 + i * 13) + ' 36l9 0-7 11h-9z" fill="' + (i % 2 ? '#1b1535' : '#fff') + '"/>';
    var g = gid(), d = LG(g, [[0, '#3a2f7a'], [1, '#1b1535']]);
    return svg('0 0 100 100', '<ellipse cx="50" cy="92" rx="38" ry="4.5" fill="#000" opacity=".28"/><rect x="12" y="44" width="76" height="46" rx="4" fill="url(#' + g + ')" stroke="#0e0a22" stroke-width="1.5"/>' +
      '<g transform="rotate(-14 12 38)"><rect x="12" y="20" width="76" height="17" rx="3" fill="#fff" stroke="#0e0a22" stroke-width="1.5"/>' + s + '</g><rect x="12" y="35" width="76" height="12" rx="2" fill="#fff" stroke="#0e0a22" stroke-width="1.5"/>' + st +
      '<path d="M22 58h26M22 66h18M22 74h22" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/><path transform="translate(70 70)" d="M0-9l2.6 5.6 6 .7-4.5 4.1 1.2 6L0 4.4-5.3 7.4-4.1 1.4-8.6-2.7l6-.7z" fill="#ffd23f" stroke="#c98a0c" stroke-width="1"/>' + spark(90, 14, 1.2, '#ffe08a'), d);
  }
  function iconBalloons() {
    var mk = function (x, y, rx, ry, c1, c2) { var g = gid(); return { d: RG(g, [[0, '#fff'], [.25, c1], [1, c2]], .35, .28, .8), b: '<path d="M' + x + ' ' + (y + ry) + 'L' + (x - 3.4) + ' ' + (y + ry + 6) + 'h6.8z" fill="' + c2 + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + g + ')" stroke="' + c2 + '" stroke-width=".8"/><ellipse cx="' + (x - rx * .45) + '" cy="' + (y - ry * .4) + '" rx="' + (rx * .16) + '" ry="' + (ry * .32) + '" transform="rotate(20 ' + (x - rx * .45) + ' ' + (y - ry * .4) + ')" fill="#fff" opacity=".7"/>' }; };
    var a = mk(30, 36, 20, 25, '#ff9fc4', '#d92d7a'), b = mk(62, 28, 19, 24, '#ffe27a', '#e0a010'), c = mk(74, 52, 18, 22, '#8fd0ff', '#2a7bd0');
    return svg('0 0 100 100', '<path d="M30 67Q40 82 50 92M62 58Q58 78 50 92M74 80Q62 86 50 92" stroke="#8a6a7a" stroke-width="1.2" fill="none"/>' + a.b + b.b + c.b + '<path d="M44 90l6 3 6-3-6-4z" fill="#ff5a8a"/><circle cx="50" cy="91" r="2" fill="#ffd23f"/>' + spark(90, 14, 1.2, '#ffe08a') + spark(8, 74, 1, '#ff9fc4') + '<circle cx="12" cy="14" r="2" fill="#ff7aa8"/><circle cx="92" cy="86" r="2" fill="#8fd0ff"/>', a.d + b.d + c.d);
  }
  function iconLetter() {
    var e = gid(), f = gid(), s = gid(), d = LG(e, [[0, '#fbe3c1'], [1, '#e0b27c']]) + LG(f, [[0, '#fff3de'], [1, '#f0cb98']]) + RG(s, [[0, '#ff7f98'], [1, '#a50f2c']], .35, .3, .8);
    return svg('0 0 100 100', '<ellipse cx="50" cy="92" rx="38" ry="4.5" fill="#000" opacity=".25"/><path d="M10 42L50 14 90 42V84a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5Z" fill="#e8c597"/>' +
      '<rect x="20" y="22" width="60" height="50" rx="3" fill="#fff" stroke="#ead9c2" stroke-width="1"/><path d="M28 34h44M28 42h44M28 50h30" stroke="#c9b8a4" stroke-width="2.2" stroke-linecap="round"/>' + miniHeart(66, 58, .17, '#ff6f96') +
      '<path d="M10 44L50 70 90 44V84a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5Z" fill="url(#' + e + ')"/><path d="M10 84L40 62M90 84L60 62" stroke="#c9976a" stroke-width="1.5"/><path d="M10 44L50 70 90 44" fill="none" stroke="#fff3de" stroke-width="2"/>' +
      '<circle cx="50" cy="68" r="9" fill="url(#' + s + ')" stroke="#7a0a1c" stroke-width=".8"/>' + miniHeart(50, 68, .11, '#ffc2d0') + '<circle cx="46" cy="64" r="1.6" fill="#fff" opacity=".7"/>' + spark(88, 14, 1.1, '#ffd36e') + spark(12, 20, .9, '#fff'), d);
  }
  function iconPolaroids() {
    var tape = function (x, y, r, c) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><rect x="-10" y="-4" width="20" height="8" fill="' + c + '" opacity=".85"/><path d="M-6-4l-3 8M0-4l-3 8M6-4l-3 8" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/></g>'; };
    return svg('0 0 100 100', '<ellipse cx="50" cy="92" rx="38" ry="4" fill="#000" opacity=".2"/>' +
      '<g transform="rotate(-9 34 52)"><rect x="8" y="14" width="54" height="66" rx="3" fill="#fff" stroke="#e8dfd4" stroke-width="1"/><rect x="13" y="19" width="44" height="44" fill="#9fd4ff"/><circle cx="26" cy="31" r="6" fill="#ffe27a"/><path d="M13 63V50l14-12 12 10 8-6 10 8v13z" fill="#6cc08a"/><path d="M13 63V56l16-8 12 6 16-6v15z" fill="#4aa36e"/><path d="M18 72h30" stroke="#d6c8b8" stroke-width="2" stroke-linecap="round"/></g>' +
      '<g transform="rotate(8 66 54)"><rect x="40" y="18" width="54" height="66" rx="3" fill="#fff" stroke="#e8dfd4" stroke-width="1"/><rect x="45" y="23" width="44" height="44" fill="#ffc4d8"/>' + miniHeart(67, 46, .42, '#ff5a86') + '<path d="M50 76h28" stroke="#d6c8b8" stroke-width="2" stroke-linecap="round"/></g>' +
      tape(30, 16, -12, '#ffd36e') + tape(70, 20, 10, '#ff9fc4') + '<path transform="translate(86 80)" d="M0-8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L0 4l-5 3.2 1.2-5.6-4.2-3.8 5.6-.6z" fill="#ffd23f" stroke="#c98a0c" stroke-width=".8"/>', '');
  }
  function iconIsland() {
    var sky = gid(), sea = gid(), sand = gid(), moon = gid(), leafs = gid(), g2 = gid(), g3 = gid();
    var defs = LG(sky, [[0, '#0b1138'], [.55, '#27358f'], [1, '#7a4fa0']]) + LG(sea, [[0, '#203a9a'], [1, '#060b2e']], 0, 0, 0, 1) + RG(sand, [[0, '#ffe6b0'], [1, '#d9a35a']], .4, .3, .9) +
      RG(moon, [[0, '#fff6c9'], [1, '#ffd36e']], .4, .4, .8) + LG(leafs, [[0, '#2f9e5a'], [1, '#0f5a3a']]) + RG(g2, [[0, '#ffd36e', .9], [1, '#ffd36e', 0]]) + LG(g3, [[0, '#ffb347'], [1, '#ff6a3d']], 0, 0, 1, 0);
    var stars = [[16, 14], [36, 24], [88, 12], [104, 26], [70, 20], [24, 40], [110, 44], [50, 10]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (0.6 + (i % 3) * 0.4) + '" fill="#fff6c9"/>'; }).join('');
    var b = '<rect width="120" height="120" rx="12" fill="url(#' + sky + ')"/>' + stars +
      '<circle cx="94" cy="26" r="16" fill="url(#' + g2 + ')"/><circle cx="94" cy="26" r="9" fill="url(#' + moon + ')"/>' +
      '<rect y="66" width="120" height="54" fill="url(#' + sea + ')"/>' +
      '<path d="M0 72q15-4 30 0t30 0 30 0 30 0v6q-15 4-30 0t-30 0-30 0-30 0z" fill="#7fd6ff" opacity=".22"/>' +
      '<ellipse cx="56" cy="96" rx="42" ry="9" fill="#000" opacity=".18"/>' +
      '<path d="M22 96q18-24 48-22 22 2 32 22z" fill="url(#' + sand + ')" stroke="#b98a45" stroke-width="1"/>' +
      '<path d="M22 96h80" stroke="#7cc7ff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>' +
      /* palm */
      '<path d="M58 76q2-20 8-34" stroke="#6a4a22" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M58 76q2-20 8-34" stroke="#9a723a" stroke-width="1.4" fill="none" stroke-dasharray="2 3" stroke-linecap="round"/>' +
      '<g fill="url(#' + leafs + ')" stroke="#0c4a2f" stroke-width=".8">' +
      '<path d="M66 42q-18-8-26 6 14 4 26-2z"/><path d="M66 42q-8-20-28-18 6 12 24 20z"/><path d="M66 42q14-16 30-8-10 8-28 10z"/><path d="M66 42q20 2 24 18-14-2-26-12z"/><path d="M66 42q-2 12-14 22 0-12 10-22z"/></g>' +
      '<circle cx="60" cy="70" r="3" fill="#7a4a1a"/><circle cx="66" cy="72" r="3" fill="#7a4a1a"/>' +
      /* lantern + fireworks */
      '<path d="M86 66l4-14 4 14-4 5z" fill="url(#' + g3 + ')" opacity=".95"/>' +
      spark(104, 56, 1.2, '#ffe08a') + spark(14, 58, 1, '#ff9fc4') + spark(40, 52, .8, '#fff');
    return svg('0 0 120 120', b, defs, 'card-art');
  }
  function iconNYTile() { var o = fireInner(true); return svg('0 0 120 120', o.b, o.d, 'card-art'); }
  var ICONS = { fireworks: iconNYTile, island: iconIsland, romantic: iconHeart, luxury: iconCrown, pastel: function () { return cake(3); }, cinematic: iconClapper, royal: function () { return A.ringsRose(); }, floral: function () { return A.bouquetArt(); }, interactive: iconBalloons, emotional: iconLetter, scrapbook: iconPolaroids, kawaii: function () { return bear(''); }, christmas: function () { return imgArt('assets/christmas/santa-presenting.webp', 'img-art'); } };
  function themeIcon(k) { var f = ICONS[k]; return f ? f() : iconHeart(); }

  /* ================= featured template icons ================= */
  function book() {
    var c = gid(), p = gid(), d = LG(c, [[0, '#ff8fb3'], [1, '#d93a74']]) + LG(p, [[0, '#fff7e8'], [1, '#f3dcb4']], 0, 0, 1, 0);
    return svg('0 0 140 100', '<ellipse cx="70" cy="92" rx="58" ry="5" fill="#000" opacity=".22"/><path d="M8 24C30 14 54 16 70 28 86 16 110 14 132 24V82C110 72 86 74 70 86 54 74 30 72 8 82Z" fill="url(#' + c + ')" stroke="#a8244f" stroke-width="2"/>' +
      '<path d="M14 22C34 14 54 17 70 28V82C54 71 34 70 14 78Z" fill="url(#' + p + ')" stroke="#d9b98a" stroke-width="1.4"/><path d="M126 22C106 14 86 17 70 28V82C86 71 106 70 126 78Z" fill="url(#' + p + ')" stroke="#d9b98a" stroke-width="1.4" transform="translate(0 0)"/>' +
      '<path d="M22 34c12-3 28-2 40 5M22 44c12-3 28-2 40 5M22 54c12-3 28-2 40 5M78 39c12-7 28-8 40-5M78 49c12-7 28-8 40-5" stroke="#d3b583" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      miniHeart(98, 62, .3, '#ff5a86') + '<path d="M70 28V82" stroke="#c9a46a" stroke-width="2"/>' + spark(118, 12, 1.3, '#ffd36e') + spark(22, 12, 1, '#ffd36e'), d);
  }
  function jar() {
    var g = gid(), d = LG(g, [[0, '#fff'], [.5, '#ffeaf1', .55], [1, '#ffd0e0', .75]], 0, 0, 1, 0) + LG(g + 'l', [[0, '#e2b25c'], [1, '#a8741c']]);
    var hs = [[34, 100, 11, '#ff5a86'], [58, 96, 12, '#ffc23c'], [78, 100, 10, '#ff8fb3'], [46, 82, 11, '#ff3d6e'], [68, 80, 11, '#ff8fb3'], [34, 66, 9, '#ffc23c'], [54, 62, 10, '#ff5a86'], [74, 66, 8, '#ff3d6e']];
    return svg('0 0 100 120', '<ellipse cx="50" cy="114" rx="36" ry="4.5" fill="#000" opacity=".22"/>' + hs.map(function (h) { return miniHeart(h[0], h[1], h[2] / 50, h[3]); }).join('') +
      '<path d="M22 26h56v10c10 6 12 18 12 36v32a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V72c0-18 2-30 12-36z" fill="url(#' + g + ')" stroke="#ffc2d6" stroke-width="2.4"/>' +
      '<rect x="24" y="8" width="52" height="18" rx="4" fill="url(#' + g + 'l)" stroke="#8a5a14" stroke-width="1.4"/><path d="M30 12v10M40 12v10M50 12v10M60 12v10M70 12v10" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>' +
      '<path d="M20 50v46" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/><path d="M82 84v14" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' + spark(88, 20, 1.2, '#ffd36e') + spark(10, 40, 1, '#fff'), d);
  }
  function playheart() {
    var g = gid(), d = RG(g, [[0, '#ff9aae'], [.45, '#ef2f55'], [1, '#a50f2c']], .35, .3, .85);
    return svg('0 0 100 92', '<ellipse cx="50" cy="90" rx="28" ry="3.2" fill="#000" opacity=".22"/><path d="' + HP + '" fill="url(#' + g + ')" stroke="#8c0c22" stroke-width="1.4"/><path d="M24 26c4-7 13-9 19-4" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="50" cy="47" r="14" fill="#fff" opacity=".95"/><path d="M45 39v16l14-8z" fill="#e5243f"/>' + spark(88, 14, 1.2, '#ffe08a') + spark(10, 20, 1, '#fff'), d);
  }
  /* ================= WEDDING COUPLE (v7.6: bride in lace gown + veil, groom in tuxedo, twig heart, roses, ribbons) ================= */
  function imgArt(src, cls) { return '<img class="' + cls + '" src="' + src + '" alt="" decoding="async" draggable="false">'; }
  function coupleHQ() {
    var cr = gid(), sk = '#fbd9c2', skd = '#f0b996', ink = '#3a2418', dress = gid(), veil = gid(), tux = gid(), bgc = gid(), skirt = gid(), twig = '#8a5a3a';
    var defs = LG(bgc, [[0, '#fffaf0'], [1, '#fbe9ea']]) + LG(dress, [[0, '#ffffff'], [1, '#efe6e0']], 0, 0, 1, 1) + LG(veil, [[0, '#ffffff', .9], [1, '#f6e2ec', .55]], 0, 0, 1, 1) +
      LG(tux, [[0, '#3a3a4c'], [1, '#14141c']], 0, 0, 1, 0) + LG(skirt, [[0, '#ffffff'], [.6, '#f8f1ec'], [1, '#e9dcd6']], 0, 0, 0, 1);
    var o = '<rect width="160" height="210" rx="14" fill="url(#' + bgc + ')"/>';
    // heart twig frame
    var pts = [], i, t, hx, hy;
    for (i = 0; i <= 72; i++) { t = i / 72 * Math.PI * 2; hx = 80 + 16 * Math.pow(Math.sin(t), 3) * 4.5; hy = 70 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 5.2; pts.push([hx, hy]); }
    var pl = function (off, w, col) { return '<polyline points="' + pts.map(function (p, k) { return (p[0] + Math.sin(k * 1.7) * off).toFixed(1) + ',' + (p[1] + Math.cos(k * 2.3) * off).toFixed(1); }).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
    o += pl(0, 3.6, twig) + pl(1.6, 1.8, '#a87650') + pl(-1.4, 1.2, '#6f4528');
    for (i = 2; i < 72; i += 3) { var p = pts[i]; o += leaf(p[0], p[1], (i * 47) % 360, .62 + (i % 4) * .08, i % 2 ? '#5dae62' : '#3f9250'); }
    for (i = 5; i < 72; i += 9) { var q = pts[i]; o += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="1.5" fill="#fff" stroke="#e9b9c8" stroke-width=".5"/>'; }
    // ground shadow
    o += '<ellipse cx="82" cy="190" rx="52" ry="5" fill="#a07a60" opacity=".25"/>';
    // veil (behind bride)
    o += '<path d="M104 52C86 56 82 100 78 150C76 168 74 178 80 184 96 190 118 190 136 184 142 150 136 100 118 54Z" fill="url(#' + veil + ')" stroke="#eadbe2" stroke-width=".8"/>' +
      '<path d="M96 70C92 100 90 140 88 182M112 70C114 100 118 140 122 184" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>';
    // groom
    o += '<rect x="46" y="138" width="11" height="44" rx="3" fill="#1b1b26"/><rect x="60" y="138" width="11" height="44" rx="3" fill="#1b1b26"/><path d="M42 184q4-7 15-4l1 5q-8 4-16-1zM58 184q4-7 15-4l1 5q-8 4-16-1z" fill="#0e0e14"/>';
    o += '<path d="M42 90Q58 80 76 90L80 148H38Z" fill="url(#' + tux + ')"/><path d="M52 86L58 118L64 86Z" fill="#fff"/><path d="M42 90Q47 100 56 118L52 140H38Z M76 90Q71 100 62 118L66 140H80Z" fill="#232330"/>' +
      '<path d="M53 87l5 4 5-4v5l-5 2-5-2z" fill="#fff"/><path d="M58 91l-9-4v8zM58 91l9-4v8z" fill="#17171f"/><circle cx="58" cy="91" r="2.3" fill="#2b2b3a"/><path d="M50 89l3 2" stroke="#6a6a80" stroke-width=".8"/>' +
      '<circle cx="58" cy="106" r="1.1" fill="#8a8aa0"/><circle cx="58" cy="116" r="1.1" fill="#8a8aa0"/>' + rose(47, 104, 3.2, '#ffd2df', '#ff8fb3', '#d9528f') + leaf(44, 108, 150, .4, '#3f9250');
    o += '<path d="M38 94Q32 120 36 142" stroke="url(#' + tux + ')" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="36" cy="144" r="4.6" fill="' + sk + '"/>';
    o += '<path d="M78 94Q92 108 98 122" stroke="url(#' + tux + ')" stroke-width="10" fill="none" stroke-linecap="round"/>';
    o += '<rect x="53" y="74" width="10" height="13" rx="4" fill="' + skd + '"/><ellipse cx="58" cy="62" rx="12.5" ry="14" fill="' + sk + '"/><ellipse cx="45.6" cy="64" rx="2.4" ry="3.4" fill="' + sk + '"/><ellipse cx="70.4" cy="64" rx="2.4" ry="3.4" fill="' + sk + '"/>' +
      '<path d="M45 60C42 42 58 38 70 46 74 52 72 58 71 61 68 54 62 52 56 52 50 52 47 55 45 60Z" fill="#5a3320"/><path d="M52 47q8-5 17 0" stroke="#7a4a30" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="53" cy="63" rx="1.5" ry="1.9" fill="' + ink + '"/><ellipse cx="64" cy="63" rx="1.5" ry="1.9" fill="' + ink + '"/><circle cx="53.5" cy="62.3" r=".5" fill="#fff"/><circle cx="64.5" cy="62.3" r=".5" fill="#fff"/>' +
      '<path d="M50 59q3-2 6-.4M61 58.6q3-1.6 6 .4" stroke="#5a3320" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M54.5 70q3.5 3.4 7 0" stroke="#b5483f" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="49.5" cy="68" rx="3" ry="1.8" fill="#ff9aa8" opacity=".5"/><ellipse cx="67.5" cy="68" rx="3" ry="1.8" fill="#ff9aa8" opacity=".5"/>';
    // bride gown
    o += '<path d="M96 92Q106 86 116 92L120 112 134 186Q106 196 78 186L92 112Z" fill="url(#' + skirt + ')" stroke="#e2d4cc" stroke-width=".9"/>' +
      '<path d="M92 112Q106 120 120 112L120 118Q106 126 92 118Z" fill="#f7ecee" stroke="#e8d2d8" stroke-width=".7"/><path d="M100 94q6 7 12 0" stroke="#efdcd2" stroke-width="1" fill="none"/>';
    var lace = ''; for (i = 0; i < 9; i++) lace += '<path d="M' + (78 + i * 6.3) + ' 186q3.1 7 6.3 0" fill="#fff" stroke="#e6d8d0" stroke-width=".8"/>';
    o += lace;
    [[94, 128], [104, 134], [114, 128], [90, 146], [100, 150], [110, 146], [120, 148], [86, 164], [96, 168], [106, 166], [116, 168], [126, 164], [100, 178], [112, 180], [92, 180]].forEach(function (d, k) {
      o += '<g transform="translate(' + d[0] + ' ' + d[1] + ')" fill="none" stroke="#e5d3cb" stroke-width=".8"><circle r="2.6"/><path d="M0-2.6v5.2M-2.6 0h5.2" opacity=".7"/></g>';
    });
    o += '<path d="M96 120Q92 150 84 184M116 120Q120 150 128 184" stroke="#e5d6cf" stroke-width=".9" fill="none"/>';
    // bride arms + bouquet
    o += '<path d="M97 96Q90 110 100 122" stroke="#fbfbfb" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M115 96Q122 110 110 122" stroke="#fbfbfb" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="101" cy="123" r="3.6" fill="' + sk + '"/><circle cx="109" cy="123" r="3.6" fill="' + sk + '"/>';
    o += '<path d="M104 134l-4-14M106 134l4-14" stroke="#3f9250" stroke-width="2.4" stroke-linecap="round"/><path d="M98 126q-10-4-12 2 7 4 12-2zM112 126q10-4 12 2-7 4-12-2z" fill="#3f9250"/>' +
      rose(104, 120, 6, '#ffe3ec', '#ff93b7', '#d9528f') + rose(96, 126, 5, '#ffd9e4', '#ff7ea8', '#c94682') + rose(112, 126, 5, '#fff0f4', '#ffb3cc', '#d9528f') + rose(104, 129, 4.6, '#ffe3ec', '#ff8fb3', '#c94682') +
      '<circle cx="92" cy="121" r="1.6" fill="#fff"/><circle cx="117" cy="120" r="1.6" fill="#fff"/><path d="M99 134Q104 140 109 134" fill="#ff7ea8" stroke="#c94682" stroke-width=".8"/>';
    // bride head
    o += '<path d="M99 76h10l1 12q-6 4-12 0z" fill="' + skd + '"/><ellipse cx="104" cy="66" rx="12" ry="13.5" fill="' + sk + '"/>' +
      '<path d="M91 66C88 46 104 40 117 48 121 56 118 64 117 68 115 58 109 54 103 54 97 54 93 58 91 66Z" fill="#b97a4a"/><circle cx="104" cy="44" r="6" fill="#b97a4a"/><path d="M96 48q8-6 18 0" stroke="#d29a68" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M92 52Q104 38 116 52Q104 44 92 52Z" fill="#fff" stroke="#eadbe2" stroke-width=".7"/>' + rose(112, 50, 3.4, '#ffe3ec', '#ff8fb3', '#d9528f') + leaf(116, 53, 20, .45, '#3f9250') +
      '<ellipse cx="99" cy="66" rx="1.5" ry="1.9" fill="' + ink + '"/><ellipse cx="110" cy="66" rx="1.5" ry="1.9" fill="' + ink + '"/><circle cx="99.5" cy="65.3" r=".5" fill="#fff"/><circle cx="110.5" cy="65.3" r=".5" fill="#fff"/>' +
      '<path d="M96 62q3-2 6-.4M107 61.6q3-1.6 6 .4" stroke="#8a5a34" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M100.5 72.5q3.5 3.4 7 0" stroke="#d9487a" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="95.5" cy="71" rx="3" ry="1.8" fill="#ff9aa8" opacity=".55"/><ellipse cx="113.5" cy="71" rx="3" ry="1.8" fill="#ff9aa8" opacity=".55"/>' +
      '<circle cx="91.6" cy="70" r="1.6" fill="#fff" stroke="#d6c08a" stroke-width=".5"/><circle cx="116.6" cy="70" r="1.6" fill="#fff" stroke="#d6c08a" stroke-width=".5"/>';
    // floral corners + ribbon bow on top
    var cl = function (x, y, m) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + m + ' 1)">' + leaf(-12, 2, -150, 1.1, '#3f9250') + leaf(10, 0, -30, 1.1, '#4aa356') + leaf(-2, -8, -95, 1, '#3f9250') + rose(0, 0, 11, '#ffe3ec', '#ff93b7', '#d9528f') + rose(-13, 8, 7, '#fff0f4', '#ffb3cc', '#d9528f') + rose(11, 9, 7.5, '#ffd9e4', '#ff7ea8', '#c94682') + '<circle cx="-9" cy="-9" r="1.8" fill="#fff"/><circle cx="14" cy="-4" r="1.6" fill="#fff"/></g>'; };
    o += cl(24, 176, 1) + cl(138, 176, -1) + cl(24, 30, 1) + cl(138, 30, -1);
    o += '<g transform="translate(80 20)"><path d="M0 0C-8-9-22-8-20 0-18 8-6 7 0 0ZM0 0C8-9 22-8 20 0 18 8 6 7 0 0Z" fill="#ff8fb3" stroke="#c94682" stroke-width=".9"/><path d="M-2 4L-10 22L-4 19L-1 25ZM2 4L10 22L4 19L1 25Z" fill="#ff6f9f" stroke="#c94682" stroke-width=".8"/><circle r="3.4" fill="#ff6f9f" stroke="#c94682" stroke-width=".8"/></g>';
    o += miniHeart(36, 56, .13, '#ff7ea8', -15) + miniHeart(128, 60, .1, '#ff9ab8', 15) + miniHeart(122, 36, .08, '#ffb3cc', 10) + spark(30, 100, 1, '#f2c94c') + spark(134, 112, 1.1, '#f2c94c') + spark(44, 40, .8, '#f2c94c');
    o += '<g transform="translate(132 90) rotate(20)"><path d="M0 0C-8-10-14-4-10 2 -6 6 -2 4 0 0ZM0 0C8-10 14-4 10 2 6 6 2 4 0 0Z" fill="#ffd36e" stroke="#d99a1c" stroke-width=".6"/><path d="M0-2v8" stroke="#6a4a1c" stroke-width="1"/></g>';
    return svg('0 0 160 210', o, defs, 'couple-art');
  }
  /* ================= LETTER STYLE ART (v7.6) ================= */
  function letterHeart() {
    var g = gid(), d = LG(g, [[0, '#f3d98a'], [.5, '#c9972e'], [1, '#e8c66a']]), pts = [], i, t, o = '';
    for (i = 0; i <= 60; i++) { t = i / 60 * Math.PI * 2; pts.push([70 + 16 * Math.pow(Math.sin(t), 3) * 3.3, 46 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 3.4]); }
    var pl = function (off, w, col) { return '<polyline points="' + pts.map(function (p, k) { return (p[0] + Math.sin(k * 1.9) * off).toFixed(1) + ',' + (p[1] + Math.cos(k * 2.1) * off).toFixed(1); }).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
    o += pl(0, 2.8, 'url(#' + g + ')') + pl(1.2, 1.2, '#b98724');
    for (i = 1; i < 60; i += 3) { var p = pts[i]; o += leaf(p[0], p[1], (i * 53) % 360, .5 + (i % 3) * .07, i % 2 ? '#2f6b45' : '#3f8a58'); }
    o += rose(70, 22, 8, '#ffe3ec', '#ff93b7', '#d9528f') + rose(52, 80, 9.5, '#ffd0de', '#ff7ea8', '#c94682') + rose(88, 80, 9.5, '#ffe3ec', '#ff93b7', '#d9528f') + rose(70, 86, 10.5, '#ffd0de', '#f4709b', '#c94682') +
      leaf(40, 84, 160, 1, '#2f6b45') + leaf(100, 84, 20, 1, '#2f6b45') + leaf(60, 92, 110, .9, '#3f8a58') + leaf(80, 92, 70, .9, '#3f8a58') +
      miniHeart(70, 44, .2, '#e8506f') + spark(112, 20, 1, '#f2c94c') + spark(28, 24, .8, '#f2c94c');
    return svg('0 0 140 104', o, d, 'ls-art');
  }
  function letterCorner() {
    var o = leaf(14, 40, -150, 1.4, '#2f6b45') + leaf(60, 38, -30, 1.4, '#3f8a58') + leaf(36, 22, -95, 1.2, '#2f6b45') + leaf(6, 30, 175, 1.1, '#3f8a58') + leaf(72, 40, 0, 1.1, '#2f6b45') +
      rose(26, 34, 11, '#ffd0de', '#ff7ea8', '#c94682') + rose(48, 30, 9, '#ffe3ec', '#ff93b7', '#d9528f') + rose(10, 44, 7, '#fff0f4', '#ffb3cc', '#d9528f') + rose(62, 42, 7.5, '#ffd9e4', '#f4709b', '#c94682') +
      '<circle cx="36" cy="14" r="2" fill="#fff"/><circle cx="56" cy="16" r="1.6" fill="#fff"/><circle cx="16" cy="22" r="1.6" fill="#fff"/>';
    return svg('0 0 80 56', o, '', 'ls-art');
  }
  function frames() { return iconPolaroids(); }
  var NEW = { rings: function () { return imgArt('assets/art/rings.webp', 'img-art rings-img'); }, letterHeart: letterHeart, letterCorner: letterCorner, couple: function () { return imgArt('assets/art/couple.webp', 'img-art couple-img'); }, nyRocket: nyRocket, nyCard: nyCard, gift: gift, heart: heart, weddingCard: weddingCard, cake: cake, cakeCard: cakeCard, bear: bear, bearCard: bearCard, catLove: catLove, catCard: catCard, diya: diya, diyaCard: diyaCard, fireworks: fireworks, nyCard: nyCard, tree: tree, xmasCard: xmasCard, book: book, jar: jar, playheart: playheart, frames: frames, themeIcon: themeIcon, iconHeart: iconHeart, iconGift: iconGift, iconCrown: iconCrown, iconClapper: iconClapper, iconBalloons: iconBalloons, iconLetter: iconLetter, iconPolaroids: iconPolaroids, lotus: function () { return svg('-40 -40 80 50', lotus(0, 0, 1, 0), ''); } };
  Object.keys(NEW).forEach(function (k) { A[k] = NEW[k]; });
  /* v7.3: the wish scenes and home slider use these 2D illustrations instead of the live 3D objects */
  if (W.hero3d) { var noop = function () { return function () { }; }; W.hero3d.upgrade = noop; W.hero3d.cards = noop; }
})();
