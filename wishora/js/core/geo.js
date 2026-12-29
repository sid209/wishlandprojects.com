/* ===== geo.js - anonymous, coarse visit analytics (no GPS, no IP, no personal data) =====
   When online, sends a random install id to /api/geo/track. The backend derives only
   approximate city/country (rounded) from the connection and stores it in KV.
   Visitors who send Do Not Track are not counted. */
(function () {
  'use strict';
  var W = window.W = window.W || {};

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

  W.geo = {
    id: visitorId,
    /* Record one visit for this browser/app install. Safe to call on every boot:
       resolves false when offline/disabled/opted out and never throws. */
    track: function () {
      try {
        if (!W.cloud || !W.cloud.enabled || !W.cloud.enabled()) return Promise.resolve(false);
        if (optedOut()) return Promise.resolve(false);
        var v = visitorId();
        if (!v) return Promise.resolve(false);
        return fetch(W.cloud.base() + '/api/geo/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ vid: v, ver: W.VERSION || '' })
        }).then(function (r) { return !!(r && r.ok); }).catch(function () { return false; });
      } catch (e) { return Promise.resolve(false); }
    },

    /* Record one "shared card open" for this browser/app install (a /w/<id> link
       was opened on this device). Safe to call on every open of such a link. */
    trackCard: function () {
      try {
        if (!W.cloud || !W.cloud.enabled || !W.cloud.enabled()) return Promise.resolve(false);
        if (optedOut()) return Promise.resolve(false);
        var v = visitorId();
        if (!v) return Promise.resolve(false);
        return fetch(W.cloud.base() + '/api/geo/card', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ vid: v })
        }).then(function (r) { return !!(r && r.ok); }).catch(function () { return false; });
      } catch (e) { return Promise.resolve(false); }
    }
  };
})();
