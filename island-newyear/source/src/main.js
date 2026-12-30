import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import confettiLib from 'canvas-confetti';
import { V, G, Glows, canvasTex, haloTex } from './kit.js';
import { chibi, animate } from './chars.js';
import { buildWorld, SPOTS } from './world.js';

/* ---------- wish data: prefilled from config.js / last visit; the start form overrides it ---------- */
const $ = id => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const wishData = window.WISH || {};
const str = v => typeof v === 'string' ? v : '';
const list = v => Array.isArray(v) ? v.filter(x => typeof x === 'string' && x).slice(0, 8) : [];
let saved = {};
try { saved = JSON.parse(localStorage.getItem('islandWish') || '{}') || {}; } catch (e) {}
const CFG = {
  from: str(saved.from) || str(wishData.from),
  to: str(saved.to) || str(wishData.to),
  letter: str(saved.letter) || str(wishData.letter),
  wish: str(wishData.wish) || str(saved.wish),
  photos: list(saved.photos).length ? list(saved.photos) : list(wishData.photos),
};
const WISHES = [
  'May 2027 bring you happiness, health and love.',
  'New year, same us. Forever together.',
  'May all your dreams come true in 2027.',
  'Thank you for being my favourite person.',
];
const letterText = () => CFG.letter || `Dear ${CFG.to},\n\nThis year was special because you were in it. Thank you for every smile and every memory.\n\nMay 2027 bring us more days together.\n\nHappy New Year!\n${CFG.from}`;

/* ---------- renderer ---------- */
const canvas = $('c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('loading').textContent = 'This phone does not support 3D graphics.'; throw e; }
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2a3070, 45, 210);
const camera = new THREE.PerspectiveCamera(50, 1, .1, 700);
scene.add(new THREE.HemisphereLight(0x9fb0ff, 0x6a5348, 1.55));
const moon = new THREE.DirectionalLight(0xdfe6ff, 1.7);
moon.position.set(-14, 26, 16); moon.castShadow = true;
moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, far: 70 });
moon.shadow.normalBias = .04;
scene.add(moon);
const warm = new THREE.PointLight(0xffc178, 22, 16, 1.6); warm.position.set(0, 3.6, -3.5); scene.add(warm);

const world = buildWorld(scene);
const fixed = new Glows(scene, world.halos.length);
for (const [x, y, z, c, s] of world.halos) fixed.push(x, y, z, c.r, c.g, c.b, s);
fixed.done();
const live = new Glows(scene, 4200);

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 }));
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .42, .4, .95);
composer.addPass(bloom);
composer.addPass(new OutputPass());
let quality = 1;                         // 1 = glow and shadows, 0 = light mode for slow phones
let sizeKey = '';
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, quality ? 1.6 : 1.1);
  const key = w + 'x' + h + 'x' + dpr; if (key === sizeKey) return; sizeKey = key;
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  composer.setPixelRatio(dpr); composer.setSize(w, h);
  camera.aspect = w / h; camera.fov = h > w ? 62 : 46; camera.updateProjectionMatrix();
  const k = h * dpr / (2 * Math.tan(camera.fov * Math.PI / 360));
  fixed.mat.uniforms.h.value = live.mat.uniforms.h.value = k;
}
function setQuality(q) {
  quality = q; sizeKey = ''; renderer.shadowMap.enabled = !!q; moon.castShadow = !!q;
  scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
  $('hq').textContent = q ? '✨' : '⚡';
}

/* ---------- couple ---------- */
const boy = chibi({ skin: 0xf2b58c, hair: 0x3a2018, coat: 0x8e2f45, shirt: 0xf4e6cf, scarf: 0xf0c562, trim: 0xf0c562, pants: 0x27324f, boot: 0x5a3326 });
const girl = chibi({ girl: true, skin: 0xf6bd97, hair: 0x54291d, coat: 0x2b8f8a, shirt: 0xfff1e2, scarf: 0xf4a1b8, trim: 0xf6e7c8, pants: 0x35254a, boot: 0x9a3650, hat: 0x9a6fd0, pom: 0xd9c3ff });
boy.root.scale.setScalar(1.12); girl.root.scale.setScalar(1.06);
scene.add(boy.root, girl.root);
const me = { x: 0, y: 0, z: 15, yaw: Math.PI, walk: 0 };
const her = { x: .62, y: 0, z: 15, yaw: Math.PI, walk: 0 };

/* ---------- photo stands ---------- */
const stands = [[-3.9, 12.2], [3.9, 12.2], [-4.2, -.4], [4.3, 1.6], [-7.2, -.2], [7.4, -1], [-2.9, -13], [-10.8, 10]];
const photoTex = [];
function photoCanvas(img, i) {
  const c = document.createElement('canvas'); c.width = 480; c.height = 600;
  const g = c.getContext('2d');
  g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 480, 600);
  if (img) {
    const k = Math.max(448 / img.width, 568 / img.height), w = 448 / k, h = 568 / k;
    g.drawImage(img, (img.width - w) / 2, (img.height - h) / 2, w, h, 16, 16, 448, 568);
  } else {
    const gr = g.createLinearGradient(0, 0, 0, 600); gr.addColorStop(0, '#ff9ec4'); gr.addColorStop(1, '#6a55d8');
    g.fillStyle = gr; g.fillRect(16, 16, 448, 568);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '150px sans-serif'; g.fillText('❤', 240, 320);
    g.font = 'bold 44px sans-serif'; g.fillText('Photo ' + (i + 1), 240, 430);
  }
  return c;
}
function setPhoto(f, src) {
  const apply = img => {
    const c = photoCanvas(img, f.i);
    f.url = c.toDataURL('image/jpeg', .86);
    f.tex.image = c; f.tex.dispose(); f.tex.needsUpdate = true;
  };
  apply(null);
  if (!src) return;
  const img = new Image();
  if (/^https?:/i.test(src)) img.crossOrigin = 'anonymous';
  img.onload = () => apply(img);
  img.onerror = () => console.warn('Photo ' + (f.i + 1) + ' could not be loaded (check the link and CORS)');
  img.src = src;
}
const std = hex => new THREE.MeshStandardMaterial({ color: hex, roughness: .8 });
const picGeo = new THREE.PlaneGeometry(1, 1.25);
const frames = stands.map(([x, z], i) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(-x, 14);
  const bx = (w, h, d, hex, px, py, pz, rx = 0) => { const m = new THREE.Mesh(G.box, std(hex)); m.scale.set(w, h, d); m.position.set(px, py, pz); m.rotation.x = rx; m.castShadow = true; g.add(m); };
  for (const s of [-1, 1]) bx(.09, 2.5, .09, 0x26305a, s * .62, 1.25, -.06);
  bx(1.24, 1.5, .09, 0x8f2440, 0, 1.48, -.06);
  for (let k = 0; k < 7; k++) bx(.21, .06, .55, k % 2 ? 0xfff6ea : 0xd9434f, -.63 + k * .21, 2.5, .08, .4);
  for (let k = 0; k < 12; k++) {
    const m = new THREE.Mesh(G.ball, new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe2a6).multiplyScalar(1.6) }));
    m.scale.setScalar(.03); m.position.set(k < 6 ? -.56 : .56, .85 + (k % 6) * .25, .02); g.add(m);
  }
  const tex = new THREE.CanvasTexture(photoCanvas(null, i)); tex.colorSpace = THREE.SRGBColorSpace;
  const pic = new THREE.Mesh(picGeo, new THREE.MeshBasicMaterial({ map: tex, color: 0xcfcfcf }));
  pic.scale.setScalar(1.05); pic.position.set(0, 1.48, 0); g.add(pic);
  scene.add(g); world.solids.push([x, z, .7]);
  const f = { x, z, i, tex, url: '', seen: false };
  setPhoto(f, CFG.photos[i]);
  return f;
});
const photoCount = () => Math.min(CFG.photos.length || 8, 8);

/* ---------- balloon ---------- */
const balloon = new THREE.Group();
(() => {
  const profile = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, a = u * Math.PI;
    const r = u > .5 ? 2.25 * Math.sin(a) : .55 + 1.7 * Math.sin(a) ;
    profile.push(new THREE.Vector2(Math.max(.001, r), u < .5 ? 2.6 + u * 2 * 2.6 : 5.2 + -Math.cos(a) * 2));
  }
  const cols = [0xe4495b, 0xf6f0e4, 0xf4bd3f, 0x249a8e, 0x7a68d8, 0xf6f0e4];
  for (let k = 0; k < 18; k++) {
    const m = new THREE.Mesh(new THREE.LatheGeometry(profile, 4, k / 18 * Math.PI * 2, Math.PI * 2 / 18),
      new THREE.MeshStandardMaterial({ color: cols[k % 6], emissive: cols[k % 6], emissiveIntensity: .28, roughness: .6, side: THREE.DoubleSide }));
    balloon.add(m);
  }
  const wood = std(0x8a5a32), rim = std(0xb5793f);
  const basket = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.85, 0], [1.08, .66], [.98, .66], [.79, .09], [0, .09]].map(p => new THREE.Vector2(...p)), 24), wood);
  basket.material.side = THREE.DoubleSide; basket.castShadow = true; balloon.add(basket);
  for (const y of [.66, .28]) { const t = new THREE.Mesh(new THREE.TorusGeometry(y > .5 ? 1.05 : .95, .075, 8, 36).rotateX(Math.PI / 2), rim); t.position.y = y; balloon.add(t); }
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4, rope = new THREE.Mesh(G.cyl, std(0xf1e3c8));
    const from = V(Math.cos(a) * .98, .66, Math.sin(a) * .98), to = V(Math.cos(a) * .55, 2.65, Math.sin(a) * .55);
    rope.position.copy(from); rope.scale.set(.022, from.distanceTo(to), .022);
    rope.quaternion.setFromUnitVectors(V(0, 1, 0), to.sub(from).normalize()); balloon.add(rope);
  }
  const flame = new THREE.Mesh(G.ball, new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb04a).multiplyScalar(2.2) }));
  flame.scale.set(.14, .25, .14); flame.position.y = 2.35; balloon.add(flame);
  balloon.position.set(SPOTS.balloon.x, .12, SPOTS.balloon.z);
  scene.add(balloon);
})();

/* ---------- lanterns ---------- */
const lanternGeo = new THREE.LatheGeometry([[.17, 0], [.3, .2], [.34, .45], [.26, .62], [.001, .68]].map(p => new THREE.Vector2(...p)), 14);
const lanternMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: canvasTex(8, 128, g => {
  const r = g.createLinearGradient(0, 0, 0, 128); r.addColorStop(0, '#d9581e'); r.addColorStop(.55, '#ffab45'); r.addColorStop(1, '#fff0b8');
  g.fillStyle = r; g.fillRect(0, 0, 8, 128);
}) });
const lanterns = [];
function lantern(x, y, z, mine) {
  const m = new THREE.Mesh(lanternGeo, lanternMat); m.position.set(x, y, z); scene.add(m);
  lanterns.push({ m, mine, seed: Math.random() * 9, v: mine ? .85 : .3 + Math.random() * .2, age: 0 });
  if (lanterns.length > 70) scene.remove(lanterns.splice(lanterns.findIndex(l => l.mine), 1)[0].m);
}
const drift = l => l.m.position.set((Math.random() - .5) * 90, 3 + Math.random() * 26, -12 - Math.random() * 55);
for (let i = 0; i < 22; i++) { lantern(0, 0, 0, false); drift(lanterns[i]); }

/* ---------- sparks: fireworks, rockets, anar, chakri, ladi ---------- */
const sparks = [], rockets = [], crackers = [];
const COLORS = [[1, .72, .25], [1, .3, .52], [.35, .7, 1], [.45, 1, .55], [.95, .95, 1], [.75, .45, 1]];
const pick = () => COLORS[Math.random() * COLORS.length | 0];
function spark(x, y, z, vx, vy, vz, col, life, size, grav = 2) {
  if (sparks.length < 3000) sparks.push({ x, y, z, vx, vy, vz, col, life, size, grav, age: 0 });
}
function burst(x, y, z, power = 1) {
  const col = pick(), col2 = Math.random() < .4 ? pick() : col, ring = Math.random() < .2;
  const n = Math.round(150 * power), sp = (3 + Math.random() * 2.5) * power;
  for (let i = 0; i < n; i++) {
    const u = ring ? (Math.random() - .5) * .15 : Math.random() * 2 - 1, a = Math.random() * 6.283, r = Math.sqrt(1 - u * u), v = sp * (ring ? 1 : .55 + Math.random() * .5);
    spark(x, y, z, Math.cos(a) * r * v, u * v, Math.sin(a) * r * v, i % 2 ? col : col2, 1.3 + Math.random() * .9, .55, 1.5);
  }
  Sound.sparkle();
}
function rocket(x, y, z, top, power) { rockets.push({ x, y, z, vy: 9 + Math.random() * 3, top, power, vx: (Math.random() - .5) * 1.2 }); Sound.whistle(); }
function lightCracker(kind) {
  // each kind gets its own place, ahead of the couple and a little to the side
  const side = { rocket: 1.8, anar: -1.4, chakri: 1.2, ladi: 0 }[kind], fx = Math.sin(me.yaw), fz = Math.cos(me.yaw);
  const x = me.x + fx * 2.8 + fz * side, z = me.z + fz * 2.8 - fx * side;
  if (kind === 'rocket') rocket(x, .2, z, 7 + Math.random() * 4, .8);
  else crackers.push({ kind, x, z, t: 0, next: 0 });
  done.crackers = true; progress();
}
function updateFx(dt) {
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i]; r.y += r.vy * dt; r.x += r.vx * dt;
    spark(r.x, r.y, r.z, (Math.random() - .5) * .5, -1, (Math.random() - .5) * .5, [1, .75, .35], .45, .4, 1);
    live.push(r.x, r.y, r.z, .8, .6, .35, .35);
    if (r.y >= r.top) { burst(r.x, r.y, r.z, r.power); rockets.splice(i, 1); }
  }
  for (let i = crackers.length - 1; i >= 0; i--) {
    const c = crackers[i]; c.t += dt; c.next -= dt;
    if (c.kind === 'anar') {
      const h = Math.min(1, c.t * 2) * Math.min(1, 5 - c.t);
      for (let k = 0; k < 4; k++) spark(c.x, .25, c.z, (Math.random() - .5) * 1.5, (2.5 + Math.random() * 2.8) * h, (Math.random() - .5) * 1.5, Math.random() < .7 ? [1, .7, .2] : [1, 1, .9], 1 + Math.random() * .4, .24, 4.5);
      live.push(c.x, .2, c.z, .7 * h, .4 * h, .12 * h, .8);
      if (c.next <= 0) { Sound.hiss(); c.next = .35; }
    } else if (c.kind === 'chakri') {
      const a = c.t * (8 + c.t * 3);
      for (let k = 0; k < 12; k++) {
        const b = a + (k % 3) * 2.094 + k * .03;
        spark(c.x + Math.cos(b) * .2, .12, c.z + Math.sin(b) * .2, -Math.sin(b) * 2.8, Math.random() * .7, Math.cos(b) * 2.8, k % 3 === 2 ? [.5, 1, .7] : [1, .65, .2], .35 + Math.random() * .25, .22, 3);
      }
      if (c.next <= 0) { Sound.hiss(); c.next = .3; }
    } else if (c.next <= 0) {                    // ladi: a string of little pops
      const x = c.x + (Math.random() - .5) * .8, z = c.z + (Math.random() - .5) * .8;
      for (let k = 0; k < 16; k++) spark(x, .2, z, (Math.random() - .5) * 4, Math.random() * 3, (Math.random() - .5) * 4, Math.random() < .5 ? [1, .9, .5] : [1, .35, .2], .3, .25, 6);
      live.push(x, .25, z, 1, .7, .3, .9);
      Sound.pop(); c.next = .09 + Math.random() * .1;
    }
    if (c.t > (c.kind === 'ladi' ? 3 : 5)) crackers.splice(i, 1);
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i]; p.age += dt;
    if (p.age > p.life) { sparks[i] = sparks[sparks.length - 1]; sparks.pop(); continue; }
    const drag = 1 - .9 * dt; p.vx *= drag; p.vz *= drag; p.vy = p.vy * drag - p.grav * dt;
    p.x += p.vx * dt; p.y = Math.max(.05, p.y + p.vy * dt); p.z += p.vz * dt;
    const k = Math.min(1, (1 - p.age / p.life) * 1.8) * 1.15;
    live.push(p.x, p.y, p.z, p.col[0] * k, p.col[1] * k, p.col[2] * k, p.size);
  }
}

/* ---------- midnight show on the beach ---------- */
const COUNT = 10;
let show = null, words = [], nextRocket = 0;
function lightWords(text, y, width, hex, size) {
  const c = document.createElement('canvas'); c.width = 640; c.height = 110;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  let px = 84;
  do { g.font = `bold ${px}px Georgia, serif`; px -= 4; } while (g.measureText(text).width > 620 && px > 20);
  g.fillText(text, 320, 58);
  const d = g.getImageData(0, 0, 640, 110).data, out = [], k = width / 640, col = new THREE.Color(hex);
  for (let j = 2; j < 110; j += 5) for (let i = 2; i < 640; i += 5)
    if (d[(j * 640 + i) * 4 + 3] > 130) out.push({ x: (i - 320) * k, y: y - (j - 55) * k, z: -6, col, size, seed: Math.random() });
  return out;
}
const cards = Array.from({ length: 30 }, (_, i) => {
  const a = i / 30 * Math.PI * 2;
  const hx = 16 * Math.sin(a) ** 3, hy = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
  const gy = 1 - (i + .5) / 30 * 2, r = Math.sqrt(1 - gy * gy), ga = i * 2.399;
  const m = new THREE.Mesh(picGeo, new THREE.MeshBasicMaterial({ map: frames[0].tex, color: 0xd5d5d5, side: THREE.DoubleSide }));
  m.visible = false; scene.add(m);
  return { i, m, heart: V(hx * .29, 11.2 + hy * .29, -6.2 + i * .006), globe: V(Math.cos(ga) * r * 2.4, gy * 2.4, Math.sin(ga) * r * 2.4) };
});
const confetti = confettiLib.create($('confetti'), { resize: true });
function startShow() {
  show = { t: 0, done: false }; nextRocket = 0; stopStick(); $('tray').hidden = true;
  words = lightWords('2027', 18, 8, 0xe8b84a, .28).concat(lightWords(`${CFG.from} ❤ ${CFG.to}`, 15.7, 11, 0xffb6d8, .28));
  Object.assign(me, { x: -.3, z: 1.5, y: 0, yaw: Math.PI, walk: 0 }); Object.assign(her, { x: .3, z: 1.5, y: 0, yaw: Math.PI, walk: 0 });
  cards.forEach(c => { c.m.material.map = frames[c.i % photoCount()].tex; c.m.visible = true; });
  document.body.classList.add('show'); $('end').hidden = true; done.show = true;
}
function endShow() {
  show = null; document.body.classList.remove('show'); $('end').hidden = true; $('count').textContent = ''; $('wishline').textContent = '';
  cards.forEach(c => c.m.visible = false); camYaw = 0; confetti.reset(); progress();
}
const smooth = x => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };
function updateShow(dt) {
  show.t += dt;
  const left = Math.ceil(COUNT - show.t);
  const el = $('count'), text = left > 0 ? String(left) : (show.t < COUNT + 5 ? 'Happy New Year!' : '');
  if (el.textContent !== text) {
    if (left > 0) Sound.tick(); else if (text) {
      Sound.midnight(); $('wishline').textContent = CFG.wish || WISHES[0];
      confetti({ particleCount: 140, spread: 100, origin: { y: .7 }, disableForReducedMotion: true });
      for (let i = 0; i < 26; i++) lantern((Math.random() - .5) * 26, .5 + Math.random(), -14 - Math.random() * 8, true);
    }
    el.textContent = text; el.className = left > 0 ? 'num' : 'wish';
    el.getAnimations().forEach(a => a.cancel());
    el.animate([{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 450, easing: 'ease-out' });
  }
  if (show.t > COUNT) {                   // rockets rise from the shore all around the back of the island
    nextRocket -= dt;
    if (nextRocket <= 0) {
      const volley = show.t < COUNT + 1.5 ? 4 : 1 + (Math.random() < .35);
      for (let i = 0; i < volley; i++) {
        const a = Math.PI * (1.12 + Math.random() * .76);
        rocket(Math.cos(a) * 22, 0, Math.sin(a) * 22, 9 + Math.random() * 12, 1.25);
      }
      nextRocket = .4 + Math.random() * .4;
    }
  }
  if (show.t > COUNT + 7 && !show.done) { show.done = true; $('end').hidden = false; }
  const rise = smooth(show.t / 3), form = smooth((show.t - COUNT) / 2.6), spin = show.t * .7;
  for (const c of cards) {
    const g = c.globe.clone().applyAxisAngle(V(0, 1, 0), spin).add(V(0, 12, -8));
    const s = frames[c.i % 8];
    c.m.position.set(s.x, 1.5, s.z).lerp(g, rise).lerp(c.heart, form);
    c.m.scale.setScalar(.6 + .3 * form);
  }
  if (show.t > COUNT) {
    const f = smooth((show.t - COUNT) / 2.2);
    for (const w of words) {
      const sc = (1 - f) * (w.seed - .5) * 14, k = f * (.95 + .25 * Math.sin(time * 4 + w.seed * 20));
      live.push(w.x + sc, w.y + sc * .6, w.z, w.col.r * k, w.col.g * k, w.col.b * k, w.size);
    }
  }
}
// the real midnight of 31 December starts the show by itself
let autoDone = false;
setInterval(() => {
  const d = new Date();
  if (!autoDone && started && !show && !ride && d.getMonth() === 11 && d.getDate() === 31 && d.getHours() === 23 && d.getMinutes() === 59 && d.getSeconds() >= 48) { autoDone = true; closeSheets(); startShow(); }
}, 500);

/* ---------- input ---------- */
let jx = 0, jy = 0, camYaw = 0, camDist = 1, waveT = 0, started = false, said = 0, time = 0, near = null, ride = null;
const joy = $('joy'), knob = $('knob');
function moveStick(e) {
  const r = joy.getBoundingClientRect();
  let x = (e.clientX - r.left - r.width / 2) / 44, y = (e.clientY - r.top - r.height / 2) / 44;
  const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  jx = x; jy = y; knob.style.transform = `translate(${x * 36}px,${y * 36}px)`;
}
function stopStick() { jx = jy = 0; knob.style.transform = ''; }
joy.onpointerdown = e => { joy.setPointerCapture(e.pointerId); moveStick(e); };
joy.onpointermove = e => { if (joy.hasPointerCapture(e.pointerId)) moveStick(e); };
joy.onpointerup = joy.onpointercancel = stopStick;
let drag = null;
canvas.onpointerdown = e => { drag = [e.pointerId, e.clientX]; canvas.setPointerCapture(e.pointerId); $('tray').hidden = true; };
canvas.onpointermove = e => { if (drag && drag[0] === e.pointerId) { camYaw -= (e.clientX - drag[1]) * .007; drag[1] = e.clientX; } };
canvas.onpointerup = canvas.onpointercancel = () => { drag = null; };
const keys = {};
addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

/* ---------- UI ---------- */
let sayTimer, typer;
const done = {};
function say(who, text) {
  $('say').innerHTML = '<b></b><span></span>'; $('say').firstChild.textContent = who; $('say').lastChild.textContent = text;
  $('say').style.opacity = 1; clearTimeout(sayTimer); sayTimer = setTimeout(() => $('say').style.opacity = 0, 4200);
}
function names() { $('title').textContent = CFG.from && CFG.to ? `${CFG.from} ❤ ${CFG.to}` : 'Island New Year 2027'; $('n1').textContent = CFG.from; $('n2').textContent = CFG.to; }
function progress() {
  const q = [['q1', frames.filter(f => f.seen).length, 8], ['q2', ['balloon', 'dance', 'sit'].filter(k => done[k]).length, 3], ['q3', ['letter', 'wish', 'lantern', 'crackers', 'show'].filter(k => done[k]).length, 5]];
  for (const [id, n, max] of q) { $(id).querySelector('em').textContent = `${n}/${max}`; $(id).querySelector('i').style.width = n / max * 100 + '%'; }
}
const sheetOpen = () => [...document.querySelectorAll('.sheet')].some(s => !s.hidden);
function open(id) { closeSheets(); $(id).hidden = false; stopStick(); }
function closeSheets() { document.querySelectorAll('.sheet').forEach(s => s.hidden = true); clearInterval(typer); }
document.querySelectorAll('.close').forEach(b => b.onclick = closeSheets);
WISHES.forEach(w => {
  const l = document.createElement('label'), r = document.createElement('input');
  r.type = 'radio'; r.name = 'wish'; r.value = w;
  l.append(r, w); $('choices').append(l);
});
$('choices').onchange = () => $('custom').value = '';
$('custom').oninput = () => document.querySelectorAll('input[name=wish]').forEach(r => r.checked = false);
$('pin').onclick = () => {
  const text = $('custom').value.trim() || document.querySelector('input[name=wish]:checked')?.value;
  if (!text) { $('custom').focus(); return; }
  CFG.wish = text; world.setWish(text); done.wish = true; progress(); closeSheets(); Sound.midnight();
  say(CFG.to, 'Our wish is on the board now ✨');
  dispatchEvent(new CustomEvent('island:wish', { detail: { wish: text } }));   // your website can save it
};
const ACTIONS = {
  clock: ['🎆', 'Midnight beach show', startShow],
  desk: ['💌', 'Read the letter', () => {
    done.letter = true; progress(); open('letter');
    const text = letterText(); let n = 0; $('ltext').textContent = '';
    typer = setInterval(() => { $('ltext').textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(typer); }, 28);
  }],
  board: ['📝', 'Write a wish', () => { open('wishbox'); }],
  balloon: ['🎈', 'Fly the balloon', () => startRide('balloon')],
  dance: ['💃', 'Dance together', () => startRide('dance')],
  fire: ['🔥', 'Sit by the fire', () => startRide('sit')],
  booth: ['📸', 'Take a photo', () => startRide('booth')],
};
const targets = [...Object.entries(SPOTS).map(([k, s]) => ({ ...s, kind: k })), ...frames.map(f => ({ x: f.x, z: f.z, frame: f }))];
function findNear() {
  let found = null, best = 2.3;
  for (const t of targets) { const d = Math.hypot(me.x - t.x, me.z - t.z); if (d < best) { best = d; found = t; } }
  if (found === near) { $('act').hidden = !near || !started; return; }
  near = found; $('act').hidden = !near || !started;
  if (near) { const [icon, label] = near.frame ? ['🖼️', 'Look back at us'] : ACTIONS[near.kind]; $('act').querySelector('b').textContent = icon; $('act').querySelector('span').textContent = label; }
}
$('act').onclick = () => {
  if (!near) return;
  Sound.chime();
  if (near.frame) { near.frame.seen = true; $('vhint').hidden = true; $('vimg').src = near.frame.url; open('viewer'); progress(); }
  else ACTIONS[near.kind][2]();
};
// the start form (#setup) handles "Enter the island" below
$('mute').onclick = () => { $('mute').textContent = Sound.toggle() ? '🔇' : '🔊'; };
$('hq').onclick = () => setQuality(quality ? 0 : 1);
$('wave').onclick = () => { waveT = 2.2; };
$('sky').onclick = () => {
  const fx = Math.sin(me.yaw), fz = Math.cos(me.yaw);
  lantern((me.x + her.x) / 2 + fx * .9, .7, (me.z + her.z) / 2 + fz * .9, true);
  if (!done.lantern) say(CFG.to, 'Make a wish before it flies away!');
  done.lantern = true; progress(); Sound.chime();
};
$('boom').onclick = () => { $('tray').hidden = !$('tray').hidden; };
$('tray').querySelectorAll('button').forEach(b => b.onclick = () => lightCracker(b.dataset.k));
$('again').onclick = startShow; $('back').onclick = endShow;
let snap = false;
$('shot').onclick = () => { snap = true; };
function takeShot() {
  snap = false;
  const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
  const g = c.getContext('2d'); g.drawImage(canvas, 0, 0);
  const u = Math.min(c.width, c.height) / 22;
  g.textAlign = 'center'; g.fillStyle = '#ffe6a8'; g.shadowColor = '#000'; g.shadowBlur = 12;
  g.font = `bold ${u * 1.4}px Georgia, serif`; g.fillText('Happy New Year 2027', c.width / 2, c.height - u * 2.4);
  g.font = `bold ${u}px Georgia, serif`; g.fillText(`${CFG.from} ❤ ${CFG.to}`, c.width / 2, c.height - u);
  $('vimg').src = c.toDataURL('image/jpeg', .9); $('vhint').hidden = false; open('viewer');
}

/* ---------- rides ---------- */
const lines = {
  balloon: ['to', "We're flying! Don't let go of my hand."],
  dance: ['from', 'One dance for every month we had.'],
  sit: ['to', 'Stay here with me a little longer.'],
  booth: ['from', 'Smile! This one is for 2027.'],
};
const STOP = { balloon: 'Get off', dance: 'Stop dancing', sit: 'Stand up', booth: 'Leave the booth' };
function startRide(type) {
  ride = { type, t: 0 }; if (type !== 'booth') done[type] = true; stopStick(); camYaw = 0; $('tray').hidden = true;
  document.body.classList.add('ride'); $('stop').hidden = false; $('stop').textContent = STOP[type];
  say(CFG[lines[type][0]], lines[type][1]); progress();
}
function endRide() {
  const spot = SPOTS[ride.type === 'sit' ? 'fire' : ride.type], out = { balloon: 2.4, sit: 1, dance: 0, booth: 1 }[ride.type];
  Object.assign(me, { x: spot.x - .3, y: 0, z: spot.z + out, walk: 0 }); Object.assign(her, { x: spot.x + .3, y: 0, z: spot.z + out, walk: 0 });
  balloon.position.set(SPOTS.balloon.x, .12, SPOTS.balloon.z);
  ride = null; camYaw = 0; document.body.classList.remove('ride'); $('stop').hidden = true;
}
$('stop').onclick = endRide;
function updateRide(dt) {
  ride.t += dt; const t = ride.t;
  if (ride.type === 'balloon') {
    const up = smooth(t / 8), a = Math.max(0, t - 4) * .13, B = SPOTS.balloon;
    balloon.position.set(B.x * Math.cos(a) - B.z * Math.sin(a), .12 + up * 10 + Math.sin(t * 1.2) * .18 * up, B.x * Math.sin(a) + B.z * Math.cos(a));
    const p = balloon.position;
    Object.assign(me, { x: p.x - .32, y: p.y + .06, z: p.z, yaw: camYaw }); Object.assign(her, { x: p.x + .32, y: p.y + .06, z: p.z, yaw: camYaw });
  } else if (ride.type === 'dance') {
    const a = t * .9, D = SPOTS.dance;
    for (const [c, s] of [[me, 1], [her, -1]]) Object.assign(c, { x: D.x + Math.cos(a) * .36 * s, y: .08, z: D.z + Math.sin(a) * .36 * s, yaw: Math.atan2(-Math.cos(a) * s, -Math.sin(a) * s) });
  } else if (ride.type === 'sit') {
    const F = SPOTS.fire;
    Object.assign(me, { x: F.x + .33, y: -.01, z: F.z + .02, yaw: Math.PI }); Object.assign(her, { x: F.x - .33, y: -.01, z: F.z + .02, yaw: Math.PI });
  } else {
    const B = SPOTS.booth;
    Object.assign(me, { x: B.x + .3, y: 0, z: B.z, yaw: 0 }); Object.assign(her, { x: B.x - .3, y: 0, z: B.z, yaw: 0 });
  }
  me.walk = her.walk = 0;
}

/* ---------- walking ---------- */
function collide(c) {
  for (const [x, z, r] of world.solids) {
    const dx = c.x - x, dz = c.z - z, d = Math.hypot(dx, dz);
    if (d < r + .3 && d > 0) { c.x = x + dx / d * (r + .3); c.z = z + dz / d * (r + .3); }
  }
  const d = Math.hypot(c.x, c.z); if (d > 20.8) { c.x *= 20.8 / d; c.z *= 20.8 / d; }
}
const turn = (from, to, k) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * Math.min(k, 1);
function walk(dt) {
  let x = jx + (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
  let y = jy + (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  let l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; l = 1; }
  if (!started || sheetOpen()) l = 0;
  if (l > .12) {
    const s = Math.sin(camYaw), c = Math.cos(camYaw), dx = x * c + y * s, dz = -x * s + y * c;
    me.x += dx * 2.9 * dt; me.z += dz * 2.9 * dt; collide(me);
    me.yaw = turn(me.yaw, Math.atan2(dx, dz), 10 * dt);
    camYaw = turn(camYaw, Math.atan2(-dx, -dz), Math.max(0, -y) * dt * .8);
  }
  me.walk += ((l > .12 ? 1 : 0) - me.walk) * Math.min(1, dt * 9);
  const tx = me.x - Math.cos(me.yaw) * .6, tz = me.z + Math.sin(me.yaw) * .6;
  const dx = tx - her.x, dz = tz - her.z, d = Math.hypot(dx, dz), moving = d > .05;
  if (d > 3) { her.x = tx; her.z = tz; }
  else if (moving) { const step = Math.min(d, (d > .9 ? 4.5 : 3) * dt); her.x += dx / d * step; her.z += dz / d * step; collide(her); }
  her.yaw = turn(her.yaw, moving && d > .4 ? Math.atan2(dx, dz) : me.yaw, 9 * dt);
  her.walk += ((moving && d > .1 ? 1 : 0) - her.walk) * Math.min(1, dt * 9);
  if (said === 0 && me.z < 9 && started) { said = 1; say(CFG.to, "It's so beautiful here!"); }
  if (said === 1 && me.z < -2) { said = 2; say(CFG.from, 'At midnight the whole beach lights up. Come to the clock.'); }
}

/* ---------- camera ---------- */
const eye = V(0, 3, 22), look = V(0, 1, 14);
function cameraFor(dt) {
  const portrait = camera.aspect < 1;
  const to = V(), at = V();
  if (show) {
    const tan = Math.tan(camera.fov * Math.PI / 360), d = Math.max(10.6 / tan, 6.6 / (tan * camera.aspect));
    to.set(Math.sin(show.t * .15) * 1.5, 4.2, -6 + d); at.set(0, 10, -7);
  } else if (ride) {
    if (ride.type === 'balloon') { const p = balloon.position, d = portrait ? 12 : 9.5; to.set(p.x + Math.sin(camYaw) * d, p.y + 3.2, p.z + Math.cos(camYaw) * d); at.set(p.x, p.y + 2.2, p.z); }
    else {
      const c = SPOTS[ride.type === 'sit' ? 'fire' : ride.type], a = camYaw + (ride.type === 'sit' ? -.55 : ride.type === 'dance' ? Math.sin(ride.t * .2) * .25 : 0);
      const r = ride.type === 'booth' ? (portrait ? 5.6 : 4.4) : ride.type === 'sit' ? 3.6 : 4.4;
      to.set(c.x + Math.sin(a) * r, ride.type === 'booth' ? 1.7 : 2.3, c.z + Math.cos(a) * r);
      at.set(c.x, ride.type === 'booth' ? 1.35 : .9, c.z - (ride.type === 'sit' ? .7 : 0));
    }
  } else {
    const d = portrait ? 6.6 : 5.6;
    to.set(me.x + Math.sin(camYaw) * d, 2.7, me.z + Math.cos(camYaw) * d);
    at.set(me.x - Math.sin(camYaw) * 2.2, 1.35, me.z - Math.cos(camYaw) * 2.2);
  }
  const k = 1 - Math.exp(-dt * (show ? 2 : ride ? 3.5 : 12));
  eye.lerp(to, k); look.lerp(at, k);
  camera.position.copy(eye); camera.lookAt(look);
}

/* ---------- minimap ---------- */
const map = $('map').getContext('2d');
let mapT = 0;
function drawMap() {
  const s = 110 / 46, P = (x, z) => [55 + x * s, 55 + z * s];
  map.clearRect(0, 0, 110, 110);
  map.fillStyle = '#1b2a63'; map.fillRect(0, 0, 110, 110);
  map.fillStyle = '#d9bd8b'; map.beginPath(); map.arc(55, 55, 22 * s, 0, 7); map.fill();
  map.fillStyle = '#4f8f52'; map.beginPath(); map.arc(...P(0, -2), 17 * s, 0, 7); map.fill();
  map.font = '11px sans-serif'; map.textAlign = 'center'; map.textBaseline = 'middle';
  for (const [k, p] of Object.entries(SPOTS)) map.fillText(ACTIONS[k][0], ...P(p.x, p.z));
  const [x, y] = P(me.x, me.z);
  map.save(); map.translate(x, y); map.rotate(Math.PI - me.yaw);
  map.fillStyle = '#ff4d5e'; map.strokeStyle = '#fff'; map.beginPath(); map.moveTo(0, -7); map.lineTo(5, 5); map.lineTo(-5, 5); map.closePath(); map.fill(); map.stroke(); map.restore();
}

/* ---------- loop ---------- */
const tmp = V();
function tag(el, x, y, z) {
  tmp.set(x, y, z).project(camera);
  const vis = tmp.z < 1;
  el.style.visibility = vis ? 'visible' : 'hidden';
  if (vis) { el.style.left = (tmp.x * .5 + .5) * innerWidth + 'px'; el.style.top = (.5 - tmp.y * .5) * innerHeight + 'px'; }
}
let last = performance.now(), slow = 0, frameCount = 0;
function frame(now) {
  const raw = (now - last) / 1000, dt = Math.min(raw, .05); last = now; time += dt;
  if (quality && started && !Q.has('hq') && ++frameCount > 40) { slow = raw > .045 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45) setQuality(0); }
  resize();
  live.clear();
  if (show) updateShow(dt); else if (ride) updateRide(dt); else walk(dt);
  findNear();
  waveT = Math.max(0, waveT - dt);
  for (const [c, m, side] of [[me, boy, 0], [her, girl, 1]]) {
    const together = Math.hypot(me.x - her.x, me.z - her.z) < .85;
    const mode = ride?.type === 'sit' ? 'sit' : ride?.type === 'dance' ? 'dance' : 'stand';
    m.root.position.set(c.x, c.y + .02, c.z); m.root.rotation.y = c.yaw;
    animate(m, dt, time, { walk: c.walk, mode, holdSide: together ? side : -1, wave: waveT });
  }
  updateFx(dt);
  for (let i = lanterns.length - 1; i >= 0; i--) {
    const l = lanterns[i], p = l.m.position; l.age += dt;
    p.y += l.v * dt; p.x += Math.sin(time * .6 + l.seed) * dt * .2; p.z -= (l.mine ? .25 : 0) * dt;
    if (p.y > 34) { if (l.mine) { scene.remove(l.m); lanterns.splice(i, 1); continue; } drift(l); p.y = 1; }
    live.push(p.x, p.y + .25, p.z, .5, .26, .08, 1.5);
  }
  const flick = .85 + .15 * Math.sin(time * 13) * Math.sin(time * 7.3);
  world.fireLight.intensity = 14 * flick;
  const F = world.fire;
  for (let i = 0; i < 14; i++) { const p = (time * .8 + i / 14) % 1; live.push(F.x + Math.sin(i * 9 + time * 3) * .17 * (1 - p), .25 + p * 1.1, F.z + Math.cos(i * 5) * .15 * (1 - p), 1.6 * (1 - p), .7 * (1 - p) ** 2, .1 * (1 - p), .55 * (1 - p) + .12); }
  if (ride && (ride.type === 'dance' || ride.type === 'sit')) {
    const c = ride.type === 'dance' ? SPOTS.dance : SPOTS.fire;
    for (let i = 0; i < 46; i++) {
      const p = (ride.t * .25 + i / 46) % 1, a = i * 2.399 + ride.t * .5, k = Math.sin(p * Math.PI);
      const rose = i % 2 === 0;
      live.push(c.x + Math.cos(a) * 1.05, .2 + p * 2.8, c.z + Math.sin(a) * 1.05, (rose ? 1.3 : .4) * k, .45 * k, (rose ? .8 : 1.4) * k, .2);
    }
  }
  live.done();
  world.arch.visible = !show;
  world.sea.uniforms.t.value = time;
  const past = show ? Math.min(show.t, COUNT) - COUNT : -900;       // seconds before midnight; 11:45 otherwise
  world.hands[0].rotation.z = -((past / 43200 + 1) % 1) * Math.PI * 2;
  world.hands[1].rotation.z = -((past / 3600 + 1) % 1) * Math.PI * 2;
  cameraFor(dt);
  cards.forEach(c => c.m.visible && c.m.lookAt(camera.position.x, c.m.position.y, camera.position.z));
  if (quality) composer.render(); else renderer.render(scene, camera);
  if (snap) takeShot();
  tag($('n1'), me.x, me.y + 1.85, me.z); tag($('n2'), her.x, her.y + 1.85, her.z);
  if ((mapT -= dt) <= 0) { mapT = .12; drawMap(); }
  requestAnimationFrame(frame);
}

/* ---------- website hook ---------- */
window.Island = {
  load(data = {}) {
    for (const k of ['from', 'to', 'letter', 'wish']) if (typeof data[k] === 'string') CFG[k] = data[k];
    if (Array.isArray(data.photos)) { CFG.photos = data.photos.slice(0, 8); frames.forEach(f => setPhoto(f, CFG.photos[f.i])); }
    names(); world.setWish(CFG.wish || WISHES[0]);
  },
};

/* ---------- start form: names, letter and photos are required to enter the island ---------- */
const MAX_PHOTOS = 8, form = $('setup'), go = $('go'), photosIn = $('sphotos');
const CHECKS = {
  sfrom: v => v.trim() ? '' : 'Please enter your name.',
  sto: v => v.trim() ? '' : 'Please enter their name.',
  sletter: v => v.trim() ? '' : 'Please write a letter.',
};
function fieldError(id, msg) {
  const err = form.querySelector(`.err[data-for="${id}"]`);
  if (err) err.textContent = msg || '';
  $(id).setAttribute('aria-invalid', msg ? 'true' : 'false');
  $(id).closest('.fld').classList.toggle('bad', !!msg);
}
function photoProblem(files) {
  if (!files.length) return 'Please add at least one photo.';
  if (files.length > MAX_PHOTOS) return `Please choose up to ${MAX_PHOTOS} photos (you picked ${files.length}).`;
  if (files.some(f => !/^image\//.test(f.type))) return 'Please choose image files only.';
  return '';
}
function readPhoto(file) {
  return new Promise(ok => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { ok(photoCanvas(img, 0).toDataURL('image/jpeg', .82)); URL.revokeObjectURL(url); };
    img.onerror = () => { URL.revokeObjectURL(url); ok(''); };
    img.src = url;
  });
}
let previews = [];
photosIn.onchange = () => {
  previews.forEach(URL.revokeObjectURL); previews = [];
  const files = [...photosIn.files];
  const thumbs = files.filter(f => /^image\//.test(f.type)).slice(0, MAX_PHOTOS).map(f => {
    const u = URL.createObjectURL(f); previews.push(u);
    const im = new Image(); im.src = u; im.alt = ''; return im;
  });
  $('sthumbs').replaceChildren(...thumbs);
  $('scount').textContent = !files.length ? '1–8 photos' : files.length > MAX_PHOTOS ? `${files.length} selected (max ${MAX_PHOTOS})` : `${files.length} of ${MAX_PHOTOS} photos`;
  fieldError('sphotos', '');
};
for (const id in CHECKS) $(id).oninput = () => { if ($(id).getAttribute('aria-invalid') === 'true') fieldError(id, CHECKS[id]($(id).value)); };
form.onsubmit = async e => {
  e.preventDefault();
  if (go.disabled) return;
  const from = $('sfrom').value.trim(), to = $('sto').value.trim(), letter = $('sletter').value.trim(), files = [...photosIn.files];
  const bad = [];
  for (const [id, msg] of [['sfrom', CHECKS.sfrom(from)], ['sto', CHECKS.sto(to)], ['sletter', CHECKS.sletter(letter)], ['sphotos', photoProblem(files)]]) {
    fieldError(id, msg); if (msg) bad.push(id);
  }
  if (bad.length) { $(bad[0]).focus(); return; }
  Sound.start();                                   // still inside the tap/click, so music is allowed to start
  go.disabled = true; go.textContent = 'Opening the island…';
  const photos = (await Promise.all(files.map(readPhoto))).filter(Boolean);
  if (photos.length !== files.length) {
    fieldError('sphotos', 'Some photos could not be read. Please choose JPG or PNG photos.');
    go.disabled = false; go.textContent = 'Enter the island'; photosIn.focus(); return;
  }
  const data = { from, to, letter, wish: CFG.wish, photos };
  window.Island.load(data);                        // names, letter, board wish and photo stands
  try { localStorage.setItem('islandWish', JSON.stringify(data)); } catch (err) {}   // next visit: names and letter are prefilled
  $('start').remove(); started = true; document.body.classList.add('on');
  say(CFG.from, `It's the last night of 2026, ${CFG.to}. I saved it for us.`);
};
$('sfrom').value = CFG.from; $('sto').value = CFG.to; $('sletter').value = CFG.letter;   // prefill from config.js / last visit

window.__island = { me, her, get ride() { return ride; }, get show() { return show; }, updateShow, live };   // for testing
names(); world.setWish(CFG.wish || WISHES[0]); progress();
$('loading').remove();
requestAnimationFrame(frame);
