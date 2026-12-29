/* ===== crash.js - capture uncaught JS errors and send them to the cloud backend =====
   On an uncaught error or unhandled promise rejection, we collect the usual
   debugging info (message, URL, line, column, stack, UA, app version) and send
   it to POST /api/crash (if cloud sharing is enabled). We also log it to the
   console. No personal data is collected beyond the standard error info. */
(function () {
  'use strict';
  var W = window.W = window.W || {};

  function collectInfo(e) {
    var info = {
      vid: (W.geo && typeof W.geo.id === 'function') ? W.geo.id() : null,
      msg: (e && (e.message || e.reason && e.reason.message)) || 'Unknown error',
      url: location.href,
      line: e && e.lineno != null ? e.lineno : null,
      col: e && e.colno != null ? e.colno : null,
      stack: (e && (e.error && e.error.stack ? e.error.stack : e.reason && e.reason.stack ? e.reason.stack : '')) || '',
      ua: (navigator && navigator.userAgent) || '',
      ver: W.VERSION || '',
      ts: Date.now()
    };
    return info;
  }

  function send(info) {
    try {
      if (!W.cloud || !W.cloud.enabled || !W.cloud.enabled()) return Promise.resolve(false);
      return fetch(W.cloud.base() + '/api/crash', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(info)
      }).then(function (r) { return !!(r && r.ok); }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  function handleError(e) {
    var info = collectInfo(e);
    console.error('[Wishora crash]', info);
    send(info);
  }

  function init() {
    window.addEventListener('error', function (e) {
      // e is an ErrorEvent; extract the useful fields
      handleError(e);
    });
    window.addEventListener('unhandledrejection', function (e) {
      handleError(e);
    });
  }

  W.crash = { init: init, collectInfo: collectInfo, send: send };
  // Auto-initialize when the DOM is ready (the module may load before window exists? window exists always)
  if (document && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
