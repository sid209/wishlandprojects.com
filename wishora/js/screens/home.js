/* ===== home.js - Home: banner, search/filter, 5 occasion cards, featured templates ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };

  var SLIDES = [
    { top: 'Welcome to', big: 'Wishora!', sub: 'Create ♥ Share ♥ Surprise', note: 'Turn Your Feelings into unforgettable Wishes...', art: 'gift' },
    { top: 'Make a', big: 'Birthday Wish', sub: 'Cake, candles & confetti', note: 'Add photos, a voice message and music.', art: 'cake' },
    { top: 'Say it with', big: 'Love', sub: 'Playful, romantic, unforgettable', note: 'Pick a theme and personalise it in minutes.', art: 'heart' },
    { top: 'Share the', big: 'Surprise', sub: 'One private link', note: 'Add an optional PIN for extra privacy.', art: 'panda' }
  ];

  function themeArt(k) { return W.art.themeIcon(k); }

  function themeKind(k) { return k === 'kawaii' ? 'bear' : k === 'luxury' ? 'gift' : k === 'pastel' ? 'cake' : k === 'royal' ? 'rings' : k === 'floral' ? 'bouquet' : k === 'emotional' ? 'heart' : k === 'scrapbook' ? 'rabbit' : 'heart'; }

  W.router.add('/home', function (root, params, q) {
    W.router.go('/theme/romantic', { replace: true });
    var offs3 = function () { }, C = W.catalog, query = '', tab = (q && q.get && q.get('tab') === 'themes') ? 'themes' : 'templates', pick = (q && q.get && C.themes[q.get('theme')]) ? q.get('theme') : '', timer, idx = 0;
    root.innerHTML = '<div class="home">' + W.ui.header('main') + '<div id="hm-body"></div><div id="hm-ad"></div></div>';
    W.ui.bindHeader(root);
    W.$('#hm-ad', root).appendChild(W.ads.create('home'));
    W.ads.onOpen();   // one labelled ad at the very bottom, away from buttons
    var body = W.$('#hm-body', root);

    function qs(occ, th) { return '/create?occ=' + occ + (th ? '&theme=' + th : ''); }
    function matches(occId) {
      var o = C.occasions[occId], q = query.trim().toLowerCase();
      return !q || (o.name + ' ' + o.short + ' ' + o.tagline).toLowerCase().indexOf(q) >= 0;
    }
    function templatesView() {
      var occ = C.occasionOrder.filter(matches);
      var feat = C.featured.filter(function (k) {
        var t = C.templates[k], q = query.trim().toLowerCase(); return !q || (t.name + ' ' + C.occasions[t.occasion].name).toLowerCase().indexOf(q) >= 0;
      });
      var note = pick ? '<div class="pick-note"><span>Theme: <b>' + W.esc(C.themes[pick].name) + '</b> - now choose an occasion</span><button id="clrth" aria-label="Clear theme">' + ic('x', 16) + '</button></div>' : '';
      var grid = occ.length ? '<div class="occ-grid">' + occ.map(function (id, i) {
        var o = C.occasions[id];
        return '<button class="occ-card occ-' + id + (i < 6 ? ' sm' : ' lg') + '" data-occ="' + id + '"><div class="occ-art"' + (o.cardArt ? ' data-card="1"' : ' data-h3d="' + o.art + '"') + '>' + W.art.byKey(o.cardArt || o.art) + '</div><span class="ribbon">' + (o.name.indexOf('Happy ') === 0 ? 'Happy<br>' + W.esc(o.name.slice(6)) : W.esc(o.name)) + '<i>' + ic('arrow', 16) + '</i></span></button>';
      }).join('') + '</div>' : '<div class="empty-note"><p>No occasions match "' + W.esc(query) + '".</p><button class="btn btn-ghost btn-sm" id="clr">Clear search</button></div>';
      var fe = feat.length ? '<div class="sec-head"><h2>' + ic('star', 22) + ' Featured Surprise Templates</h2><button class="viewall" id="va">All Themes ' + ic('arrow', 14) + '</button></div><div class="feat-row">' + feat.map(function (k) {
        var t = C.templates[k];
        return '<button class="feat" data-t="' + k + '" aria-label="Create ' + W.esc(t.name) + '"><div class="feat-art">' + W.art.byKey(t.featuredArt || 'heart') + '</div><span class="feat-play">' + ic('play', 16) + '</span></button>';
      }).join('') + '</div>' : '';
      return note + grid + fe;
    }
    function themesView() {
      return '<div class="sec-head"><h2>' + ic('star', 22) + ' All Themes</h2></div><p class="th-hint">Tap a theme to preview it. Every theme works with every occasion.</p><div class="th-list">' + C.themeOrder.map(function (k) {
        var h = C.themes[k];
        return '<button class="th-card' + (pick === k ? ' on' : '') + '" data-th="' + k + '" style="--t1:' + h.swatch[0] + ';--t2:' + h.swatch[1] + '"><span class="th-art" data-h3d="' + W.themeKind3d(k) + '">' + themeArt(k) + '</span><b>' + W.esc(h.name) + (k === 'kawaii' || k === 'fireworks' || k === 'island' ? ' <i class="new">GAME</i>' : '') + '</b><small>' + W.esc(h.desc) + '</small></button>';
      }).join('') + '</div>';
    }
    function draw() {
      offs3(); offs3 = function () { };
      body.innerHTML = '<section class="banner" aria-roledescription="carousel">' + SLIDES.map(function (s, i) {
        return '<div class="slide' + (i === idx ? ' on' : '') + '"><div class="slide-txt"><p class="script s-top">' + s.top + '</p><h1 class="script s-big">' + s.big + '</h1><p class="s-sub">' + s.sub + '</p><p class="script s-note">' + s.note + '</p></div><div class="slide-art float" data-h3d="' + s.art + '">' + W.art.byKey(s.art) + '</div></div>';
      }).join('') + '<div class="dots">' + SLIDES.map(function (_, i) { return '<button class="dot' + (i === idx ? ' on' : '') + '" data-i="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>'; }).join('') + '</div></section>' +
        '<form class="search" id="sf" role="search">' + ic('search', 22) + '<input id="sq" type="search" placeholder="Search for wishes... (e.g. Birthday, Love, Anniversary)" value="' + W.esc(query) + '" aria-label="Search wishes"><button class="go" aria-label="Search" type="submit">' + ic('arrow', 20) + '</button></form>' +
        '<div class="home-tools"><button class="quick" id="hq" type="button"><span class="qi">' + ic('sparkle', 26) + '</span><span><b>⚡ ' + W.esc(W.t('home.quick')) + '</b><small>' + W.esc(W.t('home.quicksub')) + '</small></span></button>' +
        '</div>' +
        '<div class="home-tabs" role="tablist"><button class="htab' + (tab === 'templates' ? ' on' : '') + '" role="tab" aria-selected="' + (tab === 'templates') + '" data-tab="templates">' + ic('gift', 18) + ' Templates</button><button class="htab' + (tab === 'themes' ? ' on' : '') + '" role="tab" aria-selected="' + (tab === 'themes') + '" data-tab="themes">' + ic('star', 18) + ' Themes</button></div>' +
        (tab === 'templates' ? templatesView() : themesView());
      bind();
      if (W.hero3d) { try { offs3 = W.hero3d.cards(body); } catch (e) { console.warn(e); } }
    }
    function bind() {
      W.$$('[data-occ]', body).forEach(function (b) { b.onclick = function () { W.router.go(qs(b.dataset.occ, pick)); }; });
      W.$$('[data-t]', body).forEach(function (b) { b.onclick = function () { var t = C.templates[b.dataset.t]; W.router.go(qs(t.occasion, t.theme)); }; });
      W.$$('[data-i]', body).forEach(function (b) { b.onclick = function () { idx = +b.dataset.i; show(); restart(); }; });
      W.$$('[data-tab]', body).forEach(function (b) { b.onclick = function () { tab = b.dataset.tab; draw(); }; });
      W.$$('[data-th]', body).forEach(function (b) { b.onclick = function () { W.router.go('/theme/' + b.dataset.th); }; });
      W.$('#hq', body).onclick = function () {
        var sel = 'birthday', h = '<div class="chips wrapc" id="q-occ" style="padding:0 0 8px">' + C.occasionOrder.map(function (id) { return '<button type="button" class="chip' + (id === sel ? ' on' : '') + '" data-o="' + id + '">' + W.esc(C.occasions[id].short) + '</button>'; }).join('') + '</div>' +
          '<div class="field"><label for="q-name">' + W.esc(W.t('f.name')) + ' <span class="req">*</span></label><input class="input" id="q-name" maxlength="40" placeholder="' + W.esc(W.t('f.nameph')) + '"><div class="err" id="q-e1"></div></div>' +
          '<div class="field" style="margin-top:10px"><label for="q-rel">' + W.esc(W.t('f.rel')) + ' <span class="req">*</span></label><select class="select" id="q-rel"><option value="">' + W.esc(W.t('f.relph')) + '</option>' + ['Friend', 'Partner', 'Husband', 'Wife', 'Brother', 'Sister', 'Mom', 'Dad', 'Son', 'Daughter', 'Colleague', 'Other'].map(function (r) { return '<option>' + r + '</option>'; }).join('') + '</select><div class="err" id="q-e2"></div></div>' +
          '<button class="btn btn-gold btn-block" id="q-go" style="margin-top:14px">' + ic('sparkle', 20) + ' ' + W.esc(W.t('q.go')) + '</button>';
        var api = W.sheet.open({ title: '⚡ ' + W.t('q.title'), body: h });
        W.$$('[data-o]', api.body).forEach(function (c) { c.onclick = function () { sel = c.dataset.o; W.$$('[data-o]', api.body).forEach(function (x) { x.classList.toggle('on', x === c); }); }; });
        api.body.querySelector('#q-go').onclick = function () {
          var nm = api.body.querySelector('#q-name').value.trim(), rl = api.body.querySelector('#q-rel').value;
          api.body.querySelector('#q-e1').textContent = nm ? '' : W.t('req.name'); api.body.querySelector('#q-e2').textContent = rl ? '' : W.t('req.rel');
          if (!nm || !rl) return;
          W.wishes.draft.quick(sel, nm, rl, pick || undefined); api.close(); W.toast(W.t('q.done'), 'ok'); W.router.go('/preview');
        };
      };
      var ct = W.$('#clrth', body); if (ct) ct.onclick = function () { pick = ''; draw(); };
      var sf = W.$('#sf', body), sq = W.$('#sq', body);
      sf.onsubmit = function (e) { e.preventDefault(); query = sq.value; tab = 'templates'; draw(); };
      sq.oninput = W.debounce(function () { query = sq.value; if (tab !== 'templates') tab = 'templates'; var keep = sq.selectionStart; draw(); var n = W.$('#sq', body); n.focus(); try { n.setSelectionRange(keep, keep); } catch (e) {} }, 220);
      var c = W.$('#clr', body); if (c) c.onclick = function () { query = ''; draw(); };
      var va = W.$('#va', body); if (va) va.onclick = function () { tab = 'themes'; draw(); };
    }
    function show() { W.$$('.slide', body).forEach(function (s, i) { s.classList.toggle('on', i === idx); }); W.$$('.dot', body).forEach(function (d, i) { d.classList.toggle('on', i === idx); }); }
    function restart() { clearInterval(timer); if (!W.reducedMotion()) timer = setInterval(function () { idx = (idx + 1) % SLIDES.length; show(); }, 4500); }
    draw(); restart(); if (W.tour) setTimeout(W.tour.maybe, 400);
    return function () { clearInterval(timer); offs3(); };
  }, { auth: true, nav: 'home' });
})();
