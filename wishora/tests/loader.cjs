/* ===== tests/loader.cjs - headless loader for the REAL Wishora source files =====
   Loads every browser module (index.html order, minus the WebGL/Canvas-only 3D
   files) into a vm sandbox with light DOM/localStorage shims, so feature logic
   can be tested in plain Node with zero dependencies:
       node tests/run-tests.cjs
   Options: loadApp({ secure:false }) forces the iterated-SHA256 fallback path. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const nodeCrypto = require('crypto');
const nodeBuffer = require('buffer');

const ROOT = path.resolve(__dirname, '..');

/* Node 24 has no FileReader; the media code (photo/song picking) needs one.
   Minimal spec-shaped shim over Blob.arrayBuffer()/text(). */
class FileReaderPolyfill {
  constructor() { this.result = null; this.error = null; this.onload = null; this.onerror = null; this.onloadend = null; }
  _finish(result, error) {
    this.result = result || null; this.error = error || null;
    const ev = { target: this };
    try { if (error) { if (this.onerror) this.onerror(ev); } else if (this.onload) this.onload(ev); }
    finally { if (this.onloadend) this.onloadend(ev); }
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => this._finish('data:' + (blob.type || 'application/octet-stream') + ';base64,' + Buffer.from(buf).toString('base64'))).catch((e) => this._finish(null, e));
  }
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => this._finish(buf)).catch((e) => this._finish(null, e));
  }
  readAsText(blob) {
    blob.text().then((t) => this._finish(t)).catch((e) => this._finish(null, e));
  }
}

/* Same order as index.html. {soft:true} modules may fail to load (missing WebGL)
   without breaking the harness - failures are reported as warnings. */
const ORDER = [
  'js/core/util.js',
  'js/cloud-config.js',
  'js/core/store.js',
  'js/core/i18n.js',
  'js/core/qr.js',
  'js/core/art.js',
  'js/core/art2d.js',
  'data/catalog.js',
  'js/core/router.js',
  'js/core/ui.js',
  'js/wish-engine/security.js',
  'js/wish-engine/message.js',
  { file: 'js/wish-engine/audio.js', soft: true },
  { file: 'js/wish-engine/fx.js', soft: true },
  'js/wish-engine/media.js',
  'js/wish-engine/videoexport.js',
  'js/wish-engine/share.js',
  'js/wish-engine/words.js',
  'js/wish-engine/words-hi.js',
  { file: 'js/wish-engine/scenes.js', soft: true },
  { file: 'js/wish-engine/kawaii.js', soft: true },
  { file: 'js/wish-engine/christmas.js', soft: true },
  { file: 'js/wish-engine/newyear-scenes.js', soft: true },
  'js/wish-engine/engine.js',
  'js/core/cloud.js',
  'js/core/geo.js',
  'js/core/crash.js',
  'js/core/wishes.js',
  { file: 'js/screens/auth.js', soft: true }
];

function makeEl() {
  const classes = new Set();
  const styleProxy = new Proxy({}, {
    set: (t, k, v) => { t[k] = v; return true; },
    get: (t, k) => (k === 'setProperty' ? (p, v) => { t[p] = v; } : (k === 'getPropertyValue' ? (p) => t[p] : t[k]))
  });
  const el = {
    style: styleProxy,
    dataset: {},
    children: [],
    attrs: {},
    innerHTML: '', textContent: '', value: '', className: '',
    hidden: false, disabled: false, checked: false, type: '', width: 0, height: 0,
    src: '', draggable: false, files: [], tagName: 'DIV',
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      toggle: (c, on) => { const want = on === undefined ? !classes.has(c) : on; want ? classes.add(c) : classes.delete(c); },
      contains: (c) => classes.has(c),
      _classes: classes
    },
    appendChild(c) { el.children.push(c); return c; },
    append() {}, removeChild() {}, remove() {}, insertBefore() {},
    addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
    setAttribute(k, v) { el.attrs[k] = v; }, getAttribute(k) { return k in el.attrs ? el.attrs[k] : null; },
    removeAttribute(k) { delete el.attrs[k]; },
    querySelector() { return null; }, querySelectorAll() { return []; },
    closest() { return null; }, matches() { return false; },
    focus() {}, blur() {}, click() {}, select() {},
    getBoundingClientRect() { return { width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }; },
    getContext() { return null; },
    toDataURL() { return 'data:image/png;base64,'; },
    scrollIntoView() {}, setSelectionRange() {}
  };
  return el;
}

function makeStorage() {
  const map = new Map();
  const o = {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(k, String(v)); },
    removeItem(k) { map.delete(k); },
    clear() { map.clear(); },
    key(i) { return [...map.keys()][i] !== undefined ? [...map.keys()][i] : null; }
  };
  Object.defineProperty(o, 'length', { get() { return map.size; } });
  return o;
}

/** Load the whole app headlessly. Returns { W, document, warnings, ls }. */
function loadApp(opts) {
  opts = opts || {};
  const secure = opts.secure !== false;
  const ls = opts.storage || makeStorage();
  const warnings = [];

  const document = {
    hidden: false,
    documentElement: makeEl(),
    body: makeEl(),
    createElement: () => makeEl(),
    createElementNS: () => makeEl(),
    getElementById: () => makeEl(),
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    addEventListener() {}, removeEventListener() {}
  };

  const sandbox = {
    console,
    setTimeout, clearTimeout, setInterval, clearInterval,
    queueMicrotask,
    TextEncoder, TextDecoder,
    URL, URLSearchParams,
    Blob: nodeBuffer.Blob, File: nodeBuffer.File, FileReader: FileReaderPolyfill,
    Uint8Array, Uint8ClampedArray, Uint32Array, DataView, ArrayBuffer,
    btoa: (s) => Buffer.from(String(s), 'binary').toString('base64'),
    atob: (s) => Buffer.from(String(s), 'base64').toString('binary'),
    structuredClone: (v) => JSON.parse(JSON.stringify(v)),
    document,
    history: { replaceState() {}, pushState() {}, back() {}, length: 2, state: null },
    location: {
      protocol: 'https:', hash: '', search: '', pathname: '/index.html',
      href: 'https://wishora.test/index.html', origin: 'https://wishora.test'
    },
    navigator: { clipboard: { writeText: async () => {} }, share: undefined, serviceWorker: undefined, mediaDevices: undefined, userAgent: 'node-test' },
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
    requestAnimationFrame: (fn) => setTimeout(fn, 0), cancelAnimationFrame: clearTimeout,
    performance: { now: () => Date.now() },
    screen: { width: 390, height: 844 },
    crypto: nodeCrypto.webcrypto,
    isSecureContext: secure,
    localStorage: ls,
    sessionStorage: makeStorage(),
    addEventListener() {}, removeEventListener() {},
    Image: function () { return makeEl(); },
    Audio: function () {
      return { play() {}, pause() {}, load() {}, addEventListener() {}, removeEventListener() {}, currentTime: 0, duration: 0, volume: 1, src: '' };
    },
    HTMLCanvasElement: function () {}, HTMLElement: function () {}, HTMLInputElement: function () {},
    MediaRecorder: undefined,      // keeps videoExport.supported() deterministically false
    XMLHttpRequest: function () { this.open = () => {}; this.send = () => {}; },
    fetch: async () => { throw new Error('no network in tests'); }
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  let W = {};
  sandbox.W = W;
  const files = [];
  for (const item of ORDER) {
    const file = typeof item === 'string' ? item : item.file;
    const soft = typeof item === 'object' && !!item.soft;
    const full = path.join(ROOT, file);
    let src;
    try { src = fs.readFileSync(full, 'utf8'); }
    catch (e) { warnings.push('missing file: ' + file); continue; }
    try {
      vm.runInContext(src, sandbox, { filename: file });
      files.push(file);
    } catch (e) {
      const msg = file + ': ' + e.message;
      if (soft) warnings.push('soft-load failed - ' + msg);
      else throw new Error('failed loading ' + msg);
    }
  }
  W = sandbox.W;
  return { W, document, sandbox, warnings, ls, files, loaded: files.length };
}

module.exports = { ROOT, loadApp, ORDER };