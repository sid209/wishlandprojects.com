/* ===== cloud.js - wish sharing over the Cloudflare backend (Pages Function + KV) =====
   publish(wish)  store the wish under its unguessable id
   fetch(id)      read a shared wish (null when missing / offline / disabled)
   claim(id)      first open: the server removes the media from its copy
   Everything degrades gracefully: without a network or config the app stays on-device. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  function cfg() { return W.cloudConfig || { enabled: false }; }

  async function call(method, path, body) {
    var r = await fetch(cfg().base.replace(/\/$/, '') + '/api' + path, {
      method: method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined
    });
    if (!r.ok) throw new Error('Cloud ' + r.status);
    return r.json();
  }

  W.cloud = {
    enabled: function () { return !!(cfg().enabled && cfg().base && window.fetch); },
    base: function () { return String(cfg().base || '').replace(/\/$/, ''); },
    /** -> {ok, id} | {ok:false, reason} */
    publish: function (wish) {
      if (!W.cloud.enabled() || !wish || !wish.id) return Promise.resolve({ ok: false, reason: 'off' });
      return call('POST', '/wish', { id: wish.id, wish: wish })
        .then(function (r) { return { ok: true, id: r.id }; })
        .catch(function (e) { return { ok: false, reason: (e && e.message) || 'offline' }; });
    },
    fetch: function (id) {
      if (!W.cloud.enabled() || !id) return Promise.resolve(null);
      return call('GET', '/wish/' + encodeURIComponent(id))
        .then(function (w) { return w && w.id ? w : null; })
        .catch(function () { return null; });
    },
    claim: function (id) {
      if (!W.cloud.enabled() || !id) return Promise.resolve(false);
      return call('POST', '/wish/' + encodeURIComponent(id) + '/claim', {})
        .then(function (r) { return !!(r && r.ok); })
        .catch(function () { return false; });
    }
  };
})();
