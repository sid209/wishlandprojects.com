/* ===== play.js - Playable experiences: /demo/:templateId (sample data only) and /w/:id (a saved wish).
   Demo is fully isolated: it uses catalog.demoData and never reads or writes drafts or wishes. ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var esc = W.esc;

  /* full-screen playing: fills the whole screen; */
  function goFull(box) {
    var de = document.documentElement; de.classList.add('rcv-full');
    return function () {
      de.classList.remove('rcv-full');
    };
  }

  /* ---------- demo ---------- */
  W.router.add('/demo/:id', function (root, p) {
    var t = W.catalog.templates[p.id];
    if (!t) { root.innerHTML = W.ui.stateCard('Template not found', 'This demo does not exist.', '<button class="btn btn-gold" onclick="W.router.go(\'/home\')">Home</button>'); return; }
    root.innerHTML = '<div class="play-wrap" id="pw"></div>';
    var player = W.engine.mount(W.$('#pw', root), { occasionId: t.occasion, themeId: t.theme, data: W.catalog.demoData(t.occasion) },
      { mode: 'demo', exitLabel: 'Back', exitIcon: 'back', onExit: function () { W.router.back('/theme/romantic'); }, onCreateOwn: function () { W.router.go('/theme/romantic?tab=templates&theme=' + t.theme); } });
    var offF = goFull(W.$('#pw', root));
    return function () { player.destroy(); offF(); };
  }, { auth: true, remember: false, cls: 'fullscreen' });

  /** Only in-app "Open Wish" buttons call this. A link opened from outside is
      always treated as a receiver, even when the wish is already on this phone. */
  W.ownerPreview = function (id) { try { sessionStorage.setItem('wishora.ownerwish', id); } catch (e) { } };

  /* ---------- recipient view (PUBLIC route: no sign-in needed to open a wish) ---------- */
  W.router.add('/w/:id', async function (root, p) {
    /* A shared card was opened on this device: record it in the geo stats. */
    if (W.geo && W.geo.trackCard) { try { W.geo.trackCard(); } catch (e) { } }
    var w = W.wishes.get(p.id), player = null, fromCloud = false, localOk = false, claimed = false;
    var ownerOpen = false, offF = function () { };
    try { ownerOpen = sessionStorage.getItem('wishora.ownerwish') === p.id; if (ownerOpen) sessionStorage.removeItem('wishora.ownerwish'); } catch (e) { }
    /* Until the wish is known to be the owner's, treat this tab as a receiver tab. */
    try { sessionStorage.setItem('wishora.recipient', p.id); } catch (e) { }
    function stateScreen(title, text) {
      offF(); offF = function () { }; root.className = '';
      root.innerHTML = '<div class="recipient">' + W.ui.stateCard(title, text, '') + '</div>';
    }
    if (!w && W.cloud && W.cloud.enabled()) {
      /* Shared by someone else: pull it from the cloud and keep a local copy. */
      root.innerHTML = '<div class="recipient"><div class="state-card"><div class="state-art">' + W.art.heart() + '</div><h2 class="script gold-text" style="font-size:34px">Opening your wish...</h2><p class="muted">Fetching it from the cloud.</p></div></div>';
      var remote = await W.cloud.fetch(p.id);
      if (remote) { w = remote; fromCloud = true; w.received = true; localOk = !!W.wishes.save(w).ok; }
    }
    if (!w) return stateScreen('Wish not available', 'This wish could not be found. Check the link, or ask the sender to share it again.');
    if (w.status === 'revoked') return stateScreen('This wish was withdrawn', 'The sender turned this link off.');
    /* A wish that arrived from a shared link belongs to someone else: the receiver
       must never be dropped into the Wishora app interface. */
    var mine = ownerOpen && !!W.auth.session() && !w.received;
    if (mine) { try { sessionStorage.removeItem('wishora.recipient'); } catch (e) { } }   // the owner may use the whole app
    function endScreen() {
      offF(); offF = function () { };
      root.className = '';
      root.innerHTML = '<div class="recipient">' + W.ui.stateCard('Wish delivered ♥', 'You can close this page now.', '<button class="btn btn-ghost" id="replay">Open it again</button>') + '</div>';
      W.$('#replay', root).onclick = function () { W.router.go('/w/' + encodeURIComponent(w.id)); };
    }
    function play() {
      /* First open on this phone: media is already saved locally, so free the cloud copy. */
      if (fromCloud && localOk && !claimed) { claimed = true; W.cloud.claim(w.id); }
      offF(); root.className = 'fullscreen'; root.innerHTML = '<div class="play-wrap" id="pw"></div>';
      offF = goFull(W.$('#pw', root));
      player = W.engine.mount(W.$('#pw', root), { occasionId: w.occasionId, themeId: w.themeId, data: w.data }, {
        mode: 'live', exitLabel: mine ? 'Back' : 'Close', exitIcon: mine ? 'back' : 'x',
        onExit: function () { if (mine) W.router.back('/wishes'); else endScreen(); },
        onShare: mine ? function () { W.router.go('/saved/' + encodeURIComponent(w.id)); } : null,
        ownLabel: mine ? null : 'Finish',
        onCreateOwn: function () { if (mine) W.router.go('/theme/romantic'); else endScreen(); }
      });
    }
    if (!w.data.pinRec) { play(); return function () { if (player) player.destroy(); offF(); }; }

    /* PIN gate - client-side only (honestly labelled) */
    var entered = '';
    root.innerHTML = '<div class="pin-gate"><div class="pg-art">' + W.art.envelope() + '</div><h1 class="script gold-text">Enter the secret PIN</h1><p class="muted small center">' + esc(w.data.sender || 'Someone') + ' protected this wish. Ask them for the 4-digit PIN.</p>' +
      '<div class="pin-dots" aria-live="polite">' + [0, 1, 2, 3].map(function () { return '<i></i>'; }).join('') + '</div><div class="err center" id="pe" role="alert"></div>' +
      '<div class="keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'].map(function (k) { return k === '' ? '<span></span>' : '<button class="key" data-k="' + k + '" aria-label="' + (k === 'del' ? 'Delete' : k) + '">' + (k === 'del' ? ic('back', 20) : k) + '</button>'; }).join('') + '</div>' +
      '<p class="tiny center" style="margin-top:12px">Browser-side check only (prototype).</p></div>';
    function dots() { W.$$('.pin-dots i', root).forEach(function (d, i) { d.classList.toggle('on', i < entered.length); }); }
    async function tryPin() {
      var left = W.security.lockLeft(w.id), pe = W.$('#pe', root);
      if (left) { pe.textContent = 'Too many attempts. Try again in ' + left + 's.'; entered = ''; dots(); return; }
      if (await W.security.verify(w.data.pinRec, entered)) { W.security.reset(w.id); play(); }
      else { var r = W.security.fail(w.id); pe.textContent = r > 0 ? 'Wrong PIN. ' + r + ' tries left.' : 'Too many attempts. Locked for 30 seconds.'; entered = ''; dots(); var pd = W.$('.pin-dots', root); pd.classList.remove('shake'); void pd.offsetWidth; pd.classList.add('shake'); }
    }
    W.$$('.key', root).forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.k; W.$('#pe', root).textContent = '';
        if (k === 'del') entered = entered.slice(0, -1); else if (entered.length < 4) entered += k;
        dots(); if (entered.length === 4) tryPin();
      };
    });
    return function () { if (player) player.destroy(); offF(); };
  }, { remember: false });
})();
