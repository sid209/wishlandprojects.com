/* ===== auth.js - Sign Up / Sign In / Password + account management (SIMULATED accounts stored locally; backend auth pending) =====
   Passwords are salted + hashed (PBKDF2, 120k iterations), never stored in plain text.
   Sign-in is throttled after 5 wrong tries (30 s lock). Sessions expire after 30 days.
   Social sign-in is honestly pending (no backend). There is no password reset without a server. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ic = function (n, s) { return W.art.icon(n, s); };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MAX_PW = 128;

  function pwStrong(pw) { return typeof pw === 'string' && pw.length >= 8 && pw.length <= MAX_PW && /[A-Za-z]/.test(pw) && /\d/.test(pw); }
  function normEmail(email) { return String(email || '').trim().toLowerCase(); }

  /* --- persistent per-email sign-in throttle (survives page reloads) --- */
  function gateKey(kind, email) { return 'authlock:' + kind + ':' + normEmail(email); }
  function gateLeft(key) { var a = W.store.get(key, null); return a && a.until > Date.now() ? Math.ceil((a.until - Date.now()) / 1000) : 0; }
  function gateFail(key) {
    var a = W.store.get(key, { n: 0, until: 0 });
    a.n++;
    if (a.n >= 5) { a.n = 0; a.until = Date.now() + 30000; }
    W.store.set(key, a);
    return a.until > Date.now() ? 0 : 5 - a.n;
  }
  function gateClear(key) { W.store.remove(key); }

  W.auth = {
    SESSION_TTL: 30 * 24 * 3600 * 1000,
    normalizeEmail: normEmail,
    pwStrong: pwStrong,

    /** null when there is no (or an expired) session - expired sessions are cleared. */
    session: function () {
      var s = W.store.get('session', null);
      if (!s) return null;
      if (!s.since || Date.now() - s.since > W.auth.SESSION_TTL) { W.store.remove('session'); return null; }
      return s;
    },
    users: function () { return W.store.get('users', {}); },
    saveUsers: function (users) { var r = W.store.set('users', users); if (!r.ok) throw new Error('Could not save your account (storage blocked or full).'); },
    account: function (email) { var u = W.auth.users()[normEmail(email)]; return u || null; },

    startSession: function (u) {
      W.store.set('session', { name: u.name, email: u.email, guest: false, google: u.provider === 'google', since: Date.now() });
    },

    /** Sign in with a Google account confirmed by the Android app (the phone's own account picker).
        Creates a local profile for that email the first time. No password is involved. */
    async googleSignIn(email) {
      var key = normEmail(email);
      if (!EMAIL.test(key)) throw new Error('Google did not return a valid email address.');
      var users = W.auth.users(), u = users[key];
      if (u && u.provider !== 'google') throw new Error('This email already has a password account. Sign in with your password instead.');
      if (!u) {
        u = users[key] = { name: key.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }), email: key, provider: 'google', created: Date.now() };
        W.auth.saveUsers(users);
      }
      W.auth.startSession(u);
      return u;
    },

    /** Delete a Google (password-less) profile - only for the account that is signed in. */
    deleteProfile(email) {
      var key = normEmail(email), ses = W.auth.session();
      if (!ses || ses.guest || normEmail(ses.email) !== key) throw new Error('Sign in to that account first.');
      var users = W.auth.users(), u = users[key];
      if (!u) throw new Error('Account not found.');
      if (u.provider === 'google') { delete users[key]; W.auth.saveUsers(users); W.store.remove('session'); return; }
      throw new Error('This account has a password - delete it with your password.');
    },

    async signUp(name, email, pw) {
      var users = W.auth.users(), key = normEmail(email);
      if (users[key]) throw new Error('An account with this email already exists. Try signing in.');
      if (!name || name.trim().length < 2) throw new Error('Please enter your full name.');
      if (!EMAIL.test(key)) throw new Error('Enter a valid email address.');
      if (!pwStrong(pw)) throw new Error('Use 8+ characters with letters and a number.');
      var rec = await W.security.make(pw);
      users[key] = { name: name.trim(), email: email.trim(), rec: rec, created: Date.now() };
      W.auth.saveUsers(users);
      W.auth.startSession(users[key]);
    },

    async signIn(email, pw) {
      var key = normEmail(email), left = gateLeft(gateKey('in', key));
      if (left) throw new Error('Too many failed attempts. Try again in ' + left + 's.');
      var u = W.auth.users()[key];
      if (!u) { gateFail(gateKey('in', key)); throw new Error('Email or password is not correct.'); }
      if (u.provider === 'google') throw new Error('This account uses Google sign-in. Tap the Google button.');
      var ok = await W.security.verify(u.rec, pw);
      if (!ok) {
        var remaining = gateFail(gateKey('in', key));
        throw new Error(remaining > 0 ? 'Email or password is not correct. ' + remaining + ' tries left before a 30-second lock.' : 'Email or password is not correct. Locked for 30 seconds.');
      }
      gateClear(gateKey('in', key));
      W.auth.startSession(u);
    },

    async changePassword(email, currentPw, newPw) {
      var users = W.auth.users(), key = normEmail(email), u = users[key];
      if (!u) throw new Error('Account not found.');
      if (u.provider === 'google') throw new Error('This account signs in with Google - it has no password.');
      if (!(await W.security.verify(u.rec, currentPw))) throw new Error('Current password is not correct.');
      if (!pwStrong(newPw)) throw new Error('New password: use 8+ characters with letters and a number.');
      if (currentPw === newPw) throw new Error('The new password is the same as the current one.');
      u.rec = await W.security.make(newPw);
      W.auth.saveUsers(users);
    },

    async deleteAccount(email, pw) {
      var key = normEmail(email), u = W.auth.users()[key];
      if (!u) throw new Error('Account not found.');
      if (u.provider === 'google') throw new Error('Google accounts are deleted without a password from the account screen.');
      if (!(await W.security.verify(u.rec, pw))) throw new Error('Password is not correct.');
      var users = W.auth.users(); delete users[key];
      W.auth.saveUsers(users);
      W.store.remove('session');
    },

    guest: function () { W.store.set('session', { name: 'Guest', email: '', guest: true, since: Date.now() }); },
    signOut: function () { W.store.remove('session'); }
  };

  /* ============================ Screen ============================ */
  W.router.add('/auth', function (root, _p, q) {
    var mode = q.get('mode') === 'in' ? 'in' : 'up', next = q.get('next') || '/home', busy = false;
    var ses = W.auth.session();
    if (ses && !ses.guest) { W.router.go(next, { replace: true }); return; }   // a real account is signed in - nothing to do here
    // Sign up / Sign In is temporarily removed - go to guest home.
    W.router.go('/theme/romantic', { replace: true }); return;

    function view() {
      root.innerHTML = '<div class="auth">' +
        '<div class="auth-logo">' + W.art.logo('lg') + '</div><p class="script auth-tag">Turn Your Feelings into Unforgettable Wishes...</p>' +
        '<div class="auth-card">' + tabsHtml() + socialHtml() + formHtml() + '</div>' +
        '<p class="script auth-foot">Spread Happiness... With Wishora ♥</p></div>';
      bind();
    }
    function tabsHtml() {
      return '<div class="tabs" role="tablist"><button role="tab" class="tab' + (mode === 'up' ? ' on' : '') + '" data-m="up">' + ic('userplus', 22) + ' Sign Up</button><button role="tab" class="tab' + (mode === 'in' ? ' on' : '') + '" data-m="in">' + ic('login', 22) + ' Sign In</button></div>';
    }
    function socialHtml() {
      var nativeGoogle = !!(window.WishoraAndroid && window.WishoraAndroid.googleSignIn);
      return '<div class="or"><span>or continue with</span></div><div class="social">' +
        '<button class="soc" data-soc="Google"><b style="color:#ea4335">G</b> Google</button></div>' +
        (nativeGoogle ? '<p class="tiny center">Uses the Google account already on this phone.</p>'
          : '<p class="tiny center"><span class="badge pending">Simulated</span> Google sign-in needs the Wishora Android app (or a backend).</p>');
    }
    function formHtml() {
      var up = mode === 'up';
      return '<form novalidate id="af" class="af">' +
        (up ? field('name', 'user', 'Full Name', 'text', 'name') : '') +
        field('email', 'mail', 'Email Address', 'email', 'email') +
        passwordField(up) +
        (up ? '<label class="chk"><input type="checkbox" id="f-terms"><span class="box">' + ic('check', 16) + '</span><span>I agree to the <a class="gold-link" href="#/legal">Terms & Conditions</a> and <a class="gold-link" href="#/legal">Privacy Policy</a></span></label><div class="err" id="e-terms"></div>' : '') +
        '<div class="err center" id="e-form" role="alert"></div>' +
        '<button class="btn btn-gold btn-block" id="submit" type="submit"><span>' + (up ? 'Create Account' : 'Sign In') + '</span>' + ic('arrow', 20) + '</button>' +
        '<div class="alt"><p class="muted">' + (up ? 'Already have an account?' : 'New to Wishora?') + '</p><button type="button" class="btn btn-ghost btn-sm" data-m="' + (up ? 'in' : 'up') + '">' + (up ? 'Sign In' : 'Sign Up') + ' ' + ic('arrow', 16) + '</button></div>' +
        '<button type="button" class="link center-link" id="guest">Continue as guest (saved on this device only)</button></form>';
    }
    function passwordField(up) {
      return '<div class="field"><div class="pill-in"><span class="pi">' + ic('lock', 22) + '</span><input class="pin" id="f-pw" type="password" placeholder="' + (up ? 'Create Password' : 'Password') + '" autocomplete="' + (up ? 'new-password' : 'current-password') + '" aria-label="Password"><button type="button" class="eye" id="eye" aria-label="Show password">' + ic('eye', 22) + '</button></div>' +
        (up ? '<p class="tiny hint">8+ characters with at least one letter and one number.</p>' : '') +
        '<div class="err" id="e-pw"></div></div>';
    }
    function field(id, icon, ph, type, ac) {
      return '<div class="field"><div class="pill-in"><span class="pi">' + ic(icon, 22) + '</span><input class="pin" id="f-' + id + '" type="' + type + '" placeholder="' + ph + '" autocomplete="' + ac + '" aria-label="' + ph + '"></div><div class="err" id="e-' + id + '"></div></div>';
    }

    function bind() {
      W.$$('[data-m]', root).forEach(function (b) { b.onclick = function () { mode = b.dataset.m; busy = false; view(); }; });
      W.$$('[data-soc]', root).forEach(function (b) { b.onclick = function () { if (b.dataset.soc === 'Google') googleFlow(); else W.toast(b.dataset.soc + ' sign-in is simulated/pending until backend auth is configured.'); }; });
      var eye = W.$('#eye', root);
      if (eye) eye.onclick = function () { var i = W.$('#f-pw', root), s = i.type === 'password'; i.type = s ? 'text' : 'password'; eye.innerHTML = ic(s ? 'eyeoff' : 'eye', 22); eye.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); };
      var g = W.$('#guest', root); if (g) g.onclick = function () { W.auth.guest(); W.router.go(next, { replace: true }); };
      var f = W.$('#af', root); if (f) f.onsubmit = submit;
    }
    /* Google sign-in: the Android app shows the phone's account picker and answers via __wishoraGoogleResult. */
    function googleFlow() {
      var bridge = window.WishoraAndroid;
      if (!bridge || typeof bridge.googleSignIn !== 'function') { W.toast('Google sign-in works in the Wishora Android app. Use email or guest here.'); return; }
      window.__wishoraGoogleResult = function (r) {
        window.__wishoraGoogleResult = null;
        if (!r || r.error) { if (!r || r.error !== 'cancelled') W.toast('Google sign-in did not work. Please try again.', 'bad'); return; }
        W.auth.googleSignIn(r.email).then(function () { W.router.go(next, { replace: true }); })
          .catch(function (err) { W.toast(err.message || 'Could not sign in with Google.', 'bad'); });
      };
      try { bridge.googleSignIn(); } catch (e) { W.toast('Google sign-in is not available.'); }
    }
    function setErr(id, msg) { var e = W.$('#e-' + id, root); if (e) e.textContent = msg || ''; var i = W.$('#f-' + id, root); if (i && i.closest('.pill-in')) i.closest('.pill-in').classList.toggle('invalid', !!msg); }
    function setBusy(btn, label) { btn.disabled = true; btn.innerHTML = '<span class="spinner"></span><span>' + (label || 'Please wait...') + '</span>'; }
    function setBtn(btn, label) { btn.disabled = false; btn.innerHTML = '<span>' + label + '</span>'; }

    async function submit(e) {
      e.preventDefault(); if (busy) return;
      var up = mode === 'up', name = up ? W.$('#f-name', root).value.trim() : '', email = W.$('#f-email', root).value.trim(), pw = W.$('#f-pw', root).value, ok = true;
      ['name', 'email', 'pw', 'terms', 'form'].forEach(function (k) { setErr(k, ''); });
      if (up && name.length < 2) { setErr('name', 'Please enter your full name.'); ok = false; }
      if (!EMAIL.test(email)) { setErr('email', 'Enter a valid email address.'); ok = false; }
      if (up) { if (!W.auth.pwStrong(pw)) { setErr('pw', 'Use 8+ characters with letters and a number.'); ok = false; } }
      else if (!pw) { setErr('pw', 'Enter your password.'); ok = false; }
      if (up && !W.$('#f-terms', root).checked) { setErr('terms', 'Please accept the Terms and Privacy Policy.'); ok = false; }
      if (!ok) return;
      busy = true; var btn = W.$('#submit', root); setBusy(btn, 'Please wait...');
      try {
        await W.sleep(400);
        if (up) await W.auth.signUp(name, email, pw);
        else await W.auth.signIn(email, pw);
        W.router.go(next, { replace: true });
      } catch (err) {
        busy = false; setBtn(btn, up ? 'Create Account' : 'Sign In');
        setErr('form', err.message || 'Something went wrong. Please try again.');
      }
    }
    view();
  }, { remember: false });
})();