/* ===== art.js - ORIGINAL inline SVG artwork + icon set (no third-party assets) ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var n = 0; function id() { return 'g' + (++n); }

  var P = {
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    heart: '<path d="M12 20.5s-8.5-5.2-8.5-11A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.5c0 5.8-8.5 11-8.5 11z"/>',
    heartf: '<path fill="currentColor" d="M12 20.5s-8.5-5.2-8.5-11A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.5c0 5.8-8.5 11-8.5 11z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    dots: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    userplus: '<circle cx="10" cy="8" r="4"/><path d="M2.5 21c0-4 3.5-6 7.5-6M18 8v6M15 11h6"/>',
    login: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l4 4-4 4M14 12H3"/>',
    logout: '<path d="M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9"/>',
    crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-9 9"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12h14v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM12 8v13M12 8c-2-4-6-4-5-1 .8 2 5 1 5 1zM12 8c2-4 6-4 5-1-.8 2-5 1-5 1z"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18M10.6 6.1A9.6 9.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.5 7.6C3.9 9.3 2 12 2 12s3.6 7 10 7c1.5 0 2.8-.3 4-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 7l9 6 9-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    play: '<path fill="currentColor" d="M7 4.5v15l13-7.5z"/>',
    pause: '<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    volx: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    arrow: '<path d="M9 6l6 6-6 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-5.5 6.5-5.5s6.5 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.5 2.2 3.5 5.2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    refresh: '<path d="M4 4v6h6M20 20v-6h-6"/><path d="M20 9A8 8 0 0 0 5.6 6.6L4 10M4 15a8 8 0 0 0 14.4 2.4L20 14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>'
  };
  function icon(name, size, extra) {
    size = size || 22;
    return '<svg class="ico" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + (P[name] || '') + '</svg>';
  }

  /* ---------- Illustrations (viewBox-based, scale with CSS) ---------- */
  function heart(c1, c2) {
    var g = id(); c1 = c1 || '#ff4f7d'; c2 = c2 || '#b3123c';
    return '<svg viewBox="0 0 100 92" class="art"><defs><radialGradient id="' + g + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffb3c7"/><stop offset=".3" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient></defs>' +
      '<ellipse cx="50" cy="89" rx="26" ry="3.5" fill="#00000035"/><path d="M50 87C12 58 2 33 19 15 31 3 46 9 50 22 54 9 69 3 81 15 98 33 88 58 50 87z" fill="url(#' + g + ')"/>' +
      '<path d="M50 87C88 58 98 33 81 15 69 3 54 9 50 22 52 40 62 66 50 87z" fill="#00000026"/>' +
      '<path d="M24 24c4-6 12-8 17-3" stroke="#fff" stroke-opacity=".85" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="21" cy="33" r="2.2" fill="#fff" opacity=".7"/></svg>';
  }
  function rose(c) {
    var g = id(); c = c || '#d3153c';
    return '<svg viewBox="0 0 100 100" class="art"><defs><radialGradient id="' + g + '" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ff6b88"/><stop offset=".5" stop-color="' + c + '"/><stop offset="1" stop-color="#5e0016"/></radialGradient></defs>' +
      '<ellipse cx="20" cy="78" rx="17" ry="7" fill="#2e7a3c" transform="rotate(-28 20 78)"/><ellipse cx="82" cy="80" rx="17" ry="7" fill="#3a8a48" transform="rotate(28 82 80)"/>' +
      '<circle cx="50" cy="48" r="38" fill="url(#' + g + ')"/>' +
      '<path d="M50 48c-9-7-4-16 3-16 8 0 13 8 10 16-3 10-18 12-25 4-7-9-2-26 14-28 18-2 30 11 25 28" fill="none" stroke="#4d0010" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M22 44c3-14 16-22 28-20M78 54c-3 15-17 24-30 21" fill="none" stroke="#ff9db2" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  function cake(candles) {
    var g1 = id(), g2 = id(), g3 = id(), n = Math.max(1, Math.min(7, candles || 3)), sp = n > 5 ? 10 : 15, cs = '';
    /* candles are evenly spaced around the exact centre of the top tier (x = 70) */
    for (var i = 1; i <= n; i++) {
      var x = 70 + (i - (n + 1) / 2) * sp, wick = i % 2 ? '#ffffff' : '#ff8fb1';
      cs += '<g><ellipse cx="' + x + '" cy="45" rx="4.6" ry="1.8" fill="#00000026"/><rect x="' + (x - 2.6) + '" y="24" width="5.2" height="21" rx="2.6" fill="' + wick + '"/><rect x="' + (x - 1.6) + '" y="25" width="1.6" height="19" rx=".8" fill="#fff" opacity=".7"/>' +
        '<path d="M' + (x - 2.6) + ' 29l5.2-2.4M' + (x - 2.6) + ' 35l5.2-2.4M' + (x - 2.6) + ' 41l5.2-2.4" stroke="#ff4f7d" stroke-width="1.3" opacity=".55"/>' +
        '<g class="flame"><path d="M' + x + ' 8c4.4 4.4 4.4 9 0 12.6-4.4-3.6-4.4-8.2 0-12.6z" fill="#ffb21c"/><path d="M' + x + ' 12c2.4 2.4 2.4 5 0 7-2.4-2-2.4-4.6 0-7z" fill="#fff3a0"/></g></g>';
    }
    return '<svg viewBox="0 0 140 130" class="art"><defs>' +
      '<linearGradient id="' + g1 + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9cc2"/><stop offset=".35" stop-color="#ffe0ea"/><stop offset=".7" stop-color="#ffc4d8"/><stop offset="1" stop-color="#e4789e"/></linearGradient>' +
      '<linearGradient id="' + g2 + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffc2da"/><stop offset=".35" stop-color="#fff6f9"/><stop offset=".7" stop-color="#ffdce8"/><stop offset="1" stop-color="#eb93b3"/></linearGradient>' +
      '<radialGradient id="' + g3 + '" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff7a8c"/><stop offset="1" stop-color="#a10e2c"/></radialGradient></defs>' +
      '<ellipse cx="70" cy="120" rx="64" ry="9" fill="#00000038"/><ellipse cx="70" cy="113" rx="62" ry="10" fill="#f4d9a8"/><ellipse cx="70" cy="111" rx="60" ry="8.5" fill="#fff0cf"/>' +
      '<path d="M14 80v26c0 6 25 9 56 9s56-3 56-9V80z" fill="url(#' + g1 + ')"/><ellipse cx="70" cy="80" rx="56" ry="10" fill="#fff0f4"/>' +
      '<path d="M14 82c0 9 8 9 8 0 0 12 12 12 12 0 0 14 14 14 14 0 0 10 12 10 12 0 0 14 14 14 14 0 0 10 12 10 12 0 0 12 12 12 12 0 0 10 10 10 10 0 0 7 8 7 8 0V80c0 4-25 6-56 6S14 84 14 80z" fill="#ff7fb0"/>' +
      '<path d="M32 50v26c0 5 17 8 38 8s38-3 38-8V50z" fill="url(#' + g2 + ')"/><ellipse cx="70" cy="50" rx="38" ry="8" fill="#fffafc"/>' +
      '<path d="M32 52c0 7 7 7 7 0 0 10 10 10 10 0 0 12 11 12 11 0 0 9 10 9 10 0 0 10 10 10 10 0 0 8 8 8 8 0V52c0 3-17 5-38 5S32 55 32 52z" fill="#ff9cc2"/>' +
      '<path d="M20 86v16M24 90v10" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' +
      cs +
      [38, 54, 70, 86, 102].map(function (x) { return '<circle cx="' + x + '" cy="51" r="5" fill="url(#' + g3 + ')"/><circle cx="' + (x - 1.6) + '" cy="49.2" r="1.4" fill="#fff" opacity=".85"/>'; }).join('') +
      [24, 46, 70, 94, 116].map(function (x) { return '<circle cx="' + x + '" cy="83" r="4.6" fill="url(#' + g3 + ')"/><circle cx="' + (x - 1.4) + '" cy="81.6" r="1.2" fill="#fff" opacity=".85"/>'; }).join('') + '</svg>';
  }
  function gift(c1, c2) {
    var a = id(), b = id(), c = id(); c1 = c1 || '#d81f45'; c2 = c2 || '#ffcf4d';
    return '<svg viewBox="0 0 120 120" class="art"><defs>' +
      '<linearGradient id="' + a + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff6a86"/><stop offset=".45" stop-color="' + c1 + '"/><stop offset="1" stop-color="#8f0d2a"/></linearGradient>' +
      '<linearGradient id="' + b + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="' + c2 + '"/><stop offset="1" stop-color="#c98a0c"/></linearGradient>' +
      '<linearGradient id="' + c + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a96"/><stop offset="1" stop-color="#c3163b"/></linearGradient></defs>' +
      '<ellipse cx="60" cy="112" rx="48" ry="7" fill="#00000040"/>' +
      '<rect x="14" y="50" width="92" height="60" rx="6" fill="url(#' + a + ')"/><rect x="8" y="34" width="104" height="22" rx="6" fill="url(#' + c + ')"/><path d="M10 52h100v4H10z" fill="#00000030"/>' +
      '<rect x="52" y="34" width="16" height="76" fill="url(#' + b + ')"/>' +
      '<path d="M60 34C40 6 16 14 30 30c6 8 24 4 30 4zM60 34c20-28 44-20 30-4-6 8-24 4-30 4z" fill="url(#' + b + ')" stroke="#c98a0c" stroke-width="2"/><circle cx="60" cy="34" r="7.5" fill="url(#' + b + ')" stroke="#c98a0c" stroke-width="1.5"/>' +
      '<path d="M20 62v42M12 40h40" stroke="#fff" stroke-opacity=".32" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="31" r="2.2" fill="#fff" opacity=".9"/></svg>';
  }
  function tree() {
    var a = id(), b = id(), t = id();
    return '<svg viewBox="0 0 120 120" class="art"><defs><linearGradient id="' + a + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd38a"/><stop offset="1" stop-color="#1f8a4c"/></linearGradient><linearGradient id="' + b + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#e7a112"/></linearGradient><linearGradient id="' + t + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b0733f"/><stop offset="1" stop-color="#7a4a22"/></linearGradient></defs>' +
      '<ellipse cx="60" cy="112" rx="40" ry="6" fill="#00000030"/><rect x="52" y="94" width="16" height="16" rx="2" fill="url(#' + t + ')"/>' +
      '<path d="M60 36L26 74h68zM60 18L30 54h60zM60 56L18 98h84z" fill="url(#' + a + ')" stroke="#177040" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M60 4l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="url(#' + b + ')" stroke="#c98a0c" stroke-width="1.2"/>' +
      '<circle cx="48" cy="48" r="4" fill="#ff4d6d"/><circle cx="70" cy="40" r="3.4" fill="#ffd54d"/><circle cx="38" cy="82" r="4.4" fill="#ffd54d"/><circle cx="62" cy="76" r="4" fill="#ff4d6d"/><circle cx="82" cy="90" r="4.4" fill="#6ec1ff"/><circle cx="56" cy="62" r="3" fill="#6ec1ff"/>' +
      '<path d="M44 40l-6 14M56 22l-5 8" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  function diya() {
    var a = id(), f = id();
    return '<svg viewBox="0 0 120 120" class="art"><defs><linearGradient id="' + a + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset="1" stop-color="#c2531a"/></linearGradient><radialGradient id="' + f + '" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff6b0"/><stop offset=".5" stop-color="#ffb02e"/><stop offset="1" stop-color="#ff6a1a"/></radialGradient></defs>' +
      '<ellipse cx="60" cy="108" rx="46" ry="6" fill="#00000030"/>' +
      '<circle cx="60" cy="46" r="30" fill="#ffd36e" opacity=".25"/>' +
      '<path d="M60 14c14 14 16 26 6 36-4 4-14 4-12-6 1-6 6-8 6-14 0-4-2-10 0-16z" fill="url(#' + f + ')" class="flame"/>' +
      '<path d="M10 62h100c0 26-22 44-50 44S10 88 10 62z" fill="url(#' + a + ')" stroke="#8a3a0e" stroke-width="2"/><path d="M10 62h100" stroke="#ffe1a0" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M26 72c6 14 18 22 34 22" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="60" cy="80" r="5" fill="#ffe1a0"/><circle cx="40" cy="78" r="3" fill="#ffe1a0"/><circle cx="80" cy="78" r="3" fill="#ffe1a0"/></svg>';
  }
  function fireworks() {
    var a = id();
    var rays = function (cx, cy, r, col) { var o = ''; for (var i = 0; i < 10; i++) { var an = i * Math.PI / 5, x1 = cx + Math.cos(an) * r * .35, y1 = cy + Math.sin(an) * r * .35, x2 = cx + Math.cos(an) * r, y2 = cy + Math.sin(an) * r; o += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3.2" fill="' + col + '"/>'; } return o; };
    return '<svg viewBox="0 0 120 120" class="art"><defs><radialGradient id="' + a + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffb02e"/></radialGradient></defs>' +
      rays(40, 44, 34, '#ff6fa8') + rays(84, 62, 28, '#ffd36e') + rays(52, 92, 20, '#6ec1ff') + '<circle cx="40" cy="44" r="6" fill="url(#' + a + ')"/><circle cx="84" cy="62" r="5" fill="url(#' + a + ')"/><circle cx="52" cy="92" r="4" fill="url(#' + a + ')"/></svg>';
  }
  function bearText(t) {
    var w = String(t).split(' '), mid = Math.ceil(w.length / 2), a = w.slice(0, mid).join(' '), b = w.slice(mid).join(' ');
    var fs = Math.max(9, Math.min(14, 120 / Math.max(a.length, b.length, 1)));
    return '<text text-anchor="middle" font-family="Great Vibes,Brush Script MT,cursive" font-size="' + fs + '" fill="#fff" transform="rotate(-8) translate(0 -2)"><tspan x="0">' + W.esc(a) + '</tspan>' + (b ? '<tspan x="0" dy="' + (fs + 1) + '">' + W.esc(b) + '</tspan>' : '') + '</text>';
  }
  function bear(text) {
    var h = id(), f = id();
    return '<svg viewBox="0 0 150 170" class="art"><defs><radialGradient id="' + f + '" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffe6bd"/><stop offset=".5" stop-color="#f6cf98"/><stop offset="1" stop-color="#c9915a"/></radialGradient></defs><defs><radialGradient id="' + h + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ff6b6b"/><stop offset="1" stop-color="#a50f26"/></radialGradient></defs>' +
      '<ellipse cx="75" cy="162" rx="52" ry="7" fill="#00000030"/>' +
      '<circle cx="38" cy="32" r="17" fill="#f1c488"/><circle cx="38" cy="32" r="9" fill="#ffe3bc"/><circle cx="112" cy="32" r="17" fill="#f1c488"/><circle cx="112" cy="32" r="9" fill="#ffe3bc"/>' +
      '<ellipse cx="75" cy="128" rx="46" ry="36" fill="url(#' + f + ')"/><circle cx="75" cy="64" r="44" fill="url(#' + f + ')"/><ellipse cx="58" cy="40" rx="14" ry="7" fill="#fff" opacity=".35" transform="rotate(-25 58 40)"/>' +
      '<ellipse cx="75" cy="78" rx="19" ry="14" fill="#fff0d6"/><ellipse cx="75" cy="72" rx="7" ry="5" fill="#5b2a14"/><path d="M75 77v5M68 84c4 4 10 4 14 0" stroke="#5b2a14" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="56" cy="58" r="4.5" fill="#2a1208"/><circle cx="94" cy="58" r="4.5" fill="#2a1208"/><circle cx="54.5" cy="56.5" r="1.4" fill="#fff"/><circle cx="92.5" cy="56.5" r="1.4" fill="#fff"/>' +
      '<ellipse cx="46" cy="74" rx="6" ry="3.5" fill="#ff9aa8" opacity=".6"/><ellipse cx="104" cy="74" rx="6" ry="3.5" fill="#ff9aa8" opacity=".6"/>' +
      '<ellipse cx="34" cy="122" rx="14" ry="22" fill="#f1c488" transform="rotate(20 34 122)"/><ellipse cx="116" cy="122" rx="14" ry="22" fill="#f1c488" transform="rotate(-20 116 122)"/>' +
      '<g transform="translate(75 122) rotate(-8)"><path d="M0 28C-40 6-46-18-26-30-14-38-2-32 0-20 2-32 14-38 26-30 46-18 40 6 0 28z" fill="url(#' + h + ')"/>' +
      (text ? bearText(text) : '') + '</g></svg>';
  }
  function rings() {
    var g = id();
    return '<svg viewBox="0 0 140 110" class="art"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".5" stop-color="#f1b422"/><stop offset="1" stop-color="#a86a05"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="62" rx="34" ry="38" fill="none" stroke="url(#' + g + ')" stroke-width="9" transform="rotate(-18 50 62)"/><ellipse cx="90" cy="62" rx="34" ry="38" fill="none" stroke="url(#' + g + ')" stroke-width="9" transform="rotate(18 90 62)"/>' +
      '<path d="M70 14l5 9-5 9-5-9z" fill="#fff" opacity=".9"/><circle cx="70" cy="18" r="3" fill="#cfefff"/></svg>';
  }
  function couple() {
    var a = id(), b = id(), c = id(), sk = '#f7d0b4', ink = '#3a2418';
    var face = function (x, y) { return '<ellipse cx="' + (x - 6) + '" cy="' + (y + 2) + '" rx="1.9" ry="2.3" fill="' + ink + '"/><ellipse cx="' + (x + 6) + '" cy="' + (y + 2) + '" rx="1.9" ry="2.3" fill="' + ink + '"/><circle cx="' + (x - 5.4) + '" cy="' + (y + 1.2) + '" r=".6" fill="#fff"/><circle cx="' + (x + 6.6) + '" cy="' + (y + 1.2) + '" r=".6" fill="#fff"/><path d="M' + (x - 9) + ' ' + (y - 4) + 'q3-2 6 0M' + (x + 3) + ' ' + (y - 4) + 'q3-2 6 0" stroke="' + ink + '" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M' + (x - 4) + ' ' + (y + 9) + 'q4 4 8 0" stroke="#b5483c" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="' + (x - 9) + '" cy="' + (y + 6.5) + '" r="2.6" fill="#f29a8c" opacity=".55"/><circle cx="' + (x + 9) + '" cy="' + (y + 6.5) + '" r="2.6" fill="#f29a8c" opacity=".55"/>'; };
    return '<svg viewBox="0 0 150 190" class="art"><defs>' +
      '<linearGradient id="' + a + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f3d66"/><stop offset="1" stop-color="#1c2644"/></linearGradient>' +
      '<linearGradient id="' + b + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f79a86"/><stop offset="1" stop-color="#e8705f"/></linearGradient>' +
      '<linearGradient id="' + c + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9a868"/><stop offset="1" stop-color="#b9824a"/></linearGradient></defs>' +
      '<ellipse cx="75" cy="181" rx="62" ry="6" fill="#00000026"/>' +
      /* bride hair (back) */
      '<path d="M84 38C80 8 120 8 118 38c4 14 0 22 4 34 2 8-2 14-8 16-4-6-10-8-14-6-4-2-10 0-14 6-6-2-8-10-6-18 4-10-2-20 0-32z" fill="url(#' + c + ')"/>' +
      /* groom legs, shoes */
      '<rect x="40" y="120" width="12" height="52" rx="3" fill="#1d2744"/><rect x="54" y="120" width="12" height="52" rx="3" fill="#1d2744"/><ellipse cx="45" cy="173" rx="9" ry="4.5" fill="#15151c"/><ellipse cx="62" cy="173" rx="9" ry="4.5" fill="#15151c"/>' +
      /* groom jacket + arms */
      '<path d="M32 70q21-12 42 0l2 56H30z" fill="url(#' + a + ')"/><path d="M24 74q4-6 10-6l2 52h-8z" fill="url(#' + a + ')"/><path d="M82 74q-4-6-10-6l-2 52h8z" fill="url(#' + a + ')"/><circle cx="31" cy="124" r="4.2" fill="' + sk + '"/><circle cx="75" cy="124" r="4.2" fill="' + sk + '"/>' +
      '<path d="M44 66l9 30 9-30z" fill="#fff"/><path d="M44 66l5 14-7 6zM62 66l-5 14 7 6z" fill="#27355c"/><path d="M46 70l7-3 7 3-7 4z" fill="#14141a"/><path d="M45 67l-5 3 5 3zM61 67l5 3-5 3z" fill="#14141a"/><circle cx="53" cy="70" r="1.8" fill="#2b2b35"/>' +
      '<circle cx="53" cy="100" r="1.2" fill="#0d1226"/><circle cx="53" cy="109" r="1.2" fill="#0d1226"/><path d="M36 76q2 20 1 40" stroke="#ffffff22" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      /* groom head */
      '<rect x="47" y="55" width="12" height="13" rx="4" fill="' + sk + '"/><ellipse cx="53" cy="40" rx="15.5" ry="16.5" fill="' + sk + '"/><circle cx="37.6" cy="42" r="3" fill="' + sk + '"/><circle cx="68.4" cy="42" r="3" fill="' + sk + '"/>' +
      '<path d="M37 40C33 20 54 12 68 24c3 6 1 12 1 16-3-8-10-12-18-12-6 0-11 4-14 12z" fill="#6a3b24"/><path d="M44 22q8-6 18 0" stroke="#8a5434" stroke-width="2" fill="none" stroke-linecap="round"/>' + face(53, 41) +
      /* bride dress */
      '<path d="M82 74q18-10 36 0l6 28 18 74q-42 12-84 0l18-74z" fill="url(#' + b + ')"/><path d="M82 74l-8 22 6 10 6-14zM118 74l8 22-6 10-6-14z" fill="#f08674"/><path d="M96 70l4 12 4-12z" fill="' + sk + '"/>' +
      '<path d="M92 104q-4 36-14 70M108 104q4 36 14 70M100 112v66" stroke="#d9604f" stroke-width="1.2" fill="none" opacity=".55"/><path d="M90 74q4 4 10 4t10-4" stroke="#fbc0b0" stroke-width="1.4" fill="none"/>' +
      '<circle cx="82" cy="106" r="4.2" fill="' + sk + '"/><circle cx="118" cy="106" r="4.2" fill="' + sk + '"/>' +
      /* bouquet */
      '<path d="M100 120l-2-20M100 120l6-18" stroke="#4a8a4a" stroke-width="2" stroke-linecap="round"/><path d="M98 104c-12-6-18 0-16 8 8 2 14-2 16-8zM102 104c12-6 18 0 16 8-8 2-14-2-16-8z" fill="#3f9a4a" stroke="#2c7a38" stroke-width=".8"/>' +
      '<circle cx="94" cy="100" r="4.6" fill="#e9435a"/><circle cx="105" cy="98" r="4.2" fill="#ff7a90"/><circle cx="100" cy="94" r="3.8" fill="#e9435a"/><circle cx="92.6" cy="98.6" r="1.2" fill="#fff" opacity=".6"/><circle cx="104" cy="96.8" r="1.1" fill="#fff" opacity=".6"/>' +
      '<circle cx="88" cy="112" r="1.7" fill="#e9435a"/><circle cx="112" cy="112" r="1.7" fill="#e9435a"/><circle cx="85" cy="108" r="1.4" fill="#ff7a90"/>' +
      /* bride head */
      '<rect x="95" y="55" width="10" height="13" rx="4" fill="' + sk + '"/><ellipse cx="100" cy="40" rx="14.5" ry="16.5" fill="' + sk + '"/>' +
      '<path d="M85 40C83 18 117 18 115 40c-2-8-6-14-13-14l-6 1c-5 2-9 7-11 13z" fill="url(#' + c + ')"/><path d="M84 42c-3 8 0 18 4 22-4-12-2-18 0-22zM116 42c3 8 0 18-4 22 4-12 2-18 0-22z" fill="url(#' + c + ')"/>' +
      '<circle cx="85.5" cy="48" r="2" fill="#fff" stroke="#d6c08a" stroke-width=".6"/><circle cx="114.5" cy="48" r="2" fill="#fff" stroke="#d6c08a" stroke-width=".6"/>' + face(100, 41) +
      '</svg>';
  }
  function envelope(seal) {
    var a = id(), b = id();
    return '<svg viewBox="0 0 140 110" class="art"><defs><linearGradient id="' + a + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3c1"/><stop offset="1" stop-color="#e2b583"/></linearGradient><linearGradient id="' + b + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3de"/><stop offset="1" stop-color="#f1cd9d"/></linearGradient><radialGradient id="' + b + 's" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff6b86"/><stop offset="1" stop-color="#8c0a22"/></radialGradient></defs>' +
      '<ellipse cx="70" cy="104" rx="56" ry="5" fill="#00000030"/><rect x="8" y="22" width="124" height="80" rx="8" fill="url(#' + a + ')"/><path d="M8 100l48-44M132 100L84 56" stroke="#d3a46d" stroke-width="2"/><path d="M8 28l62 44 62-44v-4a8 8 0 0 0-8-8H16a8 8 0 0 0-8 8z" fill="url(#' + b + ')"/><path d="M8 30l62 44 62-44" stroke="#00000020" stroke-width="3" fill="none"/>' +
      (seal !== false ? '<circle cx="70" cy="70" r="15" fill="url(#' + b + 's)"/><circle cx="70" cy="70" r="11.5" fill="none" stroke="#ffffff55" stroke-width="1.2"/><path d="M70 79s-9-5.5-9-10.5a4.6 4.6 0 0 1 9-1.6 4.6 4.6 0 0 1 9 1.6c0 5-9 10.5-9 10.5z" fill="#ffc2d0"/><circle cx="64" cy="63" r="2.2" fill="#fff" opacity=".6"/>' : '') + '</svg>';
  }
  function vinyl() {
    return '<svg viewBox="0 0 100 100" class="art"><circle cx="50" cy="50" r="46" fill="#15101a"/><circle cx="50" cy="50" r="36" fill="none" stroke="#2c2434" stroke-width="2"/><circle cx="50" cy="50" r="28" fill="none" stroke="#2c2434" stroke-width="2"/><circle cx="50" cy="50" r="16" fill="#ff7fb0"/><circle cx="50" cy="50" r="3.5" fill="#15101a"/><path d="M20 30a36 36 0 0 1 22-14" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  }
  function jar() {
    return '<svg viewBox="0 0 100 120" class="art"><rect x="26" y="8" width="48" height="14" rx="4" fill="#d9a441"/><path d="M22 24h56v12c10 6 12 18 12 36v30a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10V72c0-18 2-30 12-36z" fill="#ffe9ef" fill-opacity=".28" stroke="#ffd7e2" stroke-width="2.5"/>' +
      [[34, 98, 8], [52, 92, 9], [68, 98, 7], [44, 80, 8], [62, 78, 9], [30, 66, 7], [50, 62, 8], [70, 64, 7]].map(function (h, i) { return '<path transform="translate(' + (h[0] - h[2]) + ' ' + (h[1] - h[2]) + ') scale(' + (h[2] / 50) + ')" d="M50 87C12 58 2 33 19 15 31 3 46 9 50 22 54 9 69 3 81 15 98 33 88 58 50 87z" fill="' + (i % 2 ? '#ffc23c' : '#ff5a86') + '"/>'; }).join('') + '</svg>';
  }
  function book() {
    return '<svg viewBox="0 0 140 100" class="art"><path d="M70 22C54 10 30 10 12 18v66c18-8 42-8 58 4 16-12 40-12 58-4V18C110 10 86 10 70 22z" fill="#f5e3c4" stroke="#b8893c" stroke-width="3"/><path d="M70 22v66" stroke="#b8893c" stroke-width="2.5"/><path d="M24 34c12-4 28-3 40 3M24 46c12-4 28-3 40 3M76 37c12-6 28-7 40-3M76 49c12-6 28-7 40-3" stroke="#c9a46a" stroke-width="2.5" fill="none" stroke-linecap="round"/><g transform="translate(52 -2) scale(.36)"><path d="M50 87C12 58 2 33 19 15 31 3 46 9 50 22 54 9 69 3 81 15 98 33 88 58 50 87z" fill="#ff9a3c"/></g></svg>';
  }
  function frames() {
    return '<svg viewBox="0 0 140 110" class="art"><path d="M30 2v22M110 2v22" stroke="#e8b0c0" stroke-width="2"/><g transform="rotate(-6 40 56)"><rect x="8" y="22" width="60" height="72" rx="3" fill="#fff"/><rect x="14" y="28" width="48" height="48" fill="#f5b3c8"/><circle cx="38" cy="46" r="9" fill="#fff0f4"/><path d="M20 76c2-14 36-14 36 0z" fill="#fff0f4"/></g><g transform="rotate(6 100 56)"><rect x="72" y="22" width="60" height="72" rx="3" fill="#fff"/><rect x="78" y="28" width="48" height="48" fill="#c8b3f5"/><circle cx="102" cy="46" r="9" fill="#fff0f4"/><path d="M84 76c2-14 36-14 36 0z" fill="#fff0f4"/></g></svg>';
  }
  function playheart() {
    var g = id();
    return '<svg viewBox="0 0 100 92" class="art"><defs><radialGradient id="' + g + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ff6f9c"/><stop offset="1" stop-color="#b3123c"/></radialGradient></defs><path d="M50 87C12 58 2 33 19 15 31 3 46 9 50 22 54 9 69 3 81 15 98 33 88 58 50 87z" fill="url(#' + g + ')" stroke="#ffd3e0" stroke-width="2"/><path d="M42 32v28l24-14z" fill="#fff"/></svg>';
  }
  function balloon(c) {
    var g = id(); c = c || '#ff7fb0';
    return '<svg viewBox="0 0 60 100" class="art"><defs><radialGradient id="' + g + '" cx="35%" cy="28%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="' + c + '"/><stop offset="1" stop-color="#7a1040"/></radialGradient></defs><ellipse cx="30" cy="34" rx="24" ry="30" fill="url(#' + g + ')"/><path d="M30 64l-4 7h8z" fill="' + c + '"/><path d="M30 71c-6 10 6 16 0 28" stroke="#fff" stroke-opacity=".6" fill="none" stroke-width="1.6"/><ellipse cx="21" cy="21" rx="5" ry="9" fill="#fff" opacity=".6" transform="rotate(20 21 21)"/></svg>';
  }
  function logoMark() {
    var g = id();
    return '<svg viewBox="0 0 80 60" class="art"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#e09a10"/></linearGradient></defs><path d="M40 56C12 36 4 20 14 9 22 2 34 6 40 16 46 6 58 2 66 9 76 20 68 36 40 56z" fill="none" stroke="url(#' + g + ')" stroke-width="5" stroke-linejoin="round"/><circle cx="68" cy="8" r="2.6" fill="#ffe08a"/></svg>';
  }

  /* ---- v6.1 illustrated greeting-card art (reference style) ---- */
  function flower5(cx, cy, r, fill, stroke, ctr) {
    var o = ''; for (var i = 0; i < 5; i++) { var a = i * 72 - 90; o += '<ellipse cx="' + cx + '" cy="' + (cy - r * .62) + '" rx="' + (r * .46) + '" ry="' + (r * .62) + '" transform="rotate(' + a + ' ' + cx + ' ' + cy + ') rotate(90 ' + cx + ' ' + cy + ')" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width=".8"/>'; }
    return o.replace(/rotate\(90 [^)]*\)/g, '') + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .22) + '" fill="' + (ctr || '#f1d36b') + '"/>';
  }
  function leafAt(x, y, rot, s, col) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')" d="M0 0C4-6 10-6 14 0 10 6 4 6 0 0z" fill="' + col + '"/>'; }
  function annivCard() {
    var g = id(), sk = '#f6d2bb';
    var corner = function (sx) { var t = 'translate(' + (sx < 0 ? 120 : 0) + ' 0) scale(' + sx + ' 1)'; return '<g transform="' + t + '">' + leafAt(6, 20, 50, 1.2, '#7fb07a') + leafAt(14, 10, 20, 1.1, '#8cc08a') + leafAt(4, 34, 80, 1, '#6fa56c') + leafAt(22, 18, 5, 1, '#9acb96') + flower5(11, 9, 11, '#ffffff', '#d8e6d6', '#e9d98a') + flower5(26, 4, 6, '#ffffff', '#d8e6d6', '#e9d98a') + '</g>'; };
    return '<svg viewBox="0 0 120 120" class="art card-art"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f3e4"/><stop offset=".55" stop-color="#f7fbf4"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>' +
      '<rect width="120" height="120" rx="12" fill="url(#' + g + ')"/>' + corner(1) + corner(-1) +
      '<text x="60" y="26" text-anchor="middle" font-size="7.5" letter-spacing="1.6" fill="#2c2c34" font-family="Poppins,sans-serif" font-weight="600">HAPPY</text>' +
      '<text x="60" y="40" text-anchor="middle" font-size="16" fill="#241b2b" font-family="\'Dancing Script\',\'Brush Script MT\',cursive" font-style="italic" font-weight="700">Anniversary</text>' +
      '<path d="M32 45c10-4 20 4 28 0s18-4 28 0" stroke="#8a1f3a" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
      /* woman */
      '<path d="M37 64C35 50 57 48 55 64c3 14 2 28-3 38H39C34 90 35 76 37 64z" fill="#3a2418"/>' +
      '<rect x="43" y="68" width="7" height="8" fill="' + sk + '"/><ellipse cx="46" cy="62" rx="7.2" ry="8.6" fill="' + sk + '"/>' +
      '<path d="M38.5 60c1-8 14-10 15 0-3-4-9-6-15 0z" fill="#3a2418"/>' +
      '<path d="M36 79q10-6 20 0l4 22 4 19H28l4-19z" fill="#ffffff" stroke="#dfe3df" stroke-width=".8"/><path d="M36 79q4 4 10 3t10-3" fill="none" stroke="#dfe3df" stroke-width=".8"/>' +
      '<path d="M40 100c-2 8-4 14-6 20M52 100c2 8 4 14 6 20" stroke="#e5e8e5" stroke-width=".8" fill="none"/>' +
      '<path d="M43 76q3 1.5 6 0" stroke="#d6a98e" stroke-width=".6" fill="none"/><circle cx="46" cy="76.5" r="1" fill="#e8d6a0"/>' +
      /* man */
      '<rect x="69" y="64" width="6" height="8" fill="' + sk + '"/><ellipse cx="72" cy="58" rx="7" ry="8.4" fill="' + sk + '"/>' +
      '<path d="M64.6 56c0-9 14-11 15 0-2-3-5-4-8-4-3 0-5 1-7 4z" fill="#1d1b22"/>' +
      '<path d="M60 120l1-40q11-8 22 0l2 40z" fill="#1d1d24"/><path d="M67.5 71L72 86l4.5-15" fill="#fff"/><path d="M67 71l5 14-5 2zM77 71l-5 14 5 2z" fill="#34343c"/>' +
      '<path d="M72 86v34" stroke="#34343c" stroke-width=".8"/><circle cx="70.4" cy="94" r=".8" fill="#777"/><circle cx="70.4" cy="101" r=".8" fill="#777"/>' +
      /* bouquet */
      '<path d="M56 90l-3 12M58 90l2 11" stroke="#5e9a5a" stroke-width="1.6" stroke-linecap="round"/>' +
      flower5(54, 88, 4.2, '#fff', '#d9d9d9') + flower5(60, 90, 3.6, '#fff', '#d9d9d9') + flower5(57, 85, 3.2, '#fff', '#d9d9d9') + leafAt(60, 95, 60, .6, '#6fa56c') +
      [[26, 74], [92, 62], [28, 100], [96, 94]].map(function (h, i) { return '<path transform="translate(' + h[0] + ' ' + h[1] + ') scale(' + (i % 2 ? .5 : .65) + ')" d="M0 4c-6-6-3-10 0-7 3-3 6 1 0 7z" fill="#ef2f3f"/>'; }).join('') + '</svg>';
  }
  function weddingCard() {
    var ink = '#3b2a45', bg = '#f8f4ec', c = id();
    var spark = function (x, y, s) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-5Q.8-.8 5 0 .8.8 0 5-.8.8-5 0-.8-.8 0-5z" fill="none" stroke="' + ink + '" stroke-width="1"/>'; };
    var lf = function (x, y, r, s) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0C3-8 9-8 12 0 9 8 3 8 0 0z" fill="' + bg + '" stroke="' + ink + '" stroke-width="1.1"/><path d="M1 0h9" stroke="' + ink + '" stroke-width=".8"/></g>'; };
    var sprig = function (x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0q8-14 10-30" fill="none" stroke="' + ink + '" stroke-width="1.1"/>' + lf(3, -9, -150, .8) + lf(6, -16, -30, .8) + lf(8, -22, -150, .75) + lf(10, -29, -80, .8) + '</g>'; };
    var fl = '';
    for (var i = 0; i < 5; i++) { fl += '<ellipse cx="0" cy="-8" rx="5" ry="7.5" transform="rotate(' + (i * 72) + ')" fill="' + bg + '" stroke="' + ink + '" stroke-width="1.1"/>'; }
    return '<svg viewBox="0 0 120 120" class="art card-art"><defs><clipPath id="' + c + '"><rect x="0" y="62" width="62" height="60"/></clipPath></defs>' +
      '<rect width="120" height="120" rx="12" fill="' + bg + '"/>' +
      sprig(18, 58, -12) + sprig(100, 100, 18) + sprig(84, 112, -30) +
      /* ring 2 (with diamond) */
      '<g transform="rotate(10 76 66)"><ellipse cx="76" cy="66" rx="20" ry="30" fill="none" stroke="' + ink + '" stroke-width="2"/><ellipse cx="76" cy="64" rx="15" ry="25" fill="none" stroke="' + ink + '" stroke-width="1.5"/><path d="M92 54q2 12-1 24" stroke="' + ink + '" stroke-width="1.1" fill="none"/></g>' +
      /* ring 1 */
      '<g transform="rotate(-18 50 78)"><ellipse cx="50" cy="78" rx="21" ry="27" fill="' + bg + '" stroke="' + ink + '" stroke-width="2"/><ellipse cx="50" cy="75" rx="15" ry="21" fill="none" stroke="' + ink + '" stroke-width="1.5"/><path d="M32 86q4 14 17 18" stroke="' + ink + '" stroke-width="1.1" fill="none"/></g>' +
      /* weave: ring 2 over ring 1 */
      '<g clip-path="url(#' + c + ')"><g transform="rotate(10 76 66)"><path d="M56 70q2 22 20 26" stroke="' + ink + '" stroke-width="2" fill="none"/><path d="M61 68q2 16 15 20" stroke="' + ink + '" stroke-width="1.5" fill="none"/></g></g>' +
      /* diamond */
      '<g transform="translate(76 24)"><path d="M-12-6L-7-13h14l5 7-12 16z" fill="#fff" stroke="' + ink + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M-12-6h24M-7-13l3 7 4 16 4-16 3-7M-4-6l4-7 4 7" fill="none" stroke="' + ink + '" stroke-width="1"/></g>' +
      /* flower */
      '<g transform="translate(34 56)">' + fl + '<circle r="2.4" fill="' + bg + '" stroke="' + ink + '" stroke-width="1"/></g>' + lf(22, 66, 150, .9) + lf(26, 48, -150, .9) + lf(44, 46, -60, .8) + lf(24, 58, 180, .8) +
      spark(48, 20, 1.2) + spark(100, 32, 1.1) + spark(104, 62, 1.3) + spark(14, 96, 1) + spark(62, 104, 1) + '</svg>';
  }
  function nyCard() {
    var a = id(), bgid = id();
    var burst = function (cx, cy, r, n, c1, c2) {
      var o = '';
      for (var i = 0; i < n; i++) {
        var an = i * 2 * Math.PI / n + (r % 7) * .1, x1 = cx + Math.cos(an) * r * .22, y1 = cy + Math.sin(an) * r * .22, x2 = cx + Math.cos(an) * r, y2 = cy + Math.sin(an) * r, col = i % 2 ? c1 : c2;
        o += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="1.1" stroke-linecap="round" opacity=".95"/><circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="1.2" fill="#fff"/>';
        var m = .62; o += '<circle cx="' + (cx + Math.cos(an + .08) * r * m).toFixed(1) + '" cy="' + (cy + Math.sin(an + .08) * r * m).toFixed(1) + '" r=".7" fill="' + col + '"/>';
      }
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .55) + '" fill="url(#' + a + ')" opacity=".45"/>' + o + '<circle cx="' + cx + '" cy="' + cy + '" r="2.2" fill="#fff"/>';
    };
    return '<svg viewBox="0 0 120 120" class="art card-art"><defs><linearGradient id="' + bgid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07061a"/><stop offset="1" stop-color="#1c1240"/></linearGradient><radialGradient id="' + a + '"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="120" height="120" rx="12" fill="url(#' + bgid + ')"/>' +
      burst(34, 36, 24, 18, '#9fe3ff', '#c9b8ff') + burst(84, 30, 28, 22, '#ffd36e', '#ff8a4c') + burst(58, 68, 26, 20, '#ff6fa8', '#ffd0e4') + burst(100, 78, 17, 14, '#c78bff', '#ffffff') + burst(22, 86, 15, 12, '#6ee7d0', '#ffffff') +
      '<path d="M52 118q2-14 6-24M82 118q-1-8 2-14" stroke="#ffd36e" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".8"/>' +
      [[8, 12], [108, 14], [70, 12], [14, 62], [110, 52], [46, 100], [92, 106], [66, 96], [30, 108]].map(function (d, i) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (.7 + (i % 3) * .4) + '" fill="#ffe9a6"/>'; }).join('') + '</svg>';
  }
  function xmasCard() {
    var g = id(), d = id(), t = id(), s = id(), bg = id();
    function tier(top, bot, hw, nS) {
      var cx = 60, r = (hw * 2) / nS / 2, p = 'M' + cx + ' ' + top + 'L' + (cx + hw) + ' ' + bot;
      for (var i = 0; i < nS; i++) p += 'A' + r.toFixed(2) + ' ' + (r * .85).toFixed(2) + ' 0 0 1 ' + (cx + hw - (i + 1) * 2 * r).toFixed(2) + ' ' + bot;
      return p + 'Z';
    }
    var T = [[13, 38, 17, 3], [28, 60, 26, 4], [48, 83, 36, 5], [68, 103, 46, 6]];
    var tiers = T.slice().reverse().map(function (q) { return '<path d="' + tier(q[0] + 3, q[1] + 3.5, q[2], q[3]) + '" fill="url(#' + d + ')"/><path d="' + tier(q[0], q[1], q[2], q[3]) + '" fill="url(#' + g + ')" stroke="#2f8a22" stroke-width="1" stroke-linejoin="round"/>'; }).join('');
    var gar = ['M44 36Q60 41 77 29', 'M36 56Q60 66 86 46', 'M26 78Q60 92 96 64', 'M14 98Q60 114 104 84'].map(function (q) { return '<path d="' + q + '" fill="none" stroke="#e8a22a" stroke-width="2.3" stroke-linecap="round"/><path d="' + q + '" fill="none" stroke="#ffe08a" stroke-width=".7" stroke-linecap="round" transform="translate(0 -.8)"/>'; }).join('');
    var B = [[64, 34, '#ff4f6a'], [52, 59, '#4aa8ff'], [74, 55, '#ffd23f'], [38, 70, '#e53b52'], [60, 77, '#3cc46a'], [86, 66, '#b36cff'], [26, 88, '#ffd23f'], [46, 92, '#4aa8ff'], [74, 95, '#e53b52'], [96, 89, '#3cc46a'], [60, 106, '#ffd23f']];
    var balls = B.map(function (b) { return '<path d="M' + b[0] + ' ' + (b[1] - 6) + 'v-2" stroke="#caa" stroke-width=".7"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="4.2" fill="' + b[2] + '" stroke="#00000030" stroke-width=".6"/><circle cx="' + (b[0] - 1.4) + '" cy="' + (b[1] - 1.5) + '" r="1.2" fill="#fff" opacity=".85"/>'; }).join('');
    return '<svg viewBox="0 0 120 120" class="art card-art"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8f06a"/><stop offset=".5" stop-color="#6cc83c"/><stop offset="1" stop-color="#3f9f2c"/></linearGradient><linearGradient id="' + d + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8a22"/><stop offset="1" stop-color="#256d1c"/></linearGradient><linearGradient id="' + t + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a6a30"/><stop offset="1" stop-color="#5f3f18"/></linearGradient><linearGradient id="' + s + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#f0b21a"/></linearGradient><linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf3ea"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>' +
      '<rect width="120" height="120" rx="12" fill="url(#' + bg + ')"/><ellipse cx="60" cy="113" rx="40" ry="4" fill="#00000018"/>' +
      '<path d="M53 98h14l1 15H52z" fill="url(#' + t + ')"/><g transform="translate(3 -1) scale(.95)">' + tiers +
      '<path d="M38 24q-4 12-10 22M30 50q-6 10-12 18M22 74q-6 8-12 18M50 94q-6-4-10-8" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      gar + balls + '<path transform="translate(60 8) scale(.95)" d="M0-8l2.4 5.4 5.8.6-4.4 4 1.3 5.8L0 4.6-5.1 7.8-3.8 2 -8.2-2l5.8-.6z" fill="url(#' + s + ')" stroke="#e29a10" stroke-width="1" stroke-linejoin="round"/>' +
      '</g><path d="M9 108l2-3 2 3-2 3zM108 96l1.6-2.4 1.6 2.4-1.6 2.4z" fill="#f2c94c"/></svg>';
  }

  /* ---- v7.2 theme icons from references: gold rings + cream rose (Royal), mixed bouquet (Floral) ---- */
  function ringsRose() {
    var g1 = id(), g2 = id(), r1 = id(), l1 = id(), sh = id();
    var band = function (cx, cy, rx, ry, rot, th, fill) { return '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"><path fill-rule="evenodd" fill="url(#' + fill + ')" stroke="#a8700f" stroke-width="1" d="M' + (cx - rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 0 ' + (2 * rx) + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + (-2 * rx) + ' 0zM' + (cx - rx + th) + ' ' + (cy - th * .35) + 'a' + (rx - th) + ' ' + (ry - th * .9) + ' 0 1 0 ' + (2 * (rx - th)) + ' 0a' + (rx - th) + ' ' + (ry - th * .9) + ' 0 1 0 ' + (-2 * (rx - th)) + ' 0z"/><path d="M' + (cx - rx + th * .5) + ' ' + (cy - ry * .45) + 'q' + (rx * .1) + ' ' + (-ry * .55) + ' ' + (rx * .7) + ' ' + (-ry * .55) + '" stroke="#fff8d0" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/></g>'; };
    var petals = '';
    [[0, 30, 1], [72, 30, .95], [144, 30, 1], [216, 30, .95], [288, 30, 1]].forEach(function (q) { petals += '<ellipse cx="50" cy="26" rx="21" ry="25" transform="rotate(' + q[0] + ' 50 46)" fill="url(#' + r1 + ')" stroke="#e6c79a" stroke-width=".8"/>'; });
    var inner = ''; [20, 92, 164, 236, 308].forEach(function (a) { inner += '<ellipse cx="50" cy="36" rx="12" ry="14" transform="rotate(' + a + ' 50 46)" fill="#ffe9cf" stroke="#f0c9a0" stroke-width=".8"/>'; });
    return '<svg viewBox="0 0 140 120" class="art"><defs>' +
      '<linearGradient id="' + g1 + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#f6c94f"/><stop offset=".7" stop-color="#d99a1c"/><stop offset="1" stop-color="#f4cf63"/></linearGradient>' +
      '<linearGradient id="' + g2 + '" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe98f"/><stop offset=".5" stop-color="#e8b230"/><stop offset="1" stop-color="#b9780f"/></linearGradient>' +
      '<radialGradient id="' + r1 + '" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#f9b793"/><stop offset=".5" stop-color="#fde4c6"/><stop offset="1" stop-color="#fff6e8"/></radialGradient>' +
      '<linearGradient id="' + l1 + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fcf6a"/><stop offset="1" stop-color="#2f8a3f"/></linearGradient></defs>' +
      '<ellipse cx="72" cy="112" rx="56" ry="5" fill="#00000026"/>' +
      /* leaves & berries behind */
      '<path d="M104 52c8-16 24-20 32-14-4 14-16 22-32 14z" fill="url(#' + l1 + ')" stroke="#2a7a38" stroke-width=".8"/><path d="M104 66c14-8 28-4 32 6-12 8-26 6-32-6z" fill="url(#' + l1 + ')" stroke="#2a7a38" stroke-width=".8"/><path d="M96 84c10-4 18 0 20 10-10 4-18 0-20-10z" fill="url(#' + l1 + ')" stroke="#2a7a38" stroke-width=".8"/>' +
      '<path d="M98 40q10-12 16-14M120 62q8-2 14-1" stroke="#5aa550" stroke-width="1.4" fill="none"/><circle cx="114" cy="26" r="3.4" fill="#e2dc78"/><circle cx="104" cy="30" r="3" fill="#dcd56c"/><circle cx="135" cy="61" r="3.2" fill="#d6dc72"/><circle cx="128" cy="58" r="2.6" fill="#e2dc78"/>' +
      '<path d="M16 92c2-12 14-16 24-12-2 12-12 18-24 12z" fill="url(#' + l1 + ')" stroke="#2a7a38" stroke-width=".8"/><path d="M26 100c8-10 22-10 28-2-8 10-20 10-28 2z" fill="url(#' + l1 + ')" stroke="#2a7a38" stroke-width=".8"/><path d="M12 84q-4-8 0-16" stroke="#5aa550" stroke-width="1.3" fill="none"/><circle cx="12" cy="68" r="2.8" fill="#e8d28c"/><circle cx="7" cy="76" r="2.6" fill="#e8d28c"/><circle cx="15" cy="76" r="2.4" fill="#ddc47a"/>' +
      /* back ring */
      band(52, 88, 38, 22, -4, 9, g2) +
      /* rose */
      '<g transform="translate(42 42) scale(.74) translate(-50 -46)">' + petals + inner + '<circle cx="50" cy="46" r="11" fill="#f9b08c"/><path d="M42 44q8-8 16 0M44 50q6 5 12-2M46 42q4 8 10 3" stroke="#e58a66" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M30 22q12-10 26-8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/></g>' +
      /* front ring */
      band(88, 72, 36, 40, 14, 10, g1) +
      '<path d="M112 98q14-14 12-34" stroke="#fff6c8" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/></svg>';
  }
  function bouquetArt() {
    var g = id(), rs = id();
    var rose = function (x, y, r, c1, c2, c3) {
      var gid = id();
      return '<defs><radialGradient id="' + gid + '" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="' + c1 + '"/><stop offset=".65" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c3 + '"/></radialGradient></defs>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + gid + ')" stroke="' + c3 + '" stroke-width=".8"/>' +
        '<path d="M' + (x - r * .75) + ' ' + y + 'a' + (r * .75) + ' ' + (r * .75) + ' 0 0 1 ' + (r * 1.5) + ' 0M' + (x - r * .5) + ' ' + (y + r * .15) + 'a' + (r * .5) + ' ' + (r * .5) + ' 0 1 0 ' + r + ' -' + (r * .2) + 'M' + (x - r * .22) + ' ' + y + 'a' + (r * .24) + ' ' + (r * .24) + ' 0 1 1 ' + (r * .44) + ' ' + (r * .05) + '" stroke="' + c3 + '" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".8"/>' +
        '<ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .45) + '" rx="' + (r * .3) + '" ry="' + (r * .15) + '" transform="rotate(-35 ' + (x - r * .35) + ' ' + (y - r * .45) + ')" fill="#fff" opacity=".45"/>';
    };
    var fern = function (side) {
      var o = '<g transform="translate(60 98) scale(' + side + ' 1) rotate(-62)"><path d="M0 0v-52" stroke="#2f7d3a" stroke-width="1.6"/>';
      for (var t = 6; t < 52; t += 4.5) { var L = 14 * (1 - t / 70); o += '<path d="M0 -' + t + 'l-' + L + ' -3M0 -' + t + 'l' + L + ' -3" stroke="#3a9446" stroke-width="2.4" stroke-linecap="round"/>'; }
      return o + '</g>';
    };
    var euc = function (x, y, rot) { var o = '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path d="M0 0v-30" stroke="#6b8a72" stroke-width="1.2"/>'; for (var t = 6; t <= 30; t += 6) o += '<ellipse cx="-4.5" cy="-' + t + '" rx="4.4" ry="3.2" fill="#a9c8b5" stroke="#7a9c86" stroke-width=".6" transform="rotate(-20 -4.5 -' + t + ')"/><ellipse cx="4.5" cy="-' + (t + 3) + '" rx="4.4" ry="3.2" fill="#9dc0ac" stroke="#7a9c86" stroke-width=".6" transform="rotate(20 4.5 -' + (t + 3) + ')"/>'; return o + '</g>'; };
    var leaf = function (rot, len) { return '<path d="M60 76C' + (60 - len * .4) + ' 56 ' + (60 - len * .1) + ' ' + (76 - len) + ' 60 ' + (76 - len) + 'C' + (60 + len * .1) + ' ' + (76 - len) + ' ' + (60 + len * .4) + ' 56 60 76z" transform="rotate(' + rot + ' 60 76)" fill="#1f7a3a" stroke="#14592a" stroke-width=".8"/>'; };
    var stems = ''; for (var i = -3; i <= 3; i++) stems += '<path d="M' + (60 + i * 1.4) + ' 98L' + (60 + i * 3.4) + ' 127" stroke="#7a5a2e" stroke-width="1.6" stroke-linecap="round"/>';
    var gyp = ''; [[30, 40], [36, 28], [88, 32], [94, 44], [70, 20], [46, 26], [98, 62], [22, 62]].forEach(function (d) { gyp += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="1.5" fill="#fff"/><circle cx="' + (d[0] + 3) + '" cy="' + (d[1] - 2) + '" r="1.1" fill="#fff"/>'; });
    return '<svg viewBox="0 -14 120 144" class="art"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f8a4c"/><stop offset=".5" stop-color="#2c6b3a"/><stop offset="1" stop-color="#3f8a4c"/></linearGradient></defs>' +
      '<ellipse cx="60" cy="126" rx="34" ry="3.5" fill="#00000020"/>' + stems + fern(1) + fern(-1) +
      euc(34, 56, -58) + euc(88, 52, 56) + euc(56, 30, -8) +
      leaf(-70, 52) + leaf(-42, 60) + leaf(70, 52) + leaf(42, 60) + leaf(-12, 54) + leaf(14, 56) +
      rose(40, 56, 14, '#fff8e4', '#f6e3b8', '#d9bf85') + rose(60, 36, 13, '#ffc9d6', '#f29ab0', '#c76a86') + rose(84, 50, 13, '#fff8e4', '#f6e3b8', '#d9bf85') +
      rose(70, 62, 16, '#ff5a6a', '#d2142c', '#8e0c1e') + rose(46, 74, 14, '#ff5a6a', '#d2142c', '#8e0c1e') + rose(26, 70, 10, '#ffc9d6', '#f29ab0', '#c76a86') + gyp +
      '<path d="M44 94q16 8 32 0l-1 10q-15 7-30 0z" fill="url(#' + g + ')" stroke="#1d4f2a" stroke-width="1"/><ellipse cx="43" cy="99" rx="3.4" ry="5.2" fill="#4a9a58" stroke="#1d4f2a" stroke-width=".8"/><ellipse cx="77" cy="99" rx="3.4" ry="5.2" fill="#4a9a58" stroke="#1d4f2a" stroke-width=".8"/></svg>';
  }
  /** Wordmark. size: 'lg' | 'md' | 'sm' */
  function logo(size) {
    return '<div class="logo logo-' + (size || 'md') + '"><span class="logo-mark">' + logoMark() + '</span><span class="logo-word gold-text">Wishora</span>' +
      (size === 'sm' ? '' : '<span class="logo-tag">Create <i>♥</i> Share <i>♥</i> Surprise</span>') + '</div>';
  }
  /** Original placeholder "photo" used for demos only. */
  function placeholderPhoto(i, pal) {
    var cols = [['#ffb3c7', '#ff5a86'], ['#ffd7a8', '#ff9a3c'], ['#c9b8ff', '#7a5af5'], ['#a8e6cf', '#2fb37a']];
    var c = cols[i % cols.length];
    var shape = [
      '<path d="M100 150C60 118 52 92 70 74c13-12 27-6 30 8 3-14 17-20 30-8 18 18 10 44-30 68z" fill="#fff" fill-opacity=".85"/>',
      '<circle cx="100" cy="100" r="34" fill="#fff" fill-opacity=".85"/><circle cx="100" cy="100" r="20" fill="' + c[1] + '" fill-opacity=".6"/>',
      '<path d="M100 56l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4z" fill="#fff" fill-opacity=".88"/>',
      '<rect x="62" y="84" width="76" height="52" rx="8" fill="#fff" fill-opacity=".88"/><path d="M62 94l38 26 38-26" stroke="' + c[1] + '" stroke-width="5" fill="none"/>'
    ][i % 4];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="200" height="200" fill="url(#a)"/>' + shape + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  W.art = {
    icon: icon, heart: heart, rose: rose, cake: cake, gift: gift, bear: bear, rings: rings, couple: couple,
    envelope: envelope, vinyl: vinyl, jar: jar, book: book, frames: frames, playheart: playheart, balloon: balloon, tree: tree, diya: diya, fireworks: fireworks, ringsRose: ringsRose, bouquetArt: bouquetArt, annivCard: annivCard, weddingCard: weddingCard, nyCard: nyCard, xmasCard: xmasCard,
    logo: logo, logoMark: logoMark, placeholderPhoto: placeholderPhoto,
    /** art by key (used by catalog) */
    byKey: function (k) { var f = W.art[k]; return typeof f === 'function' ? f() : heart(); }
  };
})();
