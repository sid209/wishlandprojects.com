/* ===== auth.test.cjs - the local auth module (v7.9), on the real localStorage store =====
   Runs twice: PBKDF2 (secure context, app + android) and iterated-SHA256 (fallback). */
'use strict';
const { loadApp } = require('../loader.cjs');

async function runAuth(ctx, app, secure, ls) {
  const tag = secure ? '[pbkdf2]' : '[fallback]';
  const W = app.W;
  const auth = W.auth, set = (k, v) => ls.setItem(k, JSON.stringify(v));
  const get = (k) => { const v = ls.getItem(k); return v == null ? null : JSON.parse(v); };

  await auth.signUp('Aarav', 'Aarav@Mail.com', 'hunter2000');
  ctx.check(tag + ' signUp normalises email to lowercase', !!auth.account('aaraV@mail.com'));
  ctx.check(tag + ' signUp starts a session', !!auth.session() && auth.session().name === 'Aarav');
  ctx.check(tag + ' password stored only as a hash (never plain)', !JSON.stringify(get('wishora.v1.users')).includes('hunter2000'));
  auth.signOut();
  ctx.check(tag + ' signOut clears the session', auth.session() === null);

  /* sign-in throttle */
  let e = null;
  try { await auth.signIn('aarav@mail.com', 'wrong-password1'); } catch (err) { e = err; }
  ctx.check(tag + ' wrong password -> 4 tries left', e && /4 tries left/.test(e.message), e && e.message);
  for (let i = 0; i < 4; i++) { try { await auth.signIn('aarav@mail.com', 'nope-nope-1'); } catch (err) { e = err; } }
  ctx.check(tag + ' 5th wrong password -> locked for 30s', e && /Locked for 30 seconds/.test(e.message), e && e.message);
  const IN = 'wishora.v1.authlock:in:aarav@mail.com';
  ctx.check(tag + ' lock persisted in storage', ls.getItem(IN) && JSON.parse(ls.getItem(IN)).until > Date.now());
  try { await auth.signIn('aarav@mail.com', 'hunter2000'); } catch (err) { e = err; }
  ctx.check(tag + ' even the correct password is blocked while locked', e && /Too many failed attempts/.test(e.message));
  const reloaded = loadApp({ secure, storage: ls });
  try { await reloaded.W.auth.signIn('aarav@mail.com', 'hunter2000'); } catch (err) { e = err; }
  ctx.check(tag + ' lock survives a page reload', e && /Too many failed attempts/.test(e.message));
  const raw = JSON.parse(ls.getItem(IN)); raw.until = Date.now() - 1000; ls.setItem(IN, JSON.stringify(raw));
  const afterLock = loadApp({ secure, storage: ls });
  ctx.check(tag + ' sign-in works after the 30s lock expires', await afterLock.W.auth.signIn('aarav@mail.com', 'hunter2000').then(() => true).catch(() => false));

  /* change password */
  let c = null;
  try { await auth.changePassword('aarav@mail.com', 'wrong-pass1', 'abcdefg123'); } catch (err) { c = err; }
  ctx.check(tag + ' changePassword rejects a wrong current password', c && /not correct/.test(c.message));
  c = null;
  try { await auth.changePassword('aarav@mail.com', 'hunter2000', 'sunshine99'); } catch (err) { c = err; }
  ctx.check(tag + ' changePassword works with the correct current password', !c, c && c.message);
  ctx.check(tag + ' login works with the changed password', await auth.signIn('aarav@mail.com', 'sunshine99').then(() => true).catch(() => false));
  c = null;
  try { await auth.changePassword('aarav@mail.com', 'hunter2000', 'whatever12'); } catch (err) { c = err; }
  ctx.check(tag + ' the old password no longer works as current', c && /not correct/.test(c.message));

  /* signup validation */
  let s = null;
  try { await auth.signUp('A', 'a@b.co', 'hunter2000'); } catch (err) { s = err; }
  ctx.check(tag + ' signUp rejects short names', s && /full name/.test(s.message));
  s = null;
  try { await auth.signUp('Aarav', 'a@b', 'hunter2000'); } catch (err) { s = err; }
  ctx.check(tag + ' signUp rejects invalid emails', s && /valid email/.test(s.message));
  await auth.signUp('Aarav', 'a@b.co', 'hunter2000');   // create it for real first
  s = null;
  try { await auth.signUp('Again', 'a@b.co', 'hunter2000'); } catch (err) { s = err; }
  ctx.check(tag + ' signUp rejects duplicate emails', s && /already exists/.test(s.message), s && s.message);
  s = null;
  try { await auth.signUp('Aarav', 'fresh@b.co', 'weak'); } catch (err) { s = err; }
  ctx.check(tag + ' signUp enforces password rules', s && /8\+ characters/.test(s.message), s && s.message);

  /* delete account */
  auth.signOut();
  let dd = null;
  try { await auth.deleteAccount('aarav@mail.com', 'hunter2000'); } catch (err) { dd = err; }
  ctx.check(tag + ' deleteAccount requires the password', dd && /not correct/.test(dd.message));
  await auth.deleteAccount('aarav@mail.com', 'sunshine99');
  ctx.check(tag + ' deleteAccount removes the user and signs out', !auth.account('aarav@mail.com') && auth.session() === null);

  /* Google (device account) profiles: no password, cannot take over password accounts */
  await auth.googleSignIn('gmail@example.com');
  ctx.check(tag + ' google profile creates a session', !!(auth.session() && auth.session().google === true && !auth.session().guest));
  const gErr = await auth.signIn('gmail@example.com', 'anything1').then(() => null).catch(err => err);
  ctx.check(tag + ' password sign-in is blocked for google profiles', gErr && /Google/.test(gErr.message), gErr && gErr.message);
  auth.signOut();
  await auth.googleSignIn('gmail@example.com');
  ctx.check(tag + ' google profile signs in again (same profile)', auth.session().email === 'gmail@example.com' && auth.account('gmail@example.com').provider === 'google');
  const gDelErr = await auth.deleteAccount('gmail@example.com', 'anything1').then(() => null).catch(err => err);
  ctx.check(tag + ' deleteAccount refuses google profiles (no password bypass)', gDelErr && /Google/.test(gDelErr.message));
  auth.deleteProfile('gmail@example.com');
  ctx.check(tag + ' deleteProfile removes the google profile', !auth.account('gmail@example.com') && auth.session() === null);
  await auth.signUp('Pw User', 'pw@example.com', 'hunter2000');
  auth.signOut();
  const gTake = await auth.googleSignIn('pw@example.com').then(() => null).catch(err => err);
  ctx.check(tag + ' google cannot take over a password account', gTake && /password account/.test(gTake.message), gTake && gTake.message);

  /* sessions: expiry + guest */
  set('wishora.v1.session', { name: 'Old', email: 'o@x.com', since: Date.now() - 31 * 24 * 3600 * 1000 });
  ctx.check(tag + ' sessions expire after 30 days', auth.session() === null);
  set('wishora.v1.session', { name: 'New', email: 'n@x.com', since: Date.now() });
  ctx.check(tag + ' a fresh session is kept', auth.session() && auth.session().email === 'n@x.com');
  auth.guest();
  ctx.check(tag + ' guest mode works', auth.session().guest === true);
  auth.signOut();
  ctx.check(tag + ' guest can sign out', auth.session() === null);

  /* PIN hashing is also verified here so both crypto paths keep coverage */
  const rec = await W.security.make('1234');
  ctx.check(tag + ' security.make/verify round-trip (wish PIN)', await W.security.verify(rec, '1234') && !(await W.security.verify(rec, '9999')));
}

module.exports = {
  name: 'auth & security',
  async run(ctx) {
    for (const secure of [true, false]) {
      const app = loadApp({ secure });
      await runAuth(ctx, app, secure, app.ls);
    }
  }
};