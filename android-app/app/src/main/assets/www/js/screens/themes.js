/* ===== themes.js - Theme / preview page (/themes), shown AFTER the details form, plus preview-only page (/theme/:id).
   Flow: Home -> Templates -> /create (details) -> /themes (pick + FULL CUSTOMISE) -> /preview -> /confirm -> /saved.
   Home -> Themes -> /theme/:id is PREVIEW ONLY (sample data, no wish can be created there). ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var esc = W.esc;

  function themeArt(k) { return W.art.themeIcon(k); }

  function stageArt(d, themeId) {
    var C = W.catalog, o = C.occasion(d.occasionId), p = Object.assign({}, C.theme(themeId).pal, d.data.custom && d.data.custom.pal || {}), name = d.data.recipient || '';
    var T = W.words.get(d.occasionId, d.data);
    var main = themeId === 'kawaii' ? '<span class="sp-kw" data-kwp></span>' : (o.art === 'bear' ? W.art.cake() : W.art.byKey(o.art));
    return '<div class="stage-prev tilt" style="--bg1:' + p.bg1 + ';--bg2:' + p.bg2 + '"><div class="sp-bear tl-2">' + W.art.bear('') + '</div><div class="sp-main tl-3"' + (themeId === 'kawaii' ? '' : '') + '>' + main + '</div><div class="sp-card tl-1"><b class="script">' + esc(o.isCustom && d.data.occName ? d.data.occName : o.headline) + '</b><i>' + ic('heart', 14) + '</i><small class="script">For ' + esc(name) + (d.data.relation ? ' <em>(' + esc(d.data.relation) + ')</em>' : '') + '</small></div></div>';
  }
  function tileGrid(order, tid, C) {
    return '<div class="theme-grid t4" role="radiogroup" aria-label="Themes">' + order.map(function (k) {
      var h = C.theme(k);
      return '<button class="theme-tile' + (k === tid ? ' on' : '') + '" role="radio" aria-checked="' + (k === tid) + '" data-th="' + k + '" style="--t1:' + h.swatch[0] + ';--t2:' + h.swatch[1] + '"><span class="tt-art" data-h3d="' + W.themeKind3d(k) + '">' + themeArt(k) + '</span><span class="tt-ck">' + ic('check', 16) + '</span>' + (k === 'kawaii' || k === 'fireworks' || k === 'island' ? '<span class="tt-b badge free">GAME</span>' : '') + '<b>' + esc(h.name) + '</b></button>';
    }).join('') + '</div>';
  }
  function infoCard(th, tid) {
    return '<div class="theme-info"><div class="ti-art" data-h3d="' + W.themeKind3d(tid) + '">' + themeArt(tid) + '</div><div class="ti-txt"><h3>' + ic('star', 18) + ' ' + esc(th.name) + ' Theme</h3><p>' + esc(th.desc) + '</p></div><ul><li>' + ic('check', 14) + ' 3D-style visuals</li><li>' + ic('check', 14) + ' Colours, texts &amp; photos editable</li><li>' + ic('check', 14) + ' Words match your relationship</li></ul></div>';
  }

  /* ================= FULL CUSTOMISE (colours / texts / photos / scenes / game) ================= */
  var PRESETS = [
    ['Rose Gold', { bg1: '#fbd3d3', bg2: '#e29a9a', accent: '#b76e79', paper: '#fff3ee', ink: '#4a1f26', glow: '#ffd0c4', btn: '#b76e79' }],
    ['Ocean', { bg1: '#0f4c81', bg2: '#1e90b8', accent: '#ffd166', paper: '#eef9ff', ink: '#08324f', glow: '#8fe3ff', btn: '#ffd166' }],
    ['Forest', { bg1: '#0b3d2e', bg2: '#2f8f5b', accent: '#f4d35e', paper: '#f4fbf1', ink: '#12372a', glow: '#a8e6a1', btn: '#f4d35e' }],
    ['Sunset', { bg1: '#ff7e5f', bg2: '#feb47b', accent: '#c2185b', paper: '#fff5ec', ink: '#4a1d12', glow: '#ffd9a0', btn: '#c2185b' }],
    ['Lavender', { bg1: '#c9b6ff', bg2: '#8e7cc3', accent: '#6a3fb5', paper: '#faf5ff', ink: '#2d1b52', glow: '#e5d4ff', btn: '#6a3fb5' }],
    ['Midnight', { bg1: '#0b1026', bg2: '#2b2f77', accent: '#ffd166', paper: '#f3f0ff', ink: '#1a1640', glow: '#7f8cff', btn: '#ffd166' }],
    ['Mint', { bg1: '#d7fff1', bg2: '#8fe3cf', accent: '#0f9d7a', paper: '#f4fffb', ink: '#0b3d33', glow: '#b5ffe9', btn: '#0f9d7a' }],
    ['Candy', { bg1: '#ff9ccf', bg2: '#ffe3a3', accent: '#e2338f', paper: '#fff7fb', ink: '#5a1740', glow: '#ffd1ea', btn: '#e2338f' }]
  ];
  var PAL_FIELDS = [['bg1', 'Background (top)'], ['bg2', 'Background (bottom)'], ['accent', 'Accent / highlights'], ['paper', 'Card / letter paper'], ['ink', 'Text on card'], ['glow', 'Floating hearts glow'], ['btn', 'Button']];
  var SCENE_NAMES = { royalgallery: 'Royal portrait hall', xmas: 'Christmas game', nyfire: 'New Year fireworks story', island: 'Island New Year game', opening: 'Opening gift', countdown: 'Curtain countdown', celebration: 'Celebration', reveal: 'Surprise question', gifts: 'Choose a gift', song: 'Song / video', photos: 'Photos', flipbook: 'Photo book', polaroids: 'Photo board', scrapboard: 'Scrapbook table', scratch: 'Scratch card', balloons: 'Balloon pop', lovemeter: 'Love meter', vault: 'Golden vault', match: 'Match game', photopuzzle: 'Photo puzzle', photostack: 'Photo stack', garden: 'Garden', scroll: 'Royal scroll', holdheart: 'Hold the heart', fogphoto: 'Misty photos', ribbon: 'Gift ribbon', gallery: 'Frame gallery', seal: 'Sealed letter', chat: 'Chat messages', voice: 'Voice message', letter: 'Letter', board: 'Final page (always on)', kawaii: 'Kawaii Walk game' };

  function openEdit(draft, onDone, startTab, sceneType) {
    var C = W.catalog, K = W.kawaii, th = C.theme(draft.themeId), tpl = C.templateFor(draft.occasionId, draft.themeId);
    var cu = W.engine.normCustom(draft.data.custom);
    var T0 = W.words.get(draft.occasionId, Object.assign({}, draft.data, { custom: null }));
    var kwDef = { love: T0.kawaiiFinale }, kw = K.normalise(draft.data.kawaii, kwDef);
    var pal0 = th.pal, api, area, mode = 'normal';
    try { mode = localStorage.getItem('wishora.edmode') === 'advanced' ? 'advanced' : 'normal'; } catch (e) { }
    mode = (startTab === "colours" || startTab === "scenes" || startTab === "game" || startTab === "nyfire") ? "advanced" : "normal";
    function tabsNow() {
      if (mode === 'advanced') { var a = [['colours', 'Colours']]; if (draft.themeId !== 'kawaii') a.push(['addpage', 'Add page']); if (draft.themeId === 'kawaii' || cu.addGame) a.push(['game', 'Game']); if (draft.themeId === 'fireworks') a.push(['nyfire', 'New Year']); return a; }
      return [['page', 'This page']];
    }
    var tab = (tabsNow().some(function (t) { return t[0] === startTab; }) ? startTab : tabsNow()[0][0]);
    var SC_SEC = { opening: 'Opening', countdown: 'Curtain', celebration: 'Celebration', reveal: 'Question', gifts: 'Gifts', photos: 'Photos', voice: 'Voice', board: 'Final page' };

    function collect() {
      if (!area) return;
      W.$$('[data-pc]', area).forEach(function (i) { cu.pal[i.dataset.pc] = i.value; });
      W.$$('[data-tx]', area).forEach(function (i) { var v = i.value.replace(/[<>]/g, '').trim(); if (v) cu.text[i.dataset.tx] = v; else delete cu.text[i.dataset.tx]; });
      var mg = W.$('[data-msg]', area); if (mg) draft.data.message = mg.value.slice(0, 500);
      var so = W.$('[data-so]', area); if (so) draft.data.signoff = so.value.slice(0, 60);
      var fm = W.$('[data-fm]', area); if (fm) draft.data.finalMessage = W.message.clean(fm.value, 140);
      var lb = W.$('[data-cap]', area); if (lb) cu.photo.label = lb.value.trim() || 'Memory';
      W.$$('[data-sk]', area).forEach(function (i) { var k = i.dataset.sk, at = cu.skip.indexOf(k); if (!i.checked && at < 0) cu.skip.push(k); if (i.checked && at >= 0) cu.skip.splice(at, 1); });
      W.$$('[data-g]', area).forEach(function (b) { kw.gifts[b.dataset.g] = b.checked; });
      W.$$('[data-lb]', area).forEach(function (b) { kw.labels[b.dataset.lb] = b.value; });
      W.$$('[data-ny]', area).forEach(function (i) { cu.ny = cu.ny || {}; var k = i.dataset.ny, v = i.value.replace(/\s+/g, ' ').trim(); if (k === 'pin' || k === 'year') v = v.replace(/\D/g, '').slice(0, 4); if (v) cu.ny[k] = v; else delete cu.ny[k]; });
      kw = K.normalise(kw, kwDef);
    }
    function textRows(sec, intro) {
      return (intro || '') + W.words.EDITABLE.filter(function (e) { return e[2] === sec; }).map(function (e) {
        var ph = String(T0[e[0]] || '').replace(/\{name\}/g, draft.data.recipient || 'name');
        return '<label class="ed-f"><span>' + esc(e[1].replace(/^[A-Za-z ]+: /, '')) + '</span><input class="input sm" data-tx="' + e[0] + '" maxlength="90" value="' + esc(cu.text[e[0]] || '') + '" placeholder="' + esc(ph) + '"></label>';
      }).join('');
    }
    var LS = [['auto', 'Theme default'], ['redrose', 'Red rose frame'], ['goldheart', 'Gold heart frame'], ['heart', 'Rose heart card'], ['floral', 'Floral blush'], ['classic', 'Classic gold'], ['night', 'Starry night']];
    function pagesNow() {
      if (cu.pages) return cu.pages.filter(function (s) { return s !== 'board'; });
      var set = C.sceneSets[tpl.sceneSet].filter(function (s) { return s !== 'board' && cu.skip.indexOf(s) < 0; });
      if (draft.data.youtube && set.indexOf('gifts') < 0 && set.indexOf('song') < 0) set.push('song');
      return set;
    }
    function setPages(a) { cu.pages = a.concat('board'); cu.skip = []; }
    function letterPick() {
      return '<h4 class="ed-h">Letter style</h4><div class="chips wrapc">' + LS.map(function (x) { return '<button type="button" class="chip' + (cu.letterStyle === x[0] ? ' on' : '') + '" data-ls="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    }
    function songBlock() {
      return '<h4 class="ed-h">YouTube song / video</h4><input class="input sm" data-yt inputmode="url" placeholder="https://youtu.be/..." value="' + (draft.data.youtube ? esc('https://youtu.be/' + draft.data.youtube.id) : '') + '"><p class="muted small" data-yts>Paste a YouTube link: the video plays on this page (needs internet).</p>';
    }
    function signoffField() { return '<label class="ed-f"><span>Sign-off</span><input class="input sm" data-so maxlength="60" value="' + esc(draft.data.signoff || '') + '"></label>'; }
    function photoListHtml(PH, mx) {
      return '<h4 class="ed-h">Your photos (' + PH.length + ' / ' + mx + ')</h4><div class="ed-ph">' + PH.map(function (u, i) { return '<div class="ed-th"><img src="' + u + '" alt="Photo ' + (i + 1) + '"><button type="button" data-phdel="' + i + '" aria-label="Remove photo ' + (i + 1) + '">&times;</button></div>'; }).join('') +
        (PH.length < mx ? '<label class="ed-add fpick">+<small>Add photo</small><input type="file" class="fpick-in" data-phfile accept="image/*" multiple></label>' : '') + '</div>';
    }
    function photoStyleHtml() {
      var ps = [['auto', 'Theme default'], ['polaroid', 'Polaroids'], ['carousel', 'Slider'], ['book', 'Photo book'], ['orbit', '3D ring']], fr = [['none', 'No frame'], ['gold', 'Gold'], ['white', 'White'], ['rose', 'Rose']];
      return '<h4 class="ed-h">Photo display style</h4><div class="chips wrapc">' + ps.map(function (x) { return '<button type="button" class="chip' + (cu.photo.style === x[0] ? ' on' : '') + '" data-ps="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<h4 class="ed-h">Photo frame</h4><div class="chips wrapc">' + fr.map(function (x) { return '<button type="button" class="chip' + (cu.photo.frame === x[0] ? ' on' : '') + '" data-pf="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<h4 class="ed-h">Captions</h4><label class="chk"><input type="checkbox" data-pcap' + (cu.photo.captions ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span><span>Show captions</span></label>' +
        '<label class="ed-f"><span>Caption word (e.g. Memory, Moment, Us)</span><input class="input sm" data-cap maxlength="20" value="' + esc(cu.photo.label) + '"></label>';
    }
    function sceneSection(type) {
      var intro = '<p class="muted small">Change the words on this page. Empty = automatic.</p>';
      if (type === 'letter') return '<p class="muted small">Choose how the letter looks and the sign-off. The message itself is written on the Create page.</p>' + signoffField() + letterPick();
      if (type === 'kawaii') return section('game');
      if (type === 'xmas') return '<p class="muted small">Santa drops gifts on the cottage, snowman and tree. The letter shows your message from the Create page.</p>' + signoffField();
      if (type === 'nyfire') return section('nyfire');
      if (type === 'island') return '<p class="muted small">The 3D island game. Names, letter and photos come from the Create page.</p>' + signoffField();
      if (type === 'song') return '<p class="muted small">Add a YouTube song or video. Without a link, the page plays the theme music.</p>' + songBlock();
      if (type === 'gifts') return textRows('Gifts', intro) + songBlock() + '<h4 class="ed-h">Letter gift</h4>' + signoffField() + letterPick();
      if (type === 'board') return textRows('Final page', intro) + '<label class="ed-f"><span>Final message (shown in the gift)</span><input class="input sm" data-fm maxlength="140" value="' + esc(draft.data.finalMessage || '') + '" placeholder="e.g. You are loved more than you know."></label>';
      if (type === 'chat') return '<p class="muted small">The chat shows your message one bubble at a time. Write the message on the Create page.</p>' + signoffField();
      if (type === 'photos' || type === 'flipbook' || type === 'polaroids' || type === 'scrapboard' || type === 'photopuzzle' || type === 'photostack' || type === 'fogphoto' || type === 'gallery' || type === 'royalgallery') return section('photos') + '<h4 class="ed-h">Title</h4>' + textRows('Photos');
      return textRows(SC_SEC[type] || 'Opening', intro);
    }
    function section(t) {
      if (t === 'colours') {
        return '<p class="muted small">Pick a ready colour set or tune every colour. Leave as is to keep the ' + esc(th.name) + ' look.</p><div class="chips wrapc">' +
          '<button type="button" class="chip" data-pre="-1">Theme default</button>' + PRESETS.map(function (p, i) { return '<button type="button" class="chip" data-pre="' + i + '"><i class="sw" style="background:linear-gradient(90deg,' + p[1].bg1 + ',' + p[1].bg2 + ')"></i>' + p[0] + '</button>'; }).join('') + '</div>' +
          '<div class="pal-grid">' + PAL_FIELDS.map(function (f) { var v = cu.pal[f[0]] || pal0[f[0]]; return '<label class="pal-f"><span>' + f[1] + '</span><input type="color" data-pc="' + f[0] + '" value="' + esc(/^#[0-9a-f]{6}$/i.test(v) ? v : '#ffffff') + '"></label>'; }).join('') + '</div>' +
          '<div class="pal-live" id="pl" style="background:linear-gradient(160deg,' + (cu.pal.bg1 || pal0.bg1) + ',' + (cu.pal.bg2 || pal0.bg2) + ')"><span class="pl-card" style="background:' + (cu.pal.paper || pal0.paper) + ';color:' + (cu.pal.ink || pal0.ink) + '">Sample card</span><span class="pl-btn" style="background:' + (cu.pal.btn || pal0.btn) + ';color:' + (cu.pal.paper || pal0.paper) + '">Button</span></div>';
      }
      if (t === 'addpage') {
        return '<p class="muted small">Add an extra page to this wish. It is placed just before the final page.</p><label class="chk addpg"><input type="checkbox" data-addgame' + (cu.addGame ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span><span><b>Kawaii Walk game</b><br><small class="muted">A cute animal walks with you, collecting flowers, cookies and plushies. Customise it in the Game tab.</small></span></label>';
      }
      if (t === 'nyfire') {
        var ny = cu.ny || {};
        var defYear = String(new Date().getFullYear() + 1);
        return '<p class="muted small">The New Year story: enter the PIN, strike the match, light the fuse and watch the midnight fireworks. Your message and photos are used on the letter and photo pages.</p>' +
          '<label class="ed-f"><span>Letter message (can also be written on the Create page)</span><textarea class="textarea" data-msg rows="4" maxlength="500" placeholder="Your New Year message...">' + esc(draft.data.message || '') + '</textarea></label>' +
          '<label class="ed-f"><span>Big show title (stamped over the clock)</span><input class="input sm" data-ny="title" maxlength="30" value="' + esc(ny.title || '') + '" placeholder="Happy New Year"></label>' +
          '<label class="ed-f"><span>Show year</span><input class="input sm" data-ny="year" inputmode="numeric" maxlength="4" value="' + esc(ny.year || defYear) + '" placeholder="' + esc(defYear) + '"></label>' +
          '<label class="ed-f"><span>4-digit PIN to open the story</span><input class="input sm" data-ny="pin" inputmode="numeric" maxlength="4" value="' + esc(ny.pin || '2027') + '" placeholder="2027"></label>' +
          signoffField() + songBlock() +
          '<h4 class="ed-h">Photos</h4>' + photoListHtml(draft.data.photos || [], W.photos.config.max) + photoStyleHtml();
      }
      if (t === 'texts') {
        var last = '';
        return '<p class="muted small">Every line is already written for <b>' + esc(draft.data.relation || 'your')+ '</b> &amp; ' + esc(C.occasion(draft.occasionId).short) + '. Change any line you like; empty = automatic.</p>' + W.words.EDITABLE.map(function (e) {
          var h = e[2] !== last ? '<h4 class="ed-h">' + esc(e[2]) + '</h4>' : ''; last = e[2];
          var ph = String(T0[e[0]] || '').replace(/\{name\}/g, draft.data.recipient || 'name');
          return h + '<label class="ed-f"><span>' + esc(e[1]) + '</span><input class="input sm" data-tx="' + e[0] + '" maxlength="90" value="' + esc(cu.text[e[0]] || '') + '" placeholder="' + esc(ph) + '"></label>';
        }).join('');
      }
      if (t === 'photos' || t === 'flipbook') {
        var PH = draft.data.photos || [], mx = W.photos.config.max;
        return photoListHtml(PH, mx) + '<p class="muted small">JPG, PNG or WebP. Photos are resized to save space.</p>' + photoStyleHtml();
      }
      if (t === 'scenes') {
        var pgs = pagesNow(), NEED = { photos: 'needs photos', flipbook: 'needs photos', voice: 'needs a voice message' }, rest = W.engine.ALL_SCENES.filter(function (s) { return s !== 'board' && pgs.indexOf(s) < 0; });
        return '<p class="muted small">Your wish pages, in order. Move them with the arrows, remove any page, or add any page to this theme.</p><ol class="pg-list">' + pgs.map(function (s, i) {
          return '<li class="pg-row"><span class="pg-n">' + (i + 1) + '</span><span class="pg-t"><b>' + esc(SCENE_NAMES[s] || s) + '</b>' + (NEED[s] ? '<small>' + NEED[s] + '</small>' : '') + '</span>' +
            '<button type="button" class="pg-b" data-pgup="' + i + '" aria-label="Move up"' + (i === 0 ? ' disabled' : '') + '>&uarr;</button><button type="button" class="pg-b" data-pgdn="' + i + '" aria-label="Move down"' + (i === pgs.length - 1 ? ' disabled' : '') + '>&darr;</button><button type="button" class="pg-b" data-pgrm="' + i + '" aria-label="Remove page">&times;</button></li>';
        }).join('') + '<li class="pg-row pg-last"><span class="pg-n">' + (pgs.length + 1) + '</span><span class="pg-t"><b>Final page</b><small>always last</small></span></li></ol>' +
          (rest.length ? '<h4 class="ed-h">Add a page</h4><div class="chips wrapc">' + rest.map(function (s) { return '<button type="button" class="chip" data-pgadd="' + s + '">+ ' + esc(SCENE_NAMES[s] || s) + '</button>'; }).join('') + '</div>' : '');
      }
      return '<p class="muted small">Customise your Kawaii Walk game.</p>' +
        '<div class="field"><label>Walking animal</label><div class="kw-pick" role="radiogroup">' + K.ANIMALS.map(function (a) { return '<button type="button" class="kw-an' + (a === kw.animal ? ' on' : '') + '" role="radio" aria-checked="' + (a === kw.animal) + '" data-an="' + a + '"><span data-pt="' + a + '"></span><small>' + esc(W.kawaiiArt.ANIMAL_THEMES[a].name) + '</small></button>'; }).join('') + '</div></div>' +
        '<div class="field"><label>Plushie shelf animal</label><div class="kw-pick" role="radiogroup"><button type="button" class="kw-an' + (kw.plushie === 'same' ? ' on' : '') + '" data-pl="same"><span class="kw-same">=</span><small>Same</small></button>' + K.ANIMALS.map(function (a) { return '<button type="button" class="kw-an' + (a === kw.plushie ? ' on' : '') + '" data-pl="' + a + '"><span data-pt="' + a + '"></span><small>' + esc(W.kawaiiArt.ANIMAL_THEMES[a].name) + '</small></button>'; }).join('') + '</div></div>' +
        '<div class="field"><label>Flower bouquet (shown at the flower shop)</label><div class="kw-pick kw-bq">' + K.BOUQUETS.map(function (b) { return '<button type="button" class="kw-an' + (b === kw.bouquet ? ' on' : '') + '" role="radio" aria-checked="' + (b === kw.bouquet) + '" data-bq="' + b + '"><img src="assets/art/bq_' + b + '.webp" alt="" width="46" height="58"><small>' + b.charAt(0).toUpperCase() + b.slice(1) + ' roses</small></button>'; }).join('') + '</div></div>' +
        '<div class="field"><label>Scenery</label><div class="chips wrapc">' + Object.keys(K.SCENES).map(function (s) { var sc = K.SCENES[s]; return '<button type="button" class="chip' + (s === kw.scene ? ' on' : '') + '" data-sc="' + s + '"><i class="sw" style="background:linear-gradient(90deg,' + sc.sw[0] + ',' + sc.sw[1] + ')"></i>' + esc(sc.name) + '</button>'; }).join('') + '</div></div>' +
        '<div class="field"><label>Stops &amp; what the animal says (max 12 letters)</label>' + Object.keys(K.STOPS).map(function (id) {
          return '<div class="kw-stop"><label class="chk"><input type="checkbox" data-g="' + id + '"' + (kw.gifts[id] ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span><span>' + esc(K.STOPS[id]) + '</span></label><input class="input sm" data-lb="' + id + '" maxlength="12" value="' + esc(kw.labels[id]) + '" aria-label="' + esc(K.STOPS[id]) + ' text"' + (kw.gifts[id] ? '' : ' disabled') + '></div>';
        }).join('') + '<div class="kw-stop"><span class="kw-fin">Finale text (the big "' + esc(kwDef.love) + '")</span><input class="input sm" data-lb="love" maxlength="12" value="' + esc(kw.labels.love) + '" aria-label="Finale text"></div></div>';
    }
    function draw() {
      var tl = tabsNow(); if (!tl.some(function (t) { return t[0] === tab; })) tab = tl[0][0];
      api.body.innerHTML = '' +
        (mode === 'advanced' ? '<div class="ed-tabs" role="tablist">' : '<div class="ed-tabs" hidden>') + tl.map(function (t) { return '<button type="button" role="tab" class="ed-tab' + (t[0] === tab ? ' on' : '') + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div><div class="ed-area" id="ed-area">' + (tab === 'page' ? sceneSection(sceneType) : section(tab)) + '</div>' +
        '<div class="act-row"><button class="btn btn-gold btn-block" id="ed-ok" type="button">' + ic('check', 18) + ' Done</button></div>';
      area = W.$('#ed-area', api.body);
      W.$$('[data-t]', api.body).forEach(function (b) { b.onclick = function () { collect(); tab = b.dataset.t; draw(); }; });
      W.$$('[data-md]', api.body).forEach(function (b) { b.onclick = function () { collect(); mode = b.dataset.md; try { localStorage.setItem('wishora.edmode', mode); } catch (e) { } tab = tabsNow()[0][0]; draw(); }; });
      W.$$('[data-pt]', area).forEach(function (n) { n.appendChild(K.portrait(n.dataset.pt, 52)); });
      W.$$('[data-pre]', area).forEach(function (b) { b.onclick = function () { var i = +b.dataset.pre; cu.pal = i < 0 ? {} : Object.assign({}, PRESETS[i][1]); draw(); }; });
      W.$$('[data-pc]', area).forEach(function (i) { i.oninput = function () { cu.pal[i.dataset.pc] = i.value; var pl = W.$('#pl', area); if (pl) { pl.style.background = 'linear-gradient(160deg,' + (cu.pal.bg1 || pal0.bg1) + ',' + (cu.pal.bg2 || pal0.bg2) + ')'; pl.firstChild.style.background = cu.pal.paper || pal0.paper; pl.firstChild.style.color = cu.pal.ink || pal0.ink; pl.lastChild.style.background = cu.pal.btn || pal0.btn; pl.lastChild.style.color = cu.pal.paper || pal0.paper; } }; });
      var yt = W.$('[data-yt]', area);
      if (yt) yt.oninput = function () { var v = yt.value.trim(), id = v ? W.youtube.parse(v) : null; draft.data.youtube = id ? { id: id } : null; W.$('[data-yts]', area).textContent = !v ? 'Paste a YouTube link: the video plays inside the wish (needs internet).' : id ? 'Video found.' : 'This does not look like a YouTube video link.'; W.wishes.draft.set(draft); };
      var pa = W.$('[data-phadd]', area), pf = W.$('[data-phfile]', area);
      W.$$('[data-phdel]', area).forEach(function (b) { b.onclick = function () { collect(); var ph = (draft.data.photos || []).slice(); ph.splice(+b.dataset.phdel, 1); draft.data.photos = ph; W.wishes.draft.set(draft); draw(); }; });
      if (pf) pf.onchange = async function () {
        var files = [].slice.call(pf.files || []); pf.value = ''; if (!files.length) return; collect();
        var ph = (draft.data.photos || []).slice(), room = W.photos.config.max - ph.length;
        if (files.length > room) W.toast('Only ' + W.photos.config.max + ' photos fit. Extra photos were skipped.');
        for (var k = 0; k < Math.min(room, files.length); k++) {
          try { ph.push(await W.photos.process(files[k])); } catch (er) { W.toast(er.message, 'bad'); }
        }
        var prev = draft.data.photos; draft.data.photos = ph;
        if (!W.wishes.draft.set(draft).ok) { draft.data.photos = prev; W.toast('Not enough space on this device for these photos.', 'bad'); }
        draw();
      };
      W.$$('[data-ls]', area).forEach(function (b) { b.onclick = function () { collect(); cu.letterStyle = b.dataset.ls; draw(); }; });
      W.$$('[data-pgup]', area).forEach(function (b) { b.onclick = function () { var a = pagesNow(), i = +b.dataset.pgup; if (i > 0) { var x = a[i]; a[i] = a[i - 1]; a[i - 1] = x; setPages(a); draw(); } }; });
      W.$$('[data-pgdn]', area).forEach(function (b) { b.onclick = function () { var a = pagesNow(), i = +b.dataset.pgdn; if (i < a.length - 1) { var x = a[i]; a[i] = a[i + 1]; a[i + 1] = x; setPages(a); draw(); } }; });
      W.$$('[data-pgrm]', area).forEach(function (b) { b.onclick = function () { var a = pagesNow(); a.splice(+b.dataset.pgrm, 1); setPages(a); draw(); }; });
      W.$$('[data-pgadd]', area).forEach(function (b) { b.onclick = function () { var a = pagesNow(); a.push(b.dataset.pgadd); setPages(a); draw(); }; });
      W.$$('[data-ps]', area).forEach(function (b) { b.onclick = function () { collect(); cu.photo.style = b.dataset.ps; draw(); }; });
      W.$$('[data-pf]', area).forEach(function (b) { b.onclick = function () { collect(); cu.photo.frame = b.dataset.pf; draw(); }; });
      var pc = W.$('[data-pcap]', area); if (pc) pc.onchange = function () { cu.photo.captions = pc.checked; };
      W.$$('[data-an]', area).forEach(function (b) { b.onclick = function () { collect(); kw.animal = b.dataset.an; draw(); }; });
      W.$$('[data-pl]', area).forEach(function (b) { b.onclick = function () { collect(); kw.plushie = b.dataset.pl; draw(); }; });
      W.$$('[data-bq]', area).forEach(function (b) { b.onclick = function () { collect(); kw.bouquet = b.dataset.bq; draw(); }; });
      W.$$('[data-sc]', area).forEach(function (b) { b.onclick = function () { collect(); kw.scene = b.dataset.sc; draw(); }; });
      var ag = W.$('[data-addgame]', area); if (ag) ag.onchange = function () { collect(); cu.addGame = ag.checked; draw(); };
      W.$$('[data-g]', area).forEach(function (b) { b.onchange = function () { collect(); draw(); }; });
      W.$('#ed-ok', api.body).onclick = function () {
        collect();
        var out = W.engine.normCustom(cu); draft.data.custom = out;
        var sv = K.normalise(kw, kwDef); Object.keys(sv.labels).forEach(function (k) { if (sv.labels[k] === (kwDef[k] || K.DEFAULT_LABELS[k])) sv.labels[k] = ''; });
        draft.data.kawaii = sv; W.wishes.draft.set(draft); api.close(); onDone(); W.toast('Customisation saved');
      };
    }
    api = W.sheet.open({ title: mode === 'advanced' ? 'Advanced: colours and pages' : 'Edit this page', body: '' }); draw();
  }

  /** Ask the New Year theme settings ONCE, when the user starts to create with the New Year theme.
      The theme needs a few things the normal form does not ask: the PIN that opens the story, the show
      year + big show title, and the photo page look (style, frame, captions). */
  function askNewYear(draft, onDone) {
    if (!draft || draft.themeId !== 'fireworks') { if (onDone) onDone(); return; }
    var cu = W.engine.normCustom(draft.data.custom);
    var ny = cu.ny || {}, defYear = String(new Date().getFullYear() + 1);
    var ps = [['auto', 'Theme default'], ['polaroid', 'Polaroids'], ['carousel', 'Slider'], ['book', 'Photo book'], ['orbit', '3D ring']];
    var fr = [['none', 'No frame'], ['gold', 'Gold'], ['white', 'White'], ['rose', 'Rose']];
    var st = { ny: { pin: ny.pin || '2027', year: ny.year || defYear, title: ny.title || '' }, photo: { style: cu.photo.style || 'auto', frame: cu.photo.frame || 'none', captions: cu.photo.captions !== false, label: cu.photo.label || 'Memory' } };
    var closed = false, api;
    function finish(save) {
      if (closed) return; closed = true;
      if (save) {
        cu.ny = st.ny; cu.photo = st.photo;
        var out = W.engine.normCustom(cu); draft.data.custom = out;
      }
      draft.nyAsked = true;
      W.wishes.draft.set(draft);
      if (api) api.close();
      if (onDone) onDone();
    }
    var h = '<p class="muted small" style="margin-bottom:10px">You picked the <b>New Year</b> theme. Tell us the few things this theme needs - you can change them later in <b>Edit &rarr; New Year</b>.</p>' +
      '<label class="ed-f"><span>4-digit PIN to open the story</span><input class="input sm" id="ny-pin" inputmode="numeric" maxlength="4" value="' + esc(st.ny.pin) + '" placeholder="2027"></label>' +
      '<label class="ed-f"><span>Big show title (stamped over the clock)</span><input class="input sm" id="ny-title" maxlength="30" value="' + esc(st.ny.title) + '" placeholder="Happy New Year"></label>' +
      '<label class="ed-f"><span>Show year</span><input class="input sm" id="ny-year" inputmode="numeric" maxlength="4" value="' + esc(st.ny.year) + '" placeholder="' + esc(defYear) + '"></label>' +
      '<h4 class="ed-h">Photo display style</h4><div class="chips wrapc" id="ny-ps">' + ps.map(function (x) { return '<button type="button" class="chip' + (st.photo.style === x[0] ? ' on' : '') + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<h4 class="ed-h">Photo frame</h4><div class="chips wrapc" id="ny-pf">' + fr.map(function (x) { return '<button type="button" class="chip' + (st.photo.frame === x[0] ? ' on' : '') + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<h4 class="ed-h">Captions</h4><label class="chk"><input type="checkbox" id="ny-pcap"' + (st.photo.captions ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span><span>Show captions</span></label>' +
      '<label class="ed-f"><span>Caption word (e.g. Memory, Moment, Us)</span><input class="input sm" id="ny-cap" maxlength="20" value="' + esc(st.photo.label) + '"></label>' +
      '<div class="act-row" style="margin-top:12px"><button class="btn btn-ghost" id="ny-skip" type="button">Skip</button><button class="btn btn-gold" id="ny-save" type="button">' + ic('check', 18) + ' Save</button></div>';
    api = W.sheet.open({ title: 'New Year theme settings', body: h, onClose: function () { finish(false); } });
    api.body.querySelector('#ny-pin').oninput = function () { this.value = this.value.replace(/\D/g, '').slice(0, 4); st.ny.pin = this.value; };
    api.body.querySelector('#ny-year').oninput = function () { this.value = this.value.replace(/\D/g, '').slice(0, 4); st.ny.year = this.value; };
    api.body.querySelector('#ny-title').oninput = function () { st.ny.title = this.value.replace(/[<>]/g, '').trim(); };
    function pickGroup(sel, key) { W.$$(sel + ' .chip', api.body).forEach(function (b) { b.onclick = function () { W.$$(sel + ' .chip', api.body).forEach(function (x) { x.classList.toggle('on', x === b); }); st.photo[key] = b.dataset.v; }; }); }
    pickGroup('#ny-ps', 'style'); pickGroup('#ny-pf', 'frame');
    api.body.querySelector('#ny-pcap').onchange = function () { st.photo.captions = this.checked; };
    api.body.querySelector('#ny-cap').oninput = function () { st.photo.label = this.value.trim() || 'Memory'; };
    api.body.querySelector('#ny-save').onclick = function () { finish(true); };
    api.body.querySelector('#ny-skip').onclick = function () { finish(false); };
  }
  /* Should the New Year settings be asked for this draft? (once per new wish) */
  function nyNeedsAsk(draft) { return !!(draft && draft.themeId === 'fireworks' && !draft.nyAsked && !draft.editId); }

  W.editor = { open: openEdit, askNY: askNewYear, nyNeedsAsk: nyNeedsAsk, SCENE_NAMES: SCENE_NAMES };

  /* ================= /themes (after details; can create) ================= */
  W.router.add('/themes', function (root) {
    var C = W.catalog, d = W.wishes.draft.get();
    if (!d || !C.occasion(d.occasionId) || !d.data || !d.data.recipient) {
      root.innerHTML = W.ui.stateCard('Fill in the details first', 'Tell us who the wish is for, then you can pick a theme and preview it.', '<button class="btn btn-gold" id="gc">Go to details</button>');
      W.$('#gc', root).onclick = function () { W.router.go('/create'); }; return;
    }
    var o = C.occasion(d.occasionId), order = C.themeOrder, cleanup = [];
    if (order.indexOf(d.themeId) < 0) d.themeId = order[0];
    root.innerHTML = '<div class="gal">' + W.ui.header('sub') + '<div class="wiz" style="padding-bottom:0">' + W.ui.wizard(2) + '</div><div class="title-pill"><span class="tp-ic">' + ic('gift', 26) + '</span><div><h1>' + esc(C.occLabel(d.occasionId, d.data)) + ' for ' + esc(d.data.recipient) + '</h1></div></div><p class="subline">We picked the best themes for this wish. Tap <b>More themes</b> to see all.</p><div id="g-body"></div></div>';
    W.ui.bindHeader(root, { backTo: '/preview' });
    var body = W.$('#g-body', root);
    var rec = C.recommended(d.occasionId), showAll = rec.indexOf(d.themeId) < 0;
    function choose(k) { d.themeId = k; if (C.theme(k)) d.data.music = C.theme(k).music || d.data.music; W.wishes.draft.set(d); draw(); }
    function draw() {
      cleanup.forEach(function (f) { if (f) f(); }); cleanup = [];
      var tid = d.themeId, th = C.theme(tid), i = order.indexOf(tid), edited = d.data.custom && (Object.keys(d.data.custom.pal || {}).length || Object.keys(d.data.custom.text || {}).length || (d.data.custom.skip || []).length || d.data.custom.pages || (d.data.custom.photo && (d.data.custom.photo.style !== 'auto' || d.data.custom.photo.frame !== 'none')));
      body.innerHTML = '<div class="hero-stage"><button class="arrow l" data-a="-1" aria-label="Previous theme">' + ic('back', 22) + '</button>' + stageArt(d, tid) +
        '<button class="big-play" data-prev aria-label="Preview your wish with the ' + esc(th.name) + ' theme">' + ic('play', 34) + '</button><span class="time-chip">' + ic('calendar', 14) + ' ' + (tid === 'cinematic' ? 3 : 2) + ' min</span>' +
        '<button class="arrow r" data-a="1" aria-label="Next theme">' + ic('arrow', 22) + '</button></div>' +
        '<div class="sec-title"><span>' + (showAll ? 'All Themes' : 'Recommended for you') + '</span></div>' + tileGrid(showAll ? order : rec, tid, C) + (showAll ? '' : '<button class="btn btn-ghost btn-block" id="more-th" type="button">More themes (' + (order.length - rec.length) + ')</button>') + infoCard(th, tid) +
        
        '<div class="act-row"><button class="btn btn-gold btn-block" id="use">' + ic('sparkle', 20) + ' Use This Template ' + ic('arrow', 18) + '</button></div>' +
        '<p class="center tiny" style="margin-top:8px">Names, message, photos and PIN are changed on the Create page.</p>';
      W.$$('[data-a]', body).forEach(function (b) { b.onclick = function () { choose(order[(i + +b.dataset.a + order.length) % order.length]); }; });
      W.$$('[data-th]', body).forEach(function (b) { b.onclick = function () { choose(b.dataset.th); }; });
      W.$('[data-prev]', body).onclick = function () { W.router.go('/preview'); };
      W.$('#use', body).onclick = function () {
        /* New Year theme: ask the theme settings once before the preview */
        if (nyNeedsAsk(d)) askNewYear(d, function () { W.router.go('/preview'); });
        else W.router.go('/preview');
      };
      var mt = W.$('#more-th', body); if (mt) mt.onclick = function () { showAll = true; draw(); };
      var kp = W.$('[data-kwp]', body); if (kp) kp.appendChild(W.kawaii.portrait(W.kawaii.normalise(d.data.kawaii).animal, 96));
      if (W.hero3d) { try { cleanup.push(W.hero3d.cards(body)); } catch (e) { console.warn(e); } }
      if (W.tilt) W.$$('.tilt', body).forEach(function (n) { cleanup.push(W.tilt(n)); });
    }
    draw();
    return function () { cleanup.forEach(function (f) { if (f) f(); }); };
  }, { auth: true, nav: 'create' });

  /* ================= /theme/:id  PREVIEW ONLY (from Home > Themes) ================= */
  W.router.add('/theme/:id', function (root, p, q) {
    var C = W.catalog, tid = C.theme(p.id) ? p.id : null;
    if (!tid) { W.router.go('/home', { replace: true }); return; }
    var occId = q && q.get('occ') && C.occasion(q.get('occ')) ? q.get('occ') : 'birthday', cleanup = [], order = C.themeOrder;
    root.innerHTML = '<div class="gal">' + W.ui.header('sub') + '<div class="title-pill"><span class="tp-ic">' + ic('eye', 26) + '</span><div><h1>Theme preview</h1></div></div><p class="subline">Preview only - to create a wish, choose a template on Home.</p><div id="g-body"></div></div>';
    W.ui.bindHeader(root, { backTo: '/home' });
    var body = W.$('#g-body', root);
    function draw() {
      cleanup.forEach(function (f) { if (f) f(); }); cleanup = [];
      var th = C.theme(tid), i = order.indexOf(tid), demo = { occasionId: occId, themeId: tid, data: C.demoData(occId) };
      body.innerHTML = '<div class="chips wrapc pv-occ" role="radiogroup" aria-label="Occasion for preview">' + C.occasionOrder.map(function (k) { return '<button type="button" class="chip' + (k === occId ? ' on' : '') + '" data-oc="' + k + '">' + esc(C.occasion(k).short) + '</button>'; }).join('') + '</div>' +
        '<div class="hero-stage"><button class="arrow l" data-a="-1" aria-label="Previous theme">' + ic('back', 22) + '</button>' + stageArt(demo, tid) +
        '<button class="big-play" data-prev aria-label="Play a sample of the ' + esc(th.name) + ' theme">' + ic('play', 34) + '</button><span class="time-chip">' + ic('calendar', 14) + ' ' + (tid === 'cinematic' ? 3 : 2) + ' min</span>' +
        '<button class="arrow r" data-a="1" aria-label="Next theme">' + ic('arrow', 22) + '</button></div>' +
        '<div class="sec-title"><span>All Themes</span></div>' + tileGrid(order, tid, C) + infoCard(th, tid) +
        '<div class="act-row"><button class="btn btn-gold" id="pv">' + ic('play', 20) + ' Play Sample</button><button class="btn btn-ghost" id="use">' + ic('gift', 20) + ' Use this theme</button></div>' +
        '<p class="center tiny" style="margin-top:8px">Sample data is shown. Wishes are made from <b>Home &rarr; Templates</b>.</p>';
      W.$$('[data-a]', body).forEach(function (b) { b.onclick = function () { tid = order[(i + +b.dataset.a + order.length) % order.length]; draw(); }; });
      W.$$('[data-th]', body).forEach(function (b) { b.onclick = function () { tid = b.dataset.th; draw(); }; });
      W.$$('[data-oc]', body).forEach(function (b) { b.onclick = function () { occId = b.dataset.oc; draw(); }; });
      var play = function () { W.router.go('/demo/' + occId + '-' + tid); };
      W.$('[data-prev]', body).onclick = play; W.$('#pv', body).onclick = play;
      W.$('#use', body).onclick = function () {
        /* Use this theme: carry the chosen theme into the Create flow */
        var d = W.wishes.draft.get();
        if (d && !d.editId) { d.themeId = tid; if (C.theme(tid)) d.data.music = C.theme(tid).music || d.data.music; W.wishes.draft.set(d); }
        else W.store.set('pendingTheme', tid);
        W.router.go('/create');
      };
      var kp = W.$('[data-kwp]', body); if (kp) kp.appendChild(W.kawaii.portrait('puppy', 96));
      if (W.hero3d) { try { cleanup.push(W.hero3d.cards(body)); } catch (e) { console.warn(e); } }
      if (W.tilt) W.$$('.tilt', body).forEach(function (n) { cleanup.push(W.tilt(n)); });
    }
    draw();
    return function () { cleanup.forEach(function (f) { if (f) f(); }); };
  }, { auth: true, nav: 'home' });

  /* ---- legacy routes -> new flow ---- */
  W.router.add('/occasion/:id', function (root, p) { W.router.go('/create?occ=' + encodeURIComponent(p.id), { replace: true }); }, { auth: true, nav: 'home', remember: false });
  W.router.add('/template/:id', function (root, p) {
    var t = W.catalog.templates[p.id];
    W.router.go(t ? '/create?occ=' + t.occasion + '&theme=' + t.theme : '/home', { replace: true });
  }, { auth: true, nav: 'home', remember: false });
})();
