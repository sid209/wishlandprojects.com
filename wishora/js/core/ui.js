/* ===== ui.js - shared chrome: headers, bottom nav, ambient hearts ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };

  var NAV = [
    { k: 'home', label: 'Home', icon: 'home', to: '/theme/romantic' },
    { k: 'wishes', label: 'My Wishes', icon: 'heart', to: '/wishes' },
    { k: 'create', label: 'Create Wish', icon: 'plus', to: '/create', center: true },
    { k: 'settings', label: 'Settings', icon: 'sliders', to: '/settings' },
    { k: 'more', label: 'More', icon: 'dots', to: '/more' }
  ];

  W.ui = {
    /** Header. kind 'main' (menu + avatar) or 'sub' (back + heart + home) or 'create' (back + avatar) */
    header: function (kind, opts) {
      opts = opts || {};
      var s = W.auth && W.auth.session();
      var avatar = '<button class="icon-btn avatar" data-act="avatar" aria-label="Account">' + ic('user', 24) + '<span class="dot-online"></span></button>';
      var left = kind === 'main' ? '<button class="icon-btn" data-act="menu" aria-label="Menu">' + ic('menu', 22) + '</button>'
        : '<button class="icon-btn" data-act="back" aria-label="Back">' + ic('back', 22) + '</button>';
      var right = kind === 'sub'
        ? '<button class="icon-btn" data-act="home" aria-label="Home">' + ic('home', 22) + '</button>'
        : avatar;
      void s;
      return '<header class="topbar topbar-' + kind + '">' + left + '<div class="topbar-logo">' + W.art.logo(kind === 'sub' ? 'md' : 'md') + '</div><div class="topbar-right">' + right + '</div></header>';
    },
    /** wire data-act buttons inside root */
    bindHeader: function (root, handlers) {
      handlers = handlers || {};
      W.$$('[data-act]', root).forEach(function (b) {
        b.addEventListener('click', function () {
          var a = b.getAttribute('data-act');
          if (handlers[a]) return handlers[a](b);
          if (a === 'back') W.ads.beforeBack(function () { W.router.back(handlers.backTo); });
          else if (a === 'home') W.router.go('/theme/romantic');
          else if (a === 'menu') W.router.go('/more');
          else if (a === 'avatar') W.router.go('/settings');
        });
      });
    },
    renderNav: function (active) {
      var nav = document.getElementById('nav');
      nav.innerHTML = '<div class="nav-inner">' + NAV.map(function (i) {
        return '<button class="nav-item' + (i.k === active ? ' on' : '') + (i.center ? ' center' : '') + '" data-to="' + i.to + '" aria-label="' + i.label + '"' + (i.k === active ? ' aria-current="page"' : '') + '>' +
          '<span class="nav-ic">' + ic(i.icon, i.center ? 30 : 24) + '</span><span class="nav-lb">' + i.label + '</span></button>';
      }).join('') + '</div>';
      W.$$('.nav-item', nav).forEach(function (b) { b.onclick = function () { W.router.go(b.getAttribute('data-to')); }; });
    },
    stateCard: function (title, text, actions) {
      return '<div class="state-card"><div class="state-art">' + W.art.heart() + '</div><h2 class="script gold-text" style="font-size:34px">' + W.esc(title) + '</h2><p class="muted">' + W.esc(text) + '</p><div class="state-actions">' + (actions || '') + '</div></div>';
    },
    /** Soft floating hearts behind every screen (decorative, reduced-motion aware). */
    startAmbient: function () {
      var box = document.getElementById('bgfx');
      if (!box || W.reducedMotion()) return;
      setInterval(function () {
        if (document.hidden || W.reducedMotion() || box.children.length > 9) return;
        var h = document.createElement('span'); h.className = 'bg-heart';
        var s = 10 + Math.random() * 16;
        h.style.cssText = 'left:' + (Math.random() * 100) + '%;width:' + s + 'px;height:' + s + 'px;--dx:' + ((Math.random() - .5) * 90) + 'px;--rot:' + ((Math.random() - .5) * 50) + 'deg;animation-duration:' + (9 + Math.random() * 8) + 's';
        h.innerHTML = W.art.icon('heartf', s);
        box.appendChild(h); h.addEventListener('animationend', function () { h.remove(); });
      }, 1600);
    }
  };
})();
