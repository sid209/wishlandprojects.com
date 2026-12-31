/* ===== router.js - hash router with auth guard, scroll + last-route restore ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var routes = [], cleanup = null, scrollMem = {}, curPath = null, token = 0;

  function add(pattern, handler, opts) {
    var keys = [];
    var re = new RegExp('^' + pattern.replace(/:([a-zA-Z]+)/g, function (_, k) { keys.push(k); return '([^/]+)'; }) + '/?$');
    routes.push({ re: re, keys: keys, handler: handler, opts: opts || {} });
  }
  function parse() {
    var h = location.hash.replace(/^#/, '') || '/';
    var i = h.indexOf('?');
    return { path: i < 0 ? h : h.slice(0, i), query: new URLSearchParams(i < 0 ? '' : h.slice(i + 1)) };
  }
  function go(path, o) {
    if (location.hash === '#' + path) render();   // same address: no hashchange fires, so draw the screen ourselves
    else if (o && o.replace) location.replace('#' + path);
    else location.hash = path;
  }
  function back(fallback) {
    if (history.length > 1 && document.referrer !== undefined && curPath !== null && window.__navCount > 1) history.back();
    else go(fallback || '/theme/romantic', { replace: true });
  }
  function setNav(active) {
    var app = document.getElementById('app');
    app.classList.toggle('no-nav', !active);
    if (active) W.ui.renderNav(active);
  }
  /** A tab that opened a SHARED card stays on the card: no app / creation UI for the receiver.
      play.js sets this for received wishes and clears it for the owner's own wish. */
  function recipientLock() {
    try { return sessionStorage.getItem('wishora.recipient') || ''; } catch (e) { return ''; }
  }
  async function render() {
    var my = ++token, p = parse(), screen = document.getElementById('screen');
    var lockId = recipientLock();
    if (lockId && p.path.indexOf('/w/') !== 0) { go('/w/' + encodeURIComponent(lockId), { replace: true }); return; }
    if (curPath !== null) scrollMem[curPath] = screen.scrollTop;
    if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { console.error(e); } }
    cleanup = null; W.sheet && W.sheet.close(true);
    var r = null, params = {};
    for (var i = 0; i < routes.length; i++) {
      var m = routes[i].re.exec(p.path);
      if (m) { r = routes[i]; r.keys.forEach(function (k, j) { params[k] = decodeURIComponent(m[j + 1]); }); break; }
    }
    if (!r) { r = routes.filter(function (x) { return x.opts.notFound; })[0]; }
    if (r && r.opts.auth && !W.auth.session()) W.auth.guest();
    curPath = p.path;
    screen.innerHTML = ''; screen.scrollTop = 0;
    setNav(r && r.opts.nav);
    screen.className = r && r.opts.cls ? r.opts.cls : '';
    try {
      var c = await r.handler(screen, params, p.query);
      if (my !== token) { if (typeof c === 'function') c(); return; }
      cleanup = c;
      if (r.opts.remember !== false && W.store) W.store.set('lastRoute', p.path + (p.query.toString() ? '?' + p.query : ''));
      if (scrollMem[p.path] && window.__popped) screen.scrollTop = scrollMem[p.path];
    } catch (e) {
      console.error('Route error', e);
      screen.innerHTML = '<div class="state-card"><h2>Something went wrong</h2><p class="muted">This screen could not load.</p><button class="btn btn-gold" id="rt-retry">Try again</button> <button class="btn btn-ghost" id="rt-home">Home</button></div>';
      document.getElementById('rt-retry').onclick = render;
      document.getElementById('rt-home').onclick = function () { go('/home'); };
    }
    window.__popped = false;
    screen.focus({ preventScroll: true });
  }
  window.__navCount = 0;
  window.addEventListener('hashchange', function () { window.__navCount++; render(); });
  window.addEventListener('popstate', function () { window.__popped = true; });

  W.router = { add: add, go: go, back: back, render: render, parse: parse };
})();
