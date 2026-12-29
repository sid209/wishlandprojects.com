/* ===== settings.js - Settings/Profile (/settings), More (/more), Terms & Privacy (/legal) ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var esc = W.esc;
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; });

  W.router.add('/settings', function (root) {
    var s = W.auth.session(), st = W.settings.get();
    var isGuest = !s || s.guest;
    var acct = !isGuest && s.email ? W.auth.account(s.email) : null;
    var isGoogle = !!(acct && acct.provider === 'google');

    function accountCard() {
      if (isGuest) {
        return '<section class="st-card"><h3>' + ic('user', 20) + ' Account</h3>' +
          '<p class="small muted">You are using Wishora as a guest. Guests can create and share wishes, but they are saved on this device only and cannot be recovered if data is cleared.</p>' +
          '<div class="st-btns"><button class="btn btn-gold btn-sm" id="acct-up">' + ic('userplus', 18) + ' Create account</button><button class="btn btn-ghost btn-sm" id="acct-in">' + ic('login', 18) + ' Sign in</button></div>' +
          '</section>';
      }
      return '<section class="st-card"><h3>' + ic('user', 20) + ' Account</h3><div class="st-row"><span>Name</span><b>' + esc(s.name) + '</b></div><div class="st-row"><span>Email</span><b>' + esc(s.email) + '</b></div>' +
        (isGoogle ? '<div class="st-row"><span>Sign-in</span><b>Google (this phone\'s account)</b></div>' : '') +
        (isGoogle ? '<p class="tiny">Google accounts have no Wishora password - they use the Google account on this phone.</p>'
          : '<div class="st-btns"><button class="btn btn-ghost btn-sm" id="pw-change">' + ic('lock', 18) + ' Change password</button></div>' +
            '<p class="tiny">Accounts are stored on this device. Passwords are salted + hashed with PBKDF2 and never stored in plain text. Sign-ins are locked for 30 seconds after 5 wrong tries.</p>') +
        '</section>';
    }

    root.innerHTML = '<div class="st">' + W.ui.header('main') + '<h1 class="script gold-text center" style="font-size:40px;margin:2px 0">Settings</h1>' +
      accountCard() +
      '<section class="st-card"><h3>' + ic('sparkle', 20) + ' ' + esc(W.t('set.look')) + '</h3><div class="seg-row" id="look-seg"><button class="seg' + (st.look !== 'romantic' ? ' on' : '') + '" data-look="pastel" type="button">🌸 ' + esc(W.t('set.pastel')) + '<small>' + esc(W.t('set.pastelsub')) + '</small></button><button class="seg' + (st.look === 'romantic' ? ' on' : '') + '" data-look="romantic" type="button">❤️ ' + esc(W.t('set.romantic')) + '<small>' + esc(W.t('set.romsub')) + '</small></button></div></section>' +
      '<section class="st-card"><h3>' + ic('sliders', 20) + ' ' + esc(W.t('set.mode')) + '</h3>' +
      '<label class="chk st-row"><span>' + esc(W.t('set.big')) + '</span><input type="checkbox" id="big"' + (st.big ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span></label>' +
      '<label class="chk st-row"><span>' + esc(W.t('set.perf')) + '</span><input type="checkbox" id="perf"' + (st.perf ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span></label><p class="tiny" style="text-align:left;margin:0">' + esc(W.t('set.perfsub')) + '</p>' +
      '<button class="btn btn-ghost btn-sm" id="tour-again" type="button">' + ic('bulb', 16) + ' ' + esc(W.t('set.tour')) + '</button></section>' +
      '<section class="st-card"><h3>' + ic('music', 20) + ' Audio &amp; Motion</h3>' +
      '<label class="st-row"><span>Default volume</span><input type="range" id="vol" min="0" max="100" value="' + Math.round(st.volume * 100) + '" aria-label="Volume"></label>' +
      '<label class="chk st-row"><span>Reduce motion (fewer animations)</span><input type="checkbox" id="rm"' + (st.reducedMotion ? ' checked' : '') + '><span class="box">' + ic('check', 16) + '</span></label>' +
      '<p class="tiny">Music never starts by itself - it only plays when you tap a music button.</p></section>' +
      '<section class="st-card"><h3>' + ic('shield', 20) + ' Privacy & data</h3><p class="small muted">Wishes are saved on this device and, when shared, uploaded to Wishora\'s cloud so the link opens anywhere. After the receiver opens a wish once, its photos/voice/music stay on their phone and are removed from the cloud. PINs and passwords are saved as salted hashes, never as plain text. To see where Wishora is used, an anonymous install ID and approximate area (city/country and a device type/model such as Android or Pixel 7 from your internet connection; never GPS or your IP address) are recorded when online. Opening a shared wish link counts as one additional event, and if the app crashes we may receive a crash report (error message, page URL, version).</p>' +
      '<div class="st-btns"><button class="btn btn-ghost btn-sm" id="clr">' + ic('trash', 16) + ' Delete all local data</button>' +
      (isGuest ? '' : '<button class="btn btn-ghost btn-sm danger" id="acct-del">' + ic('trash', 16) + ' Delete account</button>') + '</div></section>' +
      '<button class="btn btn-gold btn-block" id="out">' + ic('logout', 20) + ' Sign out</button><p class="tiny center" style="margin-top:10px">Wishora v' + W.VERSION + '</p></div>';
    W.ui.bindHeader(root);
    W.$('#vol', root).oninput = function () { var v = this.value / 100; W.settings.set({ volume: v }); W.audio.setVolume(v); };
    W.$('#rm', root).onchange = function () { W.settings.set({ reducedMotion: this.checked }); document.getElementById('app').classList.toggle('rm', this.checked); };
    W.$$('#look-seg .seg', root).forEach(function (b) { b.onclick = function () { W.applyPrefs({ look: b.dataset.look }); W.$$('#look-seg .seg', root).forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    W.$('#big', root).onchange = function () { W.applyPrefs({ big: this.checked }); };
    W.$('#perf', root).onchange = function () { W.applyPrefs({ perf: this.checked }); };
    W.$('#tour-again', root).onclick = function () { W.tour.show(); };
    W.$('#out', root).onclick = function () { W.auth.signOut(); W.auth.guest(); W.toast('Signed out - you are in guest mode now'); W.router.go('/home', { replace: true }); };
    var clrB = W.$('#clr', root); if (clrB) clrB.onclick = async function () { if (await W.confirm('Delete every wish, draft and account stored on this device? This cannot be undone.', 'Delete all', true)) { W.store.clearAll(); W.toast('All local data deleted'); W.router.go('/auth', { replace: true }); } };

    if (!isGuest) {
      var pwc = W.$('#pw-change', root);
      if (pwc) pwc.onclick = function () { openChangePassword(); };
      W.$('#acct-del', root).onclick = async function () {
        if (isGoogle) {
          if (!(await W.confirm('Delete your Google account profile from Wishora on this device?', 'Delete account', true))) return;
          try { W.auth.deleteProfile(s.email); W.auth.guest(); W.toast('Account deleted'); W.router.go('/home', { replace: true }); }
          catch (err) { W.toast(err.message || 'Could not delete the account.', 'bad'); }
          return;
        }
        openDeleteAccount();
      };
    } else {
      var up = W.$('#acct-up', root); if (up) up.onclick = function () { W.router.go('/auth?mode=up'); };
      var inn = W.$('#acct-in', root); if (inn) inn.onclick = function () { W.router.go('/auth?mode=in'); };
    }

    /* -------- bottom sheets: password / delete -------- */
    function pwInput(id, label, ph, ac) {
      return '<div class="field"><label class="lbl" for="' + id + '">' + label + '</label><div class="pill-in"><span class="pi">' + ic('lock', 22) + '</span>' +
        '<input class="pin" id="' + id + '" type="password" placeholder="' + ph + '" autocomplete="' + ac + '"><button type="button" class="eye" data-eye="' + id + '" aria-label="Show password">' + ic('eye', 22) + '</button></div>' +
        '<div class="err" id="' + id + '-e"></div></div>';
    }
    function bindEyes(api) {
      W.$$('[data-eye]', api.body).forEach(function (b) {
        b.onclick = function () { var i = W.$('#' + b.dataset.eye, api.body), show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = ic(show ? 'eyeoff' : 'eye', 22); };
      });
    }
    async function run(api, fn, okMsg) {
      var busy = false;
      var btn = api.body.querySelector('[type=submit]');
      api.body.querySelector('form').onsubmit = async function (e) {
        e.preventDefault();
        if (busy) return;
        busy = true; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span><span>Please wait...</span>';
        try { await W.sleep(400); await fn(); api.close(); W.toast(okMsg, 'ok'); W.router.render(); }
        catch (err) { busy = false; btn.disabled = false; btn.innerHTML = '<span>' + btn.dataset.label + '</span>' + ic('arrow', 20); W.toast(err.message || 'Something went wrong.', 'bad'); }
      };
    }
    function openChangePassword() {
      var api = W.sheet.open({
        title: 'Change password', body: '<form novalidate class="af">' +
          pwInput('cp-old', 'Current password', 'Current password', 'current-password') +
          pwInput('cp-new', 'New password', 'New password', 'new-password') +
          '<p class="tiny hint">8+ characters with at least one letter and one number.</p>' +
          '<button class="btn btn-gold btn-block" type="submit" data-label="Update password"><span>Update password</span>' + ic('arrow', 20) + '</button></form>'
      });
      bindEyes(api);
      run(api, async function () {
        await W.auth.changePassword(s.email, W.$('#cp-old', api.body).value, W.$('#cp-new', api.body).value);
      }, 'Password changed');
    }
    function openDeleteAccount() {
      var api = W.sheet.open({
        title: 'Delete account', body: '<p class="small muted">This deletes your Wishora account from this device. You will be signed out. Your saved wishes stay on the device (delete those separately from My Wishes or "Delete all local data").</p><form novalidate class="af">' +
          pwInput('del-pw', 'Your password', 'Password', 'current-password') +
          '<button class="btn btn-gold btn-block" type="submit" data-label="Delete account" style="background:linear-gradient(180deg,#ff9aa8,#e0405a);color:#fff"><span>Delete account</span></button></form>'
      });
      bindEyes(api);
      run(api, async function () {
        await W.auth.deleteAccount(s.email, W.$('#del-pw', api.body).value);
      }, 'Account deleted');
    }
  }, { auth: true, nav: 'settings' });

  var AI_URL = 'https://promptlibrary99.blogspot.com';
  var POLICY = [
    ['shield', 'Privacy Policy', 'https://promptlibrary99.blogspot.com/2026/12/privacy-policy.html'],
    ['book', 'Terms & Conditions', 'https://promptlibrary99.blogspot.com/2026/12/terms-and-conditions.html'],
    ['mail', 'Contact', 'https://promptlibrary99.blogspot.com/2026/12/contact-us.html'],
    ['info', 'About', 'https://promptlibrary99.blogspot.com/2026/12/about-us.html']
  ];
  W.POLICY_LINKS = POLICY;
  function linkRow(icon, label, url) { return '<a class="menu-item" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + ic(icon, 22) + '<span>' + esc(label) + '</span>' + ic('arrow', 18) + '</a>'; }

  W.router.add('/more', function (root) {
    root.innerHTML = '<div class="st">' + W.ui.header('main') + '<h1 class="script gold-text center" style="font-size:40px;margin:2px 0">More</h1><div class="menu">' +
      '<button class="menu-item" data-m="guide">' + ic('pen', 22) + '<span>Edit guide</span>' + ic('arrow', 18) + '</button>' +
      '<button class="menu-item" data-m="how">' + ic('bulb', 22) + '<span>How Wishora works</span>' + ic('arrow', 18) + '</button>' +
      '<button class="menu-item" data-m="install">' + ic('download', 22) + '<span>Install Wishora app</span>' + ic('arrow', 18) + '</button>' +
      '<button class="menu-item" data-m="legal">' + ic('shield', 22) + '<span>Policy pages</span>' + ic('arrow', 18) + '</button>' +
      linkRow('sparkle', 'AI Image Prompt', AI_URL) + '</div>' +
      '<p class="script center gold-text" style="font-size:30px;margin-top:20px">Create ♥ Share ♥ Surprise</p></div>';
    W.ui.bindHeader(root);
    var T = { how: ['How it works', '<ol class="how"><li>Pick an occasion and a theme.</li><li>Add names, a message, photos, a voice note and music.</li><li>Preview exactly what they will see.</li><li>Save and share the private link. Add a PIN if you like.</li></ol>'] };
    W.$$('[data-m]', root).forEach(function (b) {
      b.onclick = function () {
        var m = b.dataset.m;
        if (m === 'legal') return W.router.go('/legal');
        if (m === 'guide') return W.router.go('/guide');
        if (m === 'install') { if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; } else W.toast('Use your browser menu: "Add to Home screen" / "Install app".'); return; }
        W.sheet.open({ title: T[m][0], body: T[m][1] });
      };
    });
  }, { auth: true, nav: 'more' });

  W.router.add('/legal', function (root) {
    root.innerHTML = '<div class="st">' + W.ui.header('sub') + '<h1 class="script gold-text center" style="font-size:40px;margin:2px 0">Policy pages</h1><div class="menu">' +
      POLICY.map(function (p) { return linkRow(p[0], p[1], p[2]); }).join('') + '</div></div>';
    W.ui.bindHeader(root);
  }, { remember: false });
})();
