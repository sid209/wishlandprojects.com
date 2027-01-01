/* ===== geo.js - anonymous, coarse visit analytics (no GPS, no IP, no personal data) =====
   When online, sends a random install id to /api/geo/track. The backend derives only
   approximate city/country (rounded) from the connection and stores it in KV.
   Visitors who send Do Not Track are not counted.
   To stay well inside the Cloudflare KV free tier (1,000 writes/day) a device reports
   at most once every 7 days (168 hours); shared-card opens are counted locally and
   ride along with that report instead of making their own write. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var DAY = 24 * 60 * 60 * 1000;
  var REPORT_EVERY = 7 * DAY;          // 168 hours between reports per device
  var AT_KEY = 'wishora.geo.at';       // timestamp of the last successful report
  var CARDS_KEY = 'wishora.geo.cards'; // shared-card opens waiting to be reported

  function newId() {
    try {
      var a = new Uint8Array(12), s = '';
      crypto.getRandomValues(a);
      for (var i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
      return s;
    } catch (e) {
      return 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
    }
  }

  function visitorId() {
    try {
      var k = 'wishora.vid', v = localStorage.getItem(k);
      if (!v || !/^[A-Za-z0-9_-]{8,64}$/.test(v)) { v = newId(); localStorage.setItem(k, v); }
      return v;
    } catch (e) { return null; }
  }

  function optedOut() {
    try { return navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.msDoNotTrack === '1'; }
    catch (e) { return false; }
  }

  function num(k) {
    try { return Number(localStorage.getItem(k)) || 0; } catch (e) { return 0; }
  }
  function setNum(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) { }
  }
  function pendingCards() { return Math.max(0, Math.min(999, Math.floor(num(CARDS_KEY)))); }

  W.geo = {
    id: visitorId,
    /* Record this device's visit. Sends at most one request every 7 days, so
       calling it on every boot is safe and cheap. opts.force skips the cap.
       Resolves false when throttled/offline/disabled/opted out and never throws. */
    track: function (opts) {
      try {
        if (!W.cloud || !W.cloud.enabled || !W.cloud.enabled()) return Promise.resolve(false);
        if (optedOut()) return Promise.resolve(false);
        var v = visitorId();
        if (!v) return Promise.resolve(false);
        var force = !!(opts && opts.force);
        if (!force && Date.now() - num(AT_KEY) < REPORT_EVERY) return Promise.resolve(false);
        var cards = pendingCards();
        return fetch(W.cloud.base() + '/api/geo/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ vid: v, ver: W.VERSION || '', cards: cards })
        }).then(function (r) {
          if (!(r && r.ok)) return false;
          setNum(AT_KEY, Date.now());
          if (cards) setNum(CARDS_KEY, Math.max(0, num(CARDS_KEY) - cards));
          return true;
        }).catch(function () { return false; });
      } catch (e) { return Promise.resolve(false); }
    },

    /* Count one "shared card open" on this device. The count is stored locally and
       sent with the next track() report (no separate KV read/write per open). */
    trackCard: function () {
      try {
        if (!W.cloud || !W.cloud.enabled || !W.cloud.enabled()) return Promise.resolve(false);
        if (optedOut()) return Promise.resolve(false);
        if (!visitorId()) return Promise.resolve(false);
        setNum(CARDS_KEY, Math.min(999, pendingCards() + 1));
        return W.geo.track();
      } catch (e) { return Promise.resolve(false); }
    }
  };
})();
