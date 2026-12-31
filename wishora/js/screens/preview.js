/* ===== preview.js - Personalized Preview (/preview), Final Confirmation (/confirm), Saved + Share (/saved/:id) =====
   Preview runs from the DRAFT but never writes to it. Saving is SIMULATED/local (backend pending). */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var esc = W.esc;

  function needDraft(root) {
    var d = W.wishes.draft.get();
    if (!d || !W.catalog.occasion(d.occasionId) || !d.data || !d.data.recipient) {
      root.innerHTML = W.ui.stateCard('Nothing to preview yet', 'Fill in the form first and your wish will appear here.', '<button class="btn btn-gold" id="gc">Go to form</button>');
      W.$('#gc', root).onclick = function () { W.router.go('/create'); }; return null;
    }
    return d;
  }

  /* ---------- Personalized preview ---------- */
  W.router.add('/preview', function (root) {
    var d = needDraft(root); if (!d) return;
    var C = W.catalog, o = C.occasion(d.occasionId), th = C.theme(d.themeId), data = d.data, player = null;
    root.innerHTML = '<div class="pvw">' + W.ui.header('sub') + '<div class="wiz" style="padding-top:0">' + W.ui.wizard(2) + '</div><h1 class="script gold-text center" style="font-size:38px;margin:4px 0">' + esc(W.t('prev.title')) + '</h1>' +
      '<p class="muted center small">This is exactly what ' + esc(data.recipient) + ' will see. Nothing is saved yet.</p>' +
      '<div class="pvw-stage" id="stage"></div>' +
      '<div class="sum-chips"><span class="chip on">' + esc(C.occLabel(d.occasionId, data)) + ' • ' + esc(th.name) + '</span><span class="chip">' + ic('image', 14) + ' ' + data.photos.length + ' photo' + (data.photos.length === 1 ? '' : 's') + '</span><span class="chip">' + ic('mic', 14) + ' ' + (data.voice ? 'Voice' : 'No voice') + '</span><span class="chip">' + ic('music', 14) + ' ' + esc((C.music.filter(function (m) { return m.id === data.music; })[0] || { name: 'No Music' }).name) + '</span>' + (data.pinRec ? '<span class="chip">' + ic('lock', 14) + ' PIN</span>' : '') + '</div>' +
      '<div class="edit-bar" aria-label="Edit options"><p class="edit-hint"><span class="edit-tag">' + ic('pen', 14) + ' EDIT</span> ' + esc(W.t('edit.hint')) + '</p><div class="edit-btns two"><button class="edit-btn" id="ed-adv" type="button"><i class="ei">' + ic('sparkle', 22) + '</i><span><b>Advanced</b><small>Colours, add game page</small></span></button><button class="edit-btn" id="edit" type="button"><i class="ei">' + ic('refresh', 22) + '</i><span><b>' + esc(W.t('prev.change')) + '</b><small>Pick another look</small></span></button></div></div>' +
      '<div class="act-row"><button class="btn btn-gold btn-block" id="go">' + '<span id="go-t">Next page</span> ' + ic('arrow', 18) + '</button></div><div class="act-row" style="padding-top:0"><button class="btn btn-ghost btn-block" id="skip" type="button">' + ic('check', 18) + ' Skip to Confirm &amp; Save</button></div></div>';
    W.ui.bindHeader(root, { backTo: '/create' });
    var curType = 'opening', curIdx = 0, lastIdx = 99;
    function start(keep) {
      var st = W.$('#stage', root); st.innerHTML = '';
      if (player) { try { player.destroy(); } catch (e) { } }
      player = W.engine.mount(st, { occasionId: d.occasionId, themeId: d.themeId, data: data }, { mode: 'preview', onPick: function (spec) { pick(spec); }, onConfirm: function () { W.router.go('/confirm'); }, exitIcon: 'undo', exitLabel: 'Restart preview', onExit: function () { curIdx = 0; start(); },
        onScene: function (type, i) { curType = type; curIdx = i; lastIdx = player ? player.sceneTypes.length - 1 : 99; var gt = W.$('#go-t', root); if (gt) gt.textContent = i >= lastIdx ? 'Confirm & Save' : 'Next page'; var nm = W.$('#pg-name', root); if (nm) nm.textContent = (W.editor.SCENE_NAMES[type] || type).replace(' (always on)', ''); } });
      if (keep) player.goto(Math.min(keep, player.sceneTypes.length - 1));
    }
    start();
    /* New Year theme: if the user reached the preview without seeing the theme settings yet (e.g. Play Sample), ask once */
    var nyT = 0;
    if (W.editor && W.editor.nyNeedsAsk && W.editor.nyNeedsAsk(d)) {
      nyT = setTimeout(function () { if (W.router.parse().path === '/preview' && W.editor.nyNeedsAsk(d)) W.editor.askNY(d, function () { if (W.router.parse().path === '/preview') { d = W.wishes.draft.get() || d; data = d.data; start(curIdx); } }); }, 350);
    }
    /* Undo / Reset: history holds the editable parts only (never photos or voice, which can be large) */
    var hist = [];
    function snap() { return JSON.stringify({ custom: data.custom || null, kawaii: data.kawaii || null, message: data.message, signoff: data.signoff }); }
    function apply(j) { var o2 = JSON.parse(j); data.custom = o2.custom || undefined; data.kawaii = o2.kawaii || undefined; data.message = o2.message; data.signoff = o2.signoff; if (!o2.custom) delete data.custom; if (!o2.kawaii) delete data.kawaii; W.wishes.draft.set(d); }
    
    function afterEdit() { d = W.wishes.draft.get() || d; data = d.data; var last = hist[hist.length - 1]; if (last === snap()) hist.pop(); start(curIdx); }
    function openEd(a, b, c) { d = W.wishes.draft.get() || d; data = d.data; hist.push(snap()); if (hist.length > 20) hist.shift(); W.editor.open(d, afterEdit, b, c); void a; }
    W.$('#ed-adv', root).onclick = function () { openEd(0, 'colours'); };
    function pick(spec) {
      d = W.wishes.draft.get() || d; data = d.data; hist.push(snap()); if (hist.length > 20) hist.shift();
      if (spec.kind === 'scene') W.editor.open(d, afterEdit, null, spec.scene);
      else W.inlineEdit.open(d, spec, afterEdit);
    }
    W.$('#edit', root).onclick = function () { W.router.go('/themes'); };
    W.$('#go', root).onclick = function () { if (player && curIdx < player.sceneTypes.length - 1) { player.goto(curIdx + 1); var st = W.$('#stage', root); if (st && st.scrollIntoView) st.scrollIntoView({ block: 'start', behavior: 'smooth' }); } else W.router.go('/confirm'); };
    W.$('#skip', root).onclick = function () { W.router.go('/confirm'); };
    return function () { clearTimeout(nyT); if (player) player.destroy(); };
  }, { auth: true, nav: 'create' });

  /* ---------- Final confirmation + save ---------- */
  W.router.add('/confirm', function (root) {
    var d = needDraft(root); if (!d) return;
    var C = W.catalog, o = C.occasion(d.occasionId), th = C.theme(d.themeId), data = d.data, busy = false;
    var rows = [['Template', C.occLabel(d.occasionId, data) + ' • ' + th.name], ['For', data.recipient], ['From', data.sender],
      ['Message', data.message.length > 70 ? data.message.slice(0, 70) + '…' : data.message], ['Photos', data.photos.length + ' added'], ['Voice message', data.voice ? 'Recorded (' + data.voice.dur + 's)' : 'None'],
      ['Music', data.music === 'custom' && data.song ? 'My song: ' + data.song.name : (C.music.filter(function (m) { return m.id === data.music; })[0] || { name: 'None' }).name], ['Secret PIN', data.pinRec ? 'Yes - share it separately from the link' : 'No']];
    root.innerHTML = '<div class="confirm">' + W.ui.header('sub') + '<h1 class="script gold-text center" style="font-size:38px;margin:6px 0">Ready to Save?</h1>' +
      '<div class="sum-card">' + rows.map(function (r) { return '<div class="sum-row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>' +
      (W.cloud && W.cloud.enabled()
        ? '<div class="note" style="margin:12px 0"><span class="badge free">Online</span> Your wish is saved on <b>this device</b> and shared online - the link opens on any device.</div>'
        : '<div class="note" style="margin:12px 0"><span class="badge pending">Prototype</span> Your wish is saved on <b>this device only</b>. The link will open on this browser until online sharing is enabled.</div>') +
      '<div id="save-state"></div><div class="act-row"><button class="btn btn-ghost" id="edit">' + ic('back', 18) + ' Back / Edit</button><button class="btn btn-gold" id="save">' + ic('check', 20) + ' ' + (d.editId ? 'Save Changes' : 'Save & Get Link') + '</button></div></div>';
    W.ui.bindHeader(root, { backTo: '/preview' });
    W.$('#edit', root).onclick = function () { W.router.go('/create'); };
    var stateBox = W.$('#save-state', root), btn = W.$('#save', root);
    async function save() {
      if (busy) return; busy = true; btn.disabled = true;
      stateBox.innerHTML = '<div class="prog-line"><div class="prog"><i id="pg" style="width:8%"></i></div><small id="pt">Saving your wish...</small></div>';
      var pg = W.$('#pg', root), pt = W.$('#pt', root);
      try {
        await W.sleep(350); pg.style.width = '45%'; await W.sleep(350); pg.style.width = '80%'; pt.textContent = 'Generating your private link...';
        var existing = d.editId && W.wishes.get(d.editId);
        var wish = existing || { id: W.uid(), status: 'active', storage: 'local-simulated' };
        wish.occasionId = d.occasionId; wish.themeId = d.themeId; wish.templateId = d.occasionId + '-' + d.themeId; wish.title = C.occLabel(d.occasionId, data) + ' for ' + data.recipient;
        wish.data = JSON.parse(JSON.stringify(data));
        var r = W.wishes.save(wish);
        if (!r.ok) throw new Error(r.error === 'quota' ? 'Your device storage is full. Remove a photo or delete old wishes, then retry.' : 'Storage is blocked in this browser, so the wish could not be saved.');
        pg.style.width = '100%'; await W.sleep(250);
        W.wishes.draft.clear(); W.router.go('/saved/' + encodeURIComponent(wish.id), { replace: true });
      } catch (e) {
        busy = false; btn.disabled = false;
        stateBox.innerHTML = '<div class="note bad-note" role="alert">' + esc(e.message || 'Could not save.') + ' <button class="btn btn-ghost btn-sm" id="retry">' + ic('refresh', 16) + ' Retry</button></div>';
        W.$('#retry', root).onclick = save;
      }
    }
    btn.onclick = save;
  }, { auth: true, nav: 'create' });

  /* ---------- Saved + share ---------- */
  W.router.add('/saved/:id', function (root, p) {
    var w = W.wishes.get(p.id);
    if (!w) { root.innerHTML = W.ui.stateCard('Wish not found', 'It may have been deleted.', '<button class="btn btn-gold" onclick="W.router.go(\'/wishes\')">My Wishes</button>'); return; }
    var url = W.share.link(w.id), msg = 'I made a special surprise for ' + w.data.recipient + ' ♥';
    root.innerHTML = '<div class="saved">' + W.ui.header('sub') + '<div class="wiz" style="padding-top:0">' + W.ui.wizard(3) + '</div><div class="saved-art float">' + W.art.gift() + '</div><h1 class="script gold-text center" style="font-size:40px">Your Wish is Ready!</h1><p class="muted center">Tap the green button to send it to ' + esc(w.data.recipient) + '.</p>' +
      '<div class="act-row" style="padding:6px 0"><a class="btn wa-btn btn-block big-cta" id="wa" target="_blank" rel="noopener" href="' + esc(W.share.whatsapp(W.t('share.wamsg', { name: w.data.recipient }), url)) + '">' + ic('share', 20) + ' ' + esc(W.t('share.wa')) + '</a></div>' +
      '<div class="link-box"><input readonly id="lk" value="' + esc(url) + '" aria-label="Wish link"><button class="btn btn-gold btn-sm" id="cp">' + ic('copy', 16) + ' Copy</button></div>' +
      '<div class="act-row"><button class="btn btn-ghost" id="sh">' + ic('share', 20) + ' Share other way</button><button class="btn btn-ghost" id="op">' + ic('eye', 20) + ' Open Wish</button></div>' +
      '<div class="qr-box"><canvas id="qr" width="210" height="210" role="img" aria-label="QR code for the wish link"></canvas><small>' + esc(W.t('share.qr')) + '</small></div><div class="act-row" style="padding-top:6px"><button class="btn btn-ghost btn-block" id="qrdl">' + ic('download', 18) + ' ' + esc(W.t('share.dl')) + '</button></div>' +
      '<div class="note" style="margin-top:12px"><b>Download as video</b><br><small>Creates a 25-second slideshow video of this wish (title, photos, message, music). MP4 on browsers that support it, otherwise WebM. It takes about 25 seconds - keep this screen open.</small><div class="prog-line" id="vid-pg" hidden><div class="prog"><i style="width:0"></i></div></div></div>' +
      '<div class="act-row" style="padding-top:6px"><button class="btn btn-ghost btn-block" id="vid">' + ic('download', 18) + ' Download video</button></div>' +
      '<div class="targets">' + W.share.targets(msg, url).map(function (t) { return '<a class="btn btn-dark btn-sm" target="_blank" rel="noopener" href="' + esc(t.href) + '">' + esc(t.name) + '</a>'; }).join('') + '</div>' +
      (w.data.pinRec ? '<div class="note" style="margin-top:14px">' + ic('lock', 16) + ' <b>PIN reminder:</b> send the 4-digit PIN to ' + esc(w.data.recipient) + ' <u>separately</u> from this link (a different message or a call).</div>' : '') +
      (W.cloud && W.cloud.enabled()
        ? '<div class="note" id="online-note" style="margin-top:12px">Sharing online...</div>'
        : '<div class="note" style="margin-top:12px"><span class="badge pending">Pending</span> ' + esc(W.t('share.qrnote')) + '</div>') +
      '<button class="btn btn-ghost btn-block" id="mw" style="margin-top:14px">' + ic('heart', 18) + ' Go to My Wishes</button></div>';
    W.ui.bindHeader(root, { back: function () { W.router.go('/wishes'); } });
    W.$('#cp', root).onclick = async function () { W.toast((await W.share.copy(url)) ? 'Link copied!' : 'Could not copy - select the link and copy it manually.', 'ok'); };
    W.$('#lk', root).onfocus = function () { this.select(); };
    (function () {
      var vb = W.$('#vid', root), box = W.$('#vid-pg', root), sig = null;
      if (!W.videoExport.supported()) { vb.disabled = true; vb.textContent = 'Video export is not supported in this browser'; return; }
      vb.onclick = async function () {
        if (sig) { sig.cancelled = true; return; }
        sig = { cancelled: false }; vb.textContent = 'Cancel'; box.hidden = false; var bar = box.querySelector('i');
        try {
          var r = await W.videoExport.make({ occasionId: w.occasionId, themeId: w.themeId, data: w.data, signal: sig, onProgress: function (x) { bar.style.width = Math.round(x * 100) + '%'; } });
          var a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = 'wishora-' + String(w.data.recipient || 'wish').replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.' + r.ext; document.body.appendChild(a); a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
          W.toast('Video saved (' + r.ext.toUpperCase() + (r.audio ? ', with music' : ', no music') + ')', 'ok');
        } catch (e) { W.toast(e.message === 'Cancelled' ? 'Cancelled' : 'Could not create the video: ' + e.message, 'bad'); }
        sig = null; box.hidden = true; bar.style.width = '0'; vb.innerHTML = ic('download', 18) + ' Download video';
      };
    })();
    W.$('#sh', root).onclick = async function () { var r = await W.share.native('Wishora', msg, url); if (r === 'copied') W.toast('Link copied (sharing not supported here).'); else if (r === 'failed') W.toast('Could not share. Copy the link instead.', 'bad'); };
    try { W.qr.draw(W.$('#qr', root), url); } catch (e) { var qb = W.$('.qr-box', root); if (qb) qb.innerHTML = '<small>QR could not be made for this link.</small>'; }
    W.$('#qrdl', root).onclick = function () { var c = W.$('#qr', root), a = document.createElement('a'); a.download = 'wishora-qr.png'; a.href = c.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); };
    W.$('#op', root).onclick = function () { W.ownerPreview(w.id); W.router.go('/w/' + encodeURIComponent(w.id)); };
    /* Make sure THIS wish is online before its link is shared (covers wishes made before
       the backend existed, offline saves and edits made after the first upload). */
    (function () {
      var note = W.$('#online-note', root);
      if (!note) return;
      function sync() {
        note.innerHTML = 'Sharing online...';
        W.cloud.publish(w).then(function (r) {
          if (r.ok) note.innerHTML = ic('shield', 16) + ' Shared online - this link and the QR open on any device, no app needed. After the receiver opens it once, the media is kept on their phone and removed from the cloud.';
          else note.innerHTML = '<span class="badge pending">Offline</span> Could not share online (no internet?). The link will not open on other devices until it is uploaded. <button class="btn btn-ghost btn-sm" id="online-retry" type="button">Retry</button>';
          var b = W.$('#online-retry', root); if (b) b.onclick = sync;
        });
      }
      sync();
    })();
    W.$('#mw', root).onclick = function () { W.router.go('/wishes'); };
  }, { auth: true, nav: 'wishes' });
})();
