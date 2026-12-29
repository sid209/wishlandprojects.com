/* ===== mywishes.js - list, open, edit, duplicate, delete, revoke/restore, copy link ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var esc = W.esc;

  W.router.add('/wishes', function (root) {
    var adEl = null;
    function draw() {
      var list = W.wishes.list(), C = W.catalog;
      root.innerHTML = '<div class="mw">' + W.ui.header('main') + '<h1 class="script gold-text center" style="font-size:40px;margin:2px 0">My Wishes</h1>' +
        (W.cloud && W.cloud.enabled()
          ? '<p class="tiny center"><span class="badge free">Online</span> Saved here and shared online - links open on any device.</p>'
          : '<p class="tiny center"><span class="badge pending">Local</span> Saved on this device only.</p>') +
        (list.length ? '<div class="mw-list">' + list.map(function (w) {
          var o = C.occasion(w.occasionId) || { art: 'heart', short: 'Wish' }, th = C.theme(w.themeId) || { name: '' }, rev = w.status === 'revoked';
          return '<article class="mw-card' + (rev ? ' revoked' : '') + '" data-id="' + esc(w.id) + '"><div class="mw-art">' + W.art.byKey(o.art) + '</div><div class="mw-info"><h3>' + esc(w.title || o.short) + '</h3><p class="muted small">' + esc(C.occLabel(w.occasionId, w.data)) + ' • ' + esc(th.name) + ' • ' + new Date(w.updatedAt).toLocaleDateString() + '</p><div class="mw-tags">' +
            (rev ? '<span class="badge pending">Withdrawn</span>' : '<span class="badge free">Active</span>') + (w.data.pinRec ? '<span class="badge prem">' + ic('lock', 11) + ' PIN</span>' : '') + '</div></div>' +
            '<div class="mw-act"><button data-a="open" aria-label="Open wish">' + ic('eye', 20) + '</button><button data-a="more" aria-label="More actions">' + ic('dots', 20) + '</button></div></article>';
        }).join('') + '</div>' : '<div class="empty-big">' + '<div class="state-art">' + W.art.gift() + '</div><p class="muted">You have not created a wish yet.</p><button class="btn btn-gold" id="mk">' + ic('plus', 20) + ' Create your first wish</button></div>') + '</div>';
      if (list.length) root.firstChild.appendChild(adEl || (adEl = W.ads.create('wishes')));   // only when the screen has real content
      W.ui.bindHeader(root);
      var mk = W.$('#mk', root); if (mk) mk.onclick = function () { W.router.go('/create'); };
      W.$$('.mw-card', root).forEach(function (card) {
        var id = card.dataset.id;
        W.$('[data-a=open]', card).onclick = function () { W.ownerPreview(id); W.router.go('/w/' + encodeURIComponent(id)); };
        W.$('[data-a=more]', card).onclick = function () { actions(id); };
      });
    }
    function actions(id) {
      var w = W.wishes.get(id); if (!w) return;
      var rev = w.status === 'revoked';
      var items = [['open', 'eye', 'Open'], ['share', 'share', 'Share / Copy link'], ['edit', 'pen', 'Edit'], ['dup', 'copy', 'Duplicate'], [rev ? 'restore' : 'revoke', rev ? 'undo' : 'lock', rev ? 'Restore link' : 'Revoke link'], ['del', 'trash', 'Delete']];
      var api = W.sheet.open({ title: w.title || 'Wish', body: '<div class="menu">' + items.map(function (i) { return '<button class="menu-item' + (i[0] === 'del' ? ' danger' : '') + '" data-m="' + i[0] + '">' + ic(i[1], 22) + '<span>' + i[2] + '</span></button>'; }).join('') + '</div>' });
      W.$$('[data-m]', api.body).forEach(function (b) {
        b.onclick = async function () {
          var m = b.dataset.m; api.close();
          if (m === 'open') { W.ownerPreview(id); W.router.go('/w/' + encodeURIComponent(id)); }
          else if (m === 'share') W.router.go('/saved/' + encodeURIComponent(id));
          else if (m === 'edit') { W.wishes.draft.set(W.wishes.draft.fromWish(w)); W.router.go('/create'); }
          else if (m === 'dup') { var c = W.wishes.duplicate(id); W.toast(c ? 'Duplicated' : 'Could not duplicate (storage full?)', c ? '' : 'bad'); draw(); }
          else if (m === 'revoke') { if (await W.confirm('Turn this link off? ' + w.data.recipient + ' will no longer be able to open it (on this device).', 'Revoke')) { W.wishes.setStatus(id, 'revoked'); W.toast('Link revoked'); draw(); } }
          else if (m === 'restore') { W.wishes.setStatus(id, 'active'); W.toast('Link restored'); draw(); }
          else if (m === 'del') { if (await W.confirm('Delete this wish permanently?', 'Delete', true)) { W.wishes.remove(id); W.toast('Deleted'); draw(); } }
        };
      });
    }
    draw();
  }, { auth: true, nav: 'wishes' });
})();
