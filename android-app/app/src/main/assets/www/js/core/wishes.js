/* ===== wishes.js - wishes + draft persistence (SIMULATED local storage; backend pending)
   A device may create at most 3 new wishes (cards) per day; received wishes are exempt. ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var KEY = 'wishes', DRAFT = 'draft';
  var MAX_NEW_PER_DAY = 3;
  var DAY_MS = 24 * 60 * 60 * 1000;

  /* the Elegant theme was removed: old wishes and drafts that used it now use Luxury */
  function fix(w) { if (w && w.themeId === 'elegant') w.themeId = 'luxury'; return w; }
  function all() { return W.store.get(KEY, []).map(fix); }
  function write(list) { return W.store.set(KEY, list); }

  W.wishes = {
    list: function () { return all().slice().sort(function (a, b) { return b.updatedAt - a.updatedAt; }); },
    get: function (id) { return all().filter(function (w) { return w.id === id; })[0] || null; },
    /** returns {ok, wish?, error?} */
    save: function (wish) {
      var list = all(), now = Date.now(), i = list.findIndex(function (w) { return w.id === wish.id; });
      /* Daily creation limit: at most MAX_NEW_PER_DAY new wishes per day.
         Received wishes are not new creations, so they are exempt. */
      if (i < 0 && !wish.received) {
        var dayAgo = now - DAY_MS;
        var recent = list.filter(function (w) { return w.createdAt && w.createdAt >= dayAgo; }).length;
        if (recent >= MAX_NEW_PER_DAY) return { ok: false, error: 'daily limit' };
      }
      wish.updatedAt = now;
      if (i >= 0) list[i] = wish; else { wish.createdAt = now; list.push(wish); }
      var r = write(list);
      /* Share it online too (non-blocking). The local copy stays the source of truth.
         Wishes received from someone else's link are never re-uploaded: that would
         waste a KV write and could put media back after the first-open claim. */
      if (r.ok && W.cloud && W.cloud.enabled() && !wish.received) {
        W.cloud.publish(wish).then(function (res) {
          if (res.ok) W.wishes.markCloud(wish.id);
          else if (W.toast) W.toast('Saved on this device - sharing online failed (offline?).', 'bad');
        });
      }
      return r.ok ? { ok: true, wish: wish } : { ok: false, error: r.error };
    },
    /** Remember that a wish is online (never triggers another upload). */
    markCloud: function (id, at) {
      var list = all(), w = list.filter(function (x) { return x.id === id; })[0];
      if (!w) return;
      w.cloudAt = at || Date.now();
      write(list);
    },
    /** Upload every wish that was never shared online (or changed since) - e.g.
        wishes made before the cloud existed. Runs silently at start-up. */
    syncAll: function () {
      if (!W.cloud || !W.cloud.enabled()) return;
      all().forEach(function (w) {
        if (w.received) return;   // received wishes belong to the sender, not this device
        if (w.cloudAt && w.cloudAt >= (w.updatedAt || 0)) return;
        W.cloud.publish(w).then(function (r) { if (r.ok) W.wishes.markCloud(w.id); });
      });
    },
    remove: function (id) { write(all().filter(function (w) { return w.id !== id; })); },
    setStatus: function (id, status) { var w = W.wishes.get(id); if (w) { w.status = status; W.wishes.save(w); } return w; },
    duplicate: function (id) {
      var w = W.wishes.get(id); if (!w) return null;
      var c = JSON.parse(JSON.stringify(w)); c.id = W.uid(); c.status = 'active'; c.title = (w.title || 'Wish') + ' (copy)';
      return W.wishes.save(c).ok ? c : null;
    },
    /* ----- draft (in-progress form). The PIN itself is never stored, only pinRec (salted hash). ----- */
    draft: {
      get: function () { return fix(W.store.get(DRAFT, null)); },
      set: function (d) { d.updatedAt = Date.now(); return W.store.set(DRAFT, d); },
      clear: function () { W.store.remove(DRAFT); },
      blank: function (occId, themeId) {
        var o = W.catalog.occasion(occId), s = W.settings.get();
        return { v: 1, occasionId: occId, themeId: themeId || (o.themes.indexOf('pastel') >= 0 ? 'pastel' : o.themes[0]), editId: null,
          data: { lang: (W.lang ? W.lang() : 'en'), recipient: '', sender: '', age: '', date: '', relation: '', message: '', signoff: 'With all my love,', finalMessage: '', music: W.catalog.theme(themeId || (o.themes.indexOf('pastel') >= 0 ? 'pastel' : o.themes[0])).music || s.musicDefault, photos: [], voice: null, pinRec: null } };
      },
      /** Quick Create: only name + relationship; everything else is filled automatically (and stays editable). */
      quick: function (occId, name, rel, themeId) {
        var o = W.catalog.occasion(occId), ses = W.auth.session(), d = W.wishes.draft.blank(occId, themeId);
        var df = o.fields.filter(function (f) { return f.type === 'date'; })[0], n = new Date();
        d.quick = true; d.step = 2; d.data.recipient = W.message.clean(name, 40); d.data.relation = rel;
        d.data.sender = ses && !ses.guest && ses.name ? ses.name : (W.lang() === 'hi' ? 'Aapka apna' : 'Someone special');
        if (df) d.data[df.key] = n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2);
        d.data.message = W.words.suggest(occId, d.data, 0)[0];
        W.wishes.draft.set(d); return d;
      },
      fromWish: function (w) { return { v: 1, occasionId: w.occasionId, themeId: w.themeId === 'elegant' ? 'luxury' : w.themeId, editId: w.id, data: JSON.parse(JSON.stringify(w.data)) }; }
    }
  };
})();
