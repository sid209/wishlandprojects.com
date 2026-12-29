/* ===== tour.js - first-time 4-screen welcome tour (shown once; re-openable from Settings) ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var SLIDES = [['🎁', 'tour.1t', 'tour.1p'], ['🪄', 'tour.2t', 'tour.2p'], ['⚡', 'tour.3t', 'tour.3p']];
  var open = false;
  function show() {
    if (open) return; open = true;
    var app = document.getElementById('app'), i = 0, box = document.createElement('div');
    box.className = 'tour'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', W.t('tour.1t'));
    function done() { W.settings.set({ tourSeen: true }); box.remove(); open = false; }
    function draw() {
      var s = SLIDES[i], last = i === SLIDES.length - 1;
      box.innerHTML = '<div class="tour-card"><div class="tour-art" aria-hidden="true">' + s[0] + '</div><h2>' + W.esc(W.t(s[1])) + '</h2><p>' + W.esc(W.t(s[2])) + '</p>' +
        '<div class="tour-dots" aria-hidden="true">' + SLIDES.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="tour-row">' + (i ? '<button class="btn btn-ghost" id="tb">' + W.esc(W.t('wiz.back')) + '</button>' : '') + '<button class="btn btn-gold" id="tn">' + W.esc(W.t(last ? 'tour.start' : 'tour.next')) + '</button></div>' +
        (last ? '' : '<button class="tour-skip" id="ts">' + W.esc(W.t('tour.skip')) + '</button>') + '</div>';
      box.querySelector('#tn').onclick = function () { if (last) done(); else { i++; draw(); } };
      var b = box.querySelector('#tb'); if (b) b.onclick = function () { i--; draw(); };
      var sk = box.querySelector('#ts'); if (sk) sk.onclick = done;
      box.querySelector('#tn').focus();
    }
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') done(); });
    app.appendChild(box); draw();
  }
  W.tour = { show: show, maybe: function () { if (!W.settings.get().tourSeen && location.hash.indexOf('#/home') === 0) show(); } };
})();
