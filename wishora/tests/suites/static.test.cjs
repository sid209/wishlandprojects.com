/* ===== static.test.cjs - catalog integrity + packaging wire-up ===== */
'use strict';
const fs = require('fs');
const path = require('path');

module.exports = {
  name: 'static & wire-up',
  async run(ctx, app) {
    const W = app.W, ROOT = path.resolve(__dirname, '..', '..');
    const C = W.catalog;
    const exists = (p) => fs.existsSync(path.join(ROOT, p));

    /* ---- catalog self-validation + coverage ---- */
    ctx.check('W.VERSION is 7.39', W.VERSION === '7.39', W.VERSION);
    ctx.check('catalog.validate() reports zero problems', C.validate().length === 0, JSON.stringify(C.validate()));
    const occKeys = Object.keys(C.occasions);
    ctx.check('9 occasions present', occKeys.length === 9, occKeys.join(','));
    ctx.check('13 themes present', Object.keys(C.themes).length === 13);
    ctx.check('117 templates (9 occasions x 13 themes)', Object.keys(C.templates).length === 117, Object.keys(C.templates).length);
    ctx.check('every template sceneSet exists', Object.values(C.templates).every(t => !!C.sceneSets[t.sceneSet]));
    ctx.check('every scene in every set is a function in W.scenes',
      Object.keys(C.sceneSets).every(set => C.sceneSets[set].every(s => typeof W.scenes[s] === 'function')),
      (() => {
        const bad = [];
        for (const set of Object.keys(C.sceneSets))
          for (const s of C.sceneSets[set])
            if (typeof W.scenes[s] !== 'function') bad.push(set + '/' + s);
        return bad.join(', ');
      })());
    ctx.check('every occasion art function exists in W.art', occKeys.every(k => typeof W.art[C.occasions[k].art] === 'function'));
    ctx.check('every featured template exists', C.featured.every(k => !!C.templates[k]));
    ctx.check('demoData(message, photos, no PIN) for every occasion',
      occKeys.every(k => {
        const d = C.demoData(k);
        return d.message.length > 10 && d.photos.length === 4 && d.pinRec == null;
      }));
    ctx.check('MUSIC has a "none" option', C.music.some(m => m.id === 'none'));

    /* ---- words wiring guards (script-order regression) ---- */
    ctx.check('W.words.suggest exists (words-hi.js loaded after words.js)', typeof W.words.suggest === 'function');
    ctx.check('W.words.get + DEFAULT_SIGNOFFS exported', typeof W.words.get === 'function' && Array.isArray(W.words.DEFAULT_SIGNOFFS));

    /* ---- index.html packaging: every reference exists, order sane ---- */
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const refs = [];
    const re = /(?:src|href)="([^"]+)"/g;
    let m;
    while ((m = re.exec(html))) {
      const u = m[1];
      if (/^(https?:|#|data:|mailto:|sms:)/i.test(u)) continue;
      refs.push(u);
    }
    const missing = refs.filter(r => !exists(r));
    ctx.check('every index.html src/href exists on disk (' + refs.length + ' refs)', missing.length === 0, missing.join(', '));
    const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(x => x[1]);
    ctx.check('all script tags are local files and appear exactly once',
      scripts.length >= 30 && scripts.every(s => !/^(https?:|\/\/)/.test(s)) && new Set(scripts).size === scripts.length, scripts.length);
    ctx.check('util.js loads first (W namespace before everything)', scripts[0] === 'js/core/util.js', scripts[0]);
    const iWords = scripts.indexOf('js/wish-engine/words.js');
    const iHi = scripts.indexOf('js/wish-engine/words-hi.js');
    ctx.check('words.js loads before words-hi.js (suggest is added by the second file)', iWords >= 0 && iHi > iWords);
    ctx.check('catalog.js loads before engine', scripts.indexOf('data/catalog.js') < scripts.indexOf('js/wish-engine/engine.js'));
    const css = [...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map(x => x[1]);
    ctx.check('all stylesheets exist and tokens.css is first', css.every(exists) && css[0] === 'css/tokens.css');

    /* ---- no orphan modules: every JS/CSS file is referenced somewhere ---- */
    const orphans = [];
    const walk = (dir) => {
      for (const f of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
        if (f.isDirectory()) walk(dir + '/' + f.name);
        else {
          const rel = dir + '/' + f.name;
          if (/\.js$/.test(f.name) && dir !== '/js/vendor') {
            const clean = rel.replace(/^\//, '');
            if (!refs.includes(clean)) orphans.push(clean);
          }
        }
      }
    };
    ['/js', '/css', '/data'].forEach(walk);
    ctx.check('no orphan modules (every js file is loaded by index.html)', orphans.length === 0, orphans.join(', '));

    /* ---- service worker: shell entries all exist, cache version current ---- */
    const sw = fs.readFileSync(path.join(ROOT, 'service-worker.js'), 'utf8');
    const ver = sw.match(/CACHE_VERSION = '([^']+)'/);
    ctx.check('service-worker CACHE_VERSION is wishora-v7-40', !!ver && ver[1] === 'wishora-v7-40', ver && ver[1]);
    const shellBlock = sw.slice(sw.indexOf('const SHELL'), sw.indexOf('];', sw.indexOf('const SHELL')));
    const shell = [...shellBlock.matchAll(/'([^']+)'/g)].map(x => x[1]);
    const shellMissing = shell.filter(s => s !== './' && !exists('./' + s.replace(/^\.\//, '')));
    ctx.check('service-worker shell: all ' + shell.length + ' entries exist on disk', shellMissing.length === 0, shellMissing.join(', '));

    /* ---- full-screen player: play.js must toggle html.rcv-full (full-screen layout + page-turn) ---- */
    const playJs = fs.readFileSync(path.join(ROOT, 'js/screens/play.js'), 'utf8');
    ctx.check('play.js toggles html.rcv-full for demo and receiver playback',
      (playJs.match(/classList\.add\('rcv-full'\)/g) || []).length === 1 &&
      (playJs.match(/classList\.remove\('rcv-full'\)/g) || []).length === 1 &&
      (playJs.match(/goFull\(/g) || []).length >= 3);

    /* ---- manifest: icons + start url ---- */
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
    const mIcons = (manifest.icons || []).map(i => i.src).filter(s => !exists(s));
    ctx.check('manifest icons exist', mIcons.length === 0 && (manifest.icons || []).length >= 2, mIcons.join(','));

    /* ---- Android bundle copy in sync (catches stale assets in the APK) ---- */
    const wwwDir = path.resolve(ROOT, '..', 'android-app', 'app', 'src', 'main', 'assets', 'www');
    if (fs.existsSync(wwwDir)) {
      const drift = [];
      const checkFile = (rel) => {
        const a = path.join(ROOT, rel), b = path.join(wwwDir, rel);
        if (!fs.existsSync(a)) return;
        if (!fs.existsSync(b)) { drift.push(rel + ' (missing in APK assets)'); return; }
        const ha = fs.readFileSync(a), hb = fs.readFileSync(b);
        if (ha.toString('base64') !== hb.toString('base64')) drift.push(rel);
      };
      ['js/screens/auth.js', 'js/core/util.js', 'js/core/geo.js', 'js/wish-engine/engine.js', 'data/catalog.js', 'index.html', 'service-worker.js']
        .forEach(checkFile);
      ctx.check('android-app assets/www matches the web sources', drift.length === 0, drift.join(', '));
    } else {
      ctx.check('android-app assets/www exists', false, 'not found');
    }
  }
};