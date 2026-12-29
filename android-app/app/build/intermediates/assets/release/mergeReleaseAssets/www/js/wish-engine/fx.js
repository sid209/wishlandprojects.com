/* ===== fx.js - Animation Engine: hearts, confetti, sparkles (DOM based, reduced-motion aware) ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var COLORS = ['#ff4d7d', '#ffd36e', '#ff9ec0', '#ffffff', '#c9b8ff', '#7be0b0'];
  function r(a, b) { return a + Math.random() * (b - a); }

  W.fx = {
    /** One-shot confetti burst inside container (position:relative). */
    confetti: function (box, n) {
      if (!box || W.reducedMotion()) return;
      n = n || 40;
      for (var i = 0; i < n; i++) {
        var s = document.createElement('i'); s.className = 'fx-conf';
        var c = COLORS[i % COLORS.length], w = r(6, 11);
        s.style.cssText = 'left:' + r(5, 95) + '%;top:-12px;width:' + w + 'px;height:' + w * r(.5, 1.6) + 'px;background:' + c + ';--dx:' + r(-60, 60) + 'px;--rot:' + r(200, 900) + 'deg;animation-duration:' + r(1.8, 3.4) + 's;animation-delay:' + r(0, .5) + 's';
        box.appendChild(s); s.addEventListener('animationend', function () { this.remove(); });
      }
    },
    /** One-shot hearts burst from a point (x,y in px relative to box) */
    burst: function (box, x, y, n) {
      if (!box || W.reducedMotion()) return;
      for (var i = 0; i < (n || 10); i++) {
        var h = document.createElement('span'); h.className = 'fx-burst';
        var ang = r(0, Math.PI * 2), d = r(50, 140), s = r(12, 24);
        h.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;--dx:' + Math.cos(ang) * d + 'px;--dy:' + (Math.sin(ang) * d - 40) + 'px;color:' + COLORS[i % 3];
        h.innerHTML = W.art.icon('heartf', s); box.appendChild(h); h.addEventListener('animationend', function () { this.remove(); });
      }
    },
    /** Continuous floating hearts; returns a stop() function. */
    hearts: function (box, opts) {
      if (!box || W.reducedMotion()) return function () {};
      opts = opts || {};
      var t = setInterval(function () {
        if (document.hidden || box.querySelectorAll('.fx-float').length > 16) return;
        var h = document.createElement('span'); h.className = 'fx-float'; var s = r(10, 26);
        h.style.cssText = 'left:' + r(2, 96) + '%;width:' + s + 'px;height:' + s + 'px;--dx:' + r(-40, 40) + 'px;animation-duration:' + r(5, 9) + 's;color:' + (opts.color || COLORS[Math.floor(r(0, 3))]);
        h.innerHTML = W.art.icon(opts.icon || 'heartf', s); box.appendChild(h); h.addEventListener('animationend', function () { this.remove(); });
      }, opts.every || 520);
      return function () { clearInterval(t); };
    }
  };
})();
