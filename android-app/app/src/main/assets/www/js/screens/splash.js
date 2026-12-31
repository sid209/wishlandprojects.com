/* ===== splash.js - Splash / loading screen with startup checks + error/retry ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};

  /** Startup tasks. Each returns null on success or an error string. */
  function startupChecks() {
    var problems = [];
    var cat = W.catalog && W.catalog.validate ? W.catalog.validate() : ['Catalog file did not load (data/catalog.js)'];
    if (cat.length) problems.push('Catalog: ' + cat[0]);
    ['store', 'art', 'router', 'engine', 'audio', 'scenes', 'wishes', 'auth'].forEach(function (k) { if (!W[k]) problems.push('Module missing: ' + k); });
    if (!W.store.available()) W.toast('Browser storage is blocked - your work will not be saved after closing.', 'bad');
    return problems;
  }
  W.startupChecks = startupChecks;

  W.router.add('/', function (root) {
    root.innerHTML = '<div class="splash"><div class="splash-hearts"></div><div class="splash-logo">' + W.art.logo('lg') + '</div>' +
      '<div class="splash-load"><div class="bar"><i></i></div><p class="muted small" id="sp-msg">Preparing your surprise...</p></div></div>';
    var t1, t2, dead = false;
    function run() {
      var problems = startupChecks();
      if (problems.length) {
        root.querySelector('.splash-load').innerHTML = '<p class="err-big">Something did not load</p><p class="muted small">' + W.esc(problems[0]) + '</p><button class="btn btn-gold" id="sp-retry">' + W.art.icon('refresh', 18) + ' Retry</button>';
        root.querySelector('#sp-retry').onclick = function () { location.reload(); };
        return;
      }
      t1 = setTimeout(function () { var m = root.querySelector('#sp-msg'); if (m) m.textContent = 'Almost ready...'; }, 700);
      t2 = setTimeout(function () {
        if (dead) return;
        var last = W.store.get('lastRoute', '/theme/romantic');
        var target = last && last !== '/' && last.indexOf('/auth') !== 0 ? last : '/theme/romantic';
        W.router.go(target, { replace: true });
      }, W.reducedMotion() ? 500 : 1700);
    }
    run();
    return function () { dead = true; clearTimeout(t1); clearTimeout(t2); };
  }, { remember: false });
})();
