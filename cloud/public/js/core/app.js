/* ===== app.js - bootstrap ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};

  W.router.add('/404', function (root) {
    root.innerHTML = W.ui.stateCard('Page not found', 'That page does not exist.', '<button class="btn btn-gold" onclick="W.router.go(\'/home\')">Home</button>');
  }, { notFound: true, remember: false });

  /* v4 preferences: look (pastel/romantic), large text, performance mode */
  W.applyPrefs = function (patch) {
    var st = patch ? W.settings.set(patch) : W.settings.get(), app = document.getElementById('app');
    document.documentElement.setAttribute('data-look', st.look === 'romantic' ? 'romantic' : 'pastel');
    var tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.setAttribute('content', st.look === 'romantic' ? '#4d0a1e' : '#ffd9e6');
    app.classList.toggle('big-text', !!st.big); app.classList.toggle('perf', !!st.perf);
  };
  W.applyPrefs();
  // Apply saved reduced-motion preference
  if (W.settings.get().reducedMotion) document.getElementById('app').classList.add('rm');
  W.ui.startAmbient();

  /* No login wall: the app opens directly on a guest account.
     Users can create an account or sign in later from Settings > Account. */
  if (!W.auth.session()) W.auth.guest();

  /* Upload older wishes that were never shared online (made before the cloud existed),
     so re-sharing any of them gives a link that opens on other devices. */
  setTimeout(function () { try { if (W.wishes && W.wishes.syncAll) W.wishes.syncAll(); } catch (e) { } }, 1500);

  /* Anonymous, coarse visit count (city/country only; no GPS, no IP). Safe if offline. */
  setTimeout(function () { try { if (W.geo && W.geo.track) W.geo.track(); } catch (e) { } }, 2600);

  // Service worker only on http(s) (not file://), registered after load so it never blocks start-up
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('service-worker.js').catch(function () { /* offline shell optional */ }); });
  }
  // Global safety net so one bad scene never blanks the app
  window.addEventListener('unhandledrejection', function (e) { console.error('Unhandled', e.reason); });

  W.booted = true;
  if (!location.hash || location.hash === '#') { history.replaceState(null, '', location.pathname + location.search + '#/'); }
  W.router.render();
})();
