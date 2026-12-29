/* ===== store.js - persistence layer (localStorage; SIMULATED backend) =====
   Everything saved here lives only in this browser. A real backend/DB is pending (see README roadmap). */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var PREFIX = 'wishora.v1.';
  var mem = {};          // in-memory fallback when localStorage is blocked
  var ok = null;

  function available() {
    if (ok !== null) return ok;
    try { localStorage.setItem(PREFIX + '_t', '1'); localStorage.removeItem(PREFIX + '_t'); ok = true; }
    catch (e) { ok = false; }
    return ok;
  }
  W.store = {
    available: available,
    get: function (key, def) {
      try {
        var raw = available() ? localStorage.getItem(PREFIX + key) : mem[key];
        return raw == null ? def : JSON.parse(raw);
      } catch (e) { return def; }
    },
    /** returns {ok:boolean, error?:string} - callers must surface quota errors honestly */
    set: function (key, val) {
      var s = JSON.stringify(val);
      try {
        if (available()) localStorage.setItem(PREFIX + key, s); else mem[key] = s;
        return { ok: true };
      } catch (e) {
        return { ok: false, error: /quota/i.test(e && e.name + e.message) ? 'quota' : 'blocked' };
      }
    },
    remove: function (key) { try { if (available()) localStorage.removeItem(PREFIX + key); else delete mem[key]; } catch (e) {} },
    clearAll: function () {
      try { Object.keys(localStorage).filter(function (k) { return k.indexOf(PREFIX) === 0; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
      mem = {};
    }
  };
  W.settings = {
    defaults: { volume: 0.7, reducedMotion: false, sparkles: true, musicDefault: 'romantic', look: 'pastel', lang: 'en', big: false, perf: false, tourSeen: false },
    get: function () { return Object.assign({}, W.settings.defaults, W.store.get('settings', {})); },
    set: function (patch) { var n = Object.assign(W.settings.get(), patch); W.store.set('settings', n); return n; }
  };
})();
