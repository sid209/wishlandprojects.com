/* ===== home.js - Home: All Themes gallery =====
   The first two cards are plain links to the standalone New Year games (the submitted files).
   Every theme card starts creating a wish with that theme (a unique link to send to the receiver is made when it is saved). */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };

  /* Standalone games that ship with the app: just links to the submitted files (not themes). */
  var GAMES = [
    /* TEMP: first New Year game hidden on the device for QA
    { key: 'newyear', name: 'New Year', href: 'themes/newyear/index.html', sw: ['#ffd36e', '#141a52'] }, */
    { key: 'island', name: 'Island New Year', href: 'island-newyear/index.html', sw: ['#1d3a6e', '#ffd36e'] }
  ];

  function themeArt(k) { return W.art.themeIcon(k); }

  W.router.add('/home', function (root) {
    var C = W.catalog, order = C.themeOrder;
    var cards = GAMES.map(function (g) {
      return '<a class="theme-tile game-tile" href="' + g.href + '" style="--t1:' + g.sw[0] + ';--t2:' + g.sw[1] + '" aria-label="Play ' + W.esc(g.name) + '"><span class="tt-art">' + themeArt(g.key === 'newyear' ? 'fireworks' : 'island') + '</span><span class="tt-b badge free">GAME</span><b>' + W.esc(g.name) + '</b></a>';
    }).join('') + order.map(function (k) {
      var h = C.theme(k);
      return '<button class="theme-tile" type="button" data-th="' + k + '" style="--t1:' + h.swatch[0] + ';--t2:' + h.swatch[1] + '"><span class="tt-art">' + themeArt(k) + '</span>' + (k === 'kawaii' ? '<span class="tt-b badge free">GAME</span>' : '') + '<b>' + W.esc(h.name) + '</b></button>';
    }).join('');
    root.innerHTML = '<div class="gal home-all">' + W.ui.header('main') +
      '<div class="title-pill"><span class="tp-ic">' + ic('star', 26) + '</span><div><h1>All Themes</h1></div></div>' +
      '<p class="subline">Pick a theme to create your wish. New Year and Island New Year open the games straight away.</p>' +
      '<div class="theme-grid t4" role="list" aria-label="All Themes">' + cards + '</div>' +
      '<div id="hm-ad"></div></div>';
    W.ui.bindHeader(root);
    W.$('#hm-ad', root).appendChild(W.ads.create('home'));
    W.ads.onOpen();   // one labelled ad at the very bottom, away from buttons
    W.$$('[data-th]', root).forEach(function (b) { b.onclick = function () { W.router.go('/create?theme=' + encodeURIComponent(b.dataset.th)); }; });
    return function () { };
  }, { auth: true, nav: 'home' });
})();
