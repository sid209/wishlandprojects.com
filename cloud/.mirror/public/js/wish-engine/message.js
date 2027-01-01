/* ===== message.js - Message Engine: safe text rendering that keeps paragraph/line breaks ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.message = {
    MAX: 500,
    /** strip control chars, normalise newlines, cap length */
    clean: function (t, max) {
      return String(t == null ? '' : t).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/\n{4,}/g, '\n\n\n').slice(0, max || W.message.MAX);
    },
    /** SAFE html: escapes everything, then turns blank lines into <p> and single newlines into <br> */
    render: function (t) {
      var s = W.message.clean(t, 4000).trim();
      if (!s) return '';
      return s.split(/\n\s*\n/).map(function (p) { return '<p>' + W.esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
    },
    /** substitute {name} tokens in catalog strings (value is escaped by the caller via esc when inserted as HTML) */
    fill: function (tpl, data) { return String(tpl).replace(/\{name\}/g, data.recipient || 'You'); },
    bindCounter: function (ta, out, max) {
      function u() { if (ta.value.length > max) ta.value = ta.value.slice(0, max); out.textContent = ta.value.length + '/' + max; out.classList.toggle('full', ta.value.length >= max); }
      ta.addEventListener('input', u); u();
    }
  };
})();
