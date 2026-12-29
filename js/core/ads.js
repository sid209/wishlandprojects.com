/* ===== ads.js - policy-aware ad slots (demo placeholders now, Google AdSense later) =====
   Rules this file follows (Google AdSense / Publisher policies):
   - clearly labelled "Advertisement"; never styled like content or navigation
   - one ad per screen, never inside pop-ups, the wish player, the game or the create form
   - never next to buttons/menus (spacing is enforced in css/ads.css)
   - no "click here" wording, no arrows, no auto-refresh (a slot is filled once per visit)
   - real Google code loads only in 'live' mode, on http(s), after the visitor chose Accept or Decline */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var CK = 'wishora.v1.adconsent', loaded = false;
  /* Inside the Android app the AdMob SDK (native) serves the real ad views -
     AdMob ads cannot be drawn inside a WebView page, so the in-page demo boxes
     step aside and the native test banner/interstitial take their place. */
  var NATIVE = !!(window.WishoraAndroid);
  function cfg() { return W.adsConfig || { mode: 'off', slots: {} }; }
  function getConsent() { try { var v = localStorage.getItem(CK); return v === 'granted' || v === 'denied' ? v : ''; } catch (e) { return ''; } }
  function setConsent(v) { try { localStorage.setItem(CK, v); } catch (e) { } }
  function liveOk() {
    var c = cfg();
    return c.mode === 'live' && /^ca-pub-\d{10,20}$/.test(c.client || '') && /^https?:$/.test(location.protocol);
  }
  function loadScript(personalised) {
    if (loaded) return; loaded = true;
    window.adsbygoogle = window.adsbygoogle || [];
    if (!personalised) window.adsbygoogle.requestNonPersonalizedAds = 1;
    var s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(cfg().client);
    document.head.appendChild(s);
  }
  function fillLive(body, name) {
    var slot = String((cfg().slots || {})[name] || '');
    if (!/^\d{6,12}$/.test(slot) || slot === '0000000000') { body.innerHTML = ''; body.parentNode.hidden = true; return; }
    var ins = document.createElement('ins'); ins.className = 'adsbygoogle'; ins.style.display = 'block';
    ins.setAttribute('data-ad-client', cfg().client); ins.setAttribute('data-ad-slot', slot);
    ins.setAttribute('data-ad-format', 'auto'); ins.setAttribute('data-full-width-responsive', 'true');
    body.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { }
  }
  /** Ask once (live mode only). Accept = personalised ads, Decline = non-personalised ads. One notice, shared by all slots. */
  var waiting = [], box = null;
  function notice(then) {
    waiting.push(then); if (box) return;
    box = document.createElement('div'); box.className = 'ad-notice'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Ads and cookies');
    box.innerHTML = '<p>Wishora is free because of ads. Google and its partners may use cookies to show ads. You can accept personalised ads or choose non-personalised ads. <a href="https://promptlibrary99.blogspot.com/2026/12/privacy-policy.html" target="_blank" rel="noopener">Privacy Policy</a></p><div><button type="button" data-a="granted">Accept</button><button type="button" data-a="denied">Non-personalised</button></div>';
    box.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-a]'); if (!b) return; setConsent(b.dataset.a); box.remove(); box = null; var w = waiting; waiting = []; w.forEach(function (f) { f(); }); };
    document.body.appendChild(box);
  }
  /** Returns an element to append to a screen. Create it ONCE per screen visit (no refreshing). */
  function create(name) {
    var c = cfg(), el = document.createElement('aside');
    el.className = 'ad-slot'; el.setAttribute('aria-label', 'Advertisement'); el.dataset.ad = name;
    if (c.mode === 'off') { el.hidden = true; return el; }
    el.innerHTML = '<span class="ad-label">Advertisement</span><div class="ad-body"></div>';
    var body = el.lastChild;
    if (c.mode === 'live') {
      if (!liveOk()) { el.hidden = true; return el; }          // e.g. opened from file://, or no publisher id yet
      var cs = getConsent();
      if (cs) { loadScript(cs === 'granted'); fillLive(body, name); }
      else { el.hidden = true; notice(function () { var v = getConsent(); loadScript(v === 'granted'); el.hidden = false; fillLive(body, name); }); }
      return el;
    }
    if (NATIVE) { el.hidden = true; return el; }   // the native AdMob banner at the bottom of the app is the ad
    body.innerHTML = '<div class="ad-demo"><b>Demo ad space</b><small>Placeholder. A Google ad appears here in live mode.</small></div>';
    return el;
  }

  /* ---------- interstitial (full-screen) : on app open + on in-app Back, at most once per 2-3 minutes ---------- */
  var T0 = Date.now(), nextAt = 0, showing = false, opened = false;
  var NO_INTER = ['/w/', '/demo/', '/preview', '/confirm', '/create', '/auth', '/saved', '/splash'];   // never while someone is watching a wish, editing or sharing
  var BACK_OK = ['/themes', '/theme/', '/wishes', '/settings', '/more', '/legal', '/guide'];
  function icfg() { var i = cfg().interstitial; return i && i.enabled && cfg().mode !== 'off' && (!i.demoOnly || cfg().mode === 'demo') ? i : null; }
  function rnd(a, b) { return (a + Math.random() * (b - a)) * 1000; }
  function path() { return (W.router && W.router.parse ? W.router.parse().path : '/') || '/'; }
  function show(i, done) {
    if (showing) return done && done();
    showing = true;
    var finished = false, o = null, tm = 0;
    function finish() {
      if (finished) return; finished = true; showing = false;
      if (tm) clearInterval(tm);
      if (o) o.remove();
      nextAt = Date.now() + rnd(i.gapMinSec || 120, i.gapMaxSec || 180);
      if (done) done();
    }
    /* Android app: the native AdMob TEST interstitial (MainActivity) replaces this overlay. */
    if (NATIVE && typeof window.WishoraAndroid.showInterstitial === 'function') {
      window.__wishoraInterstitialDone = finish;
      try { window.WishoraAndroid.showInterstitial(); } catch (e) { finish(); }
      setTimeout(finish, 120000);   // safety net: never block navigation if the native side never answers
      return;
    }
    o = document.createElement('div'); o.className = 'ad-inter'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Advertisement');
    o.innerHTML = '<div class="ai-card"><span class="ad-label">Advertisement</span><div class="ai-body"></div><button type="button" class="ai-close" disabled></button></div>';
    var body = o.querySelector('.ai-body'), btn = o.querySelector('.ai-close'), left = Math.max(0, i.closeAfterSec | 0);
    if (typeof i.renderReal === 'function' && cfg().mode !== 'demo') { try { i.renderReal(body, finish); } catch (e) { } }
    else body.innerHTML = '<div class="ad-demo ai-demo"><b>Demo full-screen ad</b><small>Placeholder. Your real ad network code goes here.</small></div>';
    function label() { btn.textContent = left > 0 ? 'Close in ' + left : 'Close \u2715'; btn.disabled = left > 0; }
    btn.onclick = finish; label(); document.body.appendChild(o); if (left <= 0) btn.focus();
    tm = setInterval(function () { left--; label(); if (left <= 0) { clearInterval(tm); btn.focus(); } }, 1000);
  }
  /** Starts at app start: ONE full-screen ad per app session, openDelaySec (default 30 s) after the app opened.
      If the visitor is busy at that moment (tour, wish player, editing...) it waits until they are on a calm screen. */
  function onOpen() {
    var i = icfg(); if (!i || !i.onOpen || opened) return; opened = true;
    try { if (sessionStorage.getItem('wishora.adopen')) return; } catch (e) { }
    var due = T0 + Math.max(0, +i.openDelaySec >= 0 ? +i.openDelaySec : 30) * 1000, tries = 0;
    nextAt = Math.max(nextAt, due + 1000);                       // no Back-button ad before the opening ad
    (function wait() {
      var left = due - Date.now();
      if (left > 0) return setTimeout(wait, Math.min(left, 1000));
      var p = path(), calm = !document.querySelector('.tour') && !showing && (p === '/home' || BACK_OK.some(function (x) { return p.indexOf(x) === 0; }));
      if (!calm) { if (++tries < 300) setTimeout(wait, 2000); return; }
      try { sessionStorage.setItem('wishora.adopen', '1'); } catch (e) { }
      show(i);
    })();
  }
  /** Wrap every in-app Back button: if an ad is due (and this screen allows it) show it first, then go back. */
  var backTaps = 0;
  function beforeBack(go) {
    var i = icfg(), p = path();
    backTaps++;   /* new users: no full-screen ad on their first 3 Back taps */
    if (i && i.onBack && !showing && backTaps > 3 && Date.now() >= nextAt && BACK_OK.some(function (x) { return p.indexOf(x) === 0; })) return show(i, go);
    go();
  }
  setTimeout(onOpen, 0);
  W.ads = { onOpen: onOpen, beforeBack: beforeBack, create: create, consent: getConsent, resetConsent: function () { try { localStorage.removeItem(CK); } catch (e) { } } };
})();
