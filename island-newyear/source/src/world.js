import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { V, G, add, bake, group, place, canvasTex } from './kit.js';
import PROPS from './props.json';

export const SPOTS = {
  clock: { x: 0, z: -5.4 }, desk: { x: 3.8, z: -2.8 }, board: { x: -3.9, z: 3.2 },
  balloon: { x: 10.5, z: 3.5 }, dance: { x: -10.5, z: 4 }, fire: { x: -8, z: -6.2 }, booth: { x: 10, z: -6 },
};
const PALETTE = [0xe4495b, 0xf4bd3f, 0x249a8e, 0x7a68d8, 0xf6f0e4, 0xff86b6];
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

export function buildWorld(scene) {
  const solids = [], halos = [];
  const halo = (x, y, z, hex, size, k = 1) => halos.push([x, y, z, new THREE.Color(hex).multiplyScalar(k), size]);
  const solid = (x, z, r) => solids.push([x, z, r]);

  /* sky, sea, mountains */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 p; void main(){ float h = clamp(normalize(p).y, 0., 1.);
      vec3 c = mix(vec3(.027,.035,.17), vec3(.010,.014,.075), smoothstep(0.,.3,h));
      c = mix(c, vec3(.002,.004,.025), smoothstep(.3,.8,h));
      gl_FragColor = vec4(c,1.); }`,
  }));
  scene.add(sky);
  const sea = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }',
    fragmentShader: `varying vec3 w; uniform float t;
      void main(){
        float r = length(w.xz), d = distance(w, cameraPosition);
        float a = sin(w.x*.55+t*.9+sin(w.z*.23)*2.), b = sin(w.z*.8-t*1.3+sin(w.x*.31)*2.);
        float fine = 1. - smoothstep(30., 110., d);
        vec3 c = vec3(.006,.020,.11) + vec3(.004,.022,.06)*(a*b)*fine;
        c += vec3(.0,.10,.13)*(1.-smoothstep(23.,34.,r));                          // shallows
        c += vec3(.35,.45,.6)*smoothstep(.75,1., sin(r*2.6-t*1.8))*(1.-smoothstep(23.,26.5,r));   // foam
        float path = exp(-pow((w.x - w.z*.27)/(3.+abs(w.z)*.04),2.)) * step(w.z,-25.);
        c += vec3(.5,.45,.35)*path*smoothstep(.55,1., sin(w.z*1.7+t*2.+sin(w.x*1.3)*3.))*.55;    // moon path
        c = mix(c, vec3(.027,.035,.17), smoothstep(90.,230.,d));
        gl_FragColor = vec4(c,1.); }`,
  });
  const water = new THREE.Mesh(new THREE.CircleGeometry(280, 64).rotateX(-Math.PI / 2), sea);
  water.position.y = -.45; scene.add(water);
  for (const [dist, h, hex] of [[190, 17, 0x090f38], [150, 10, 0x070b2b]]) {
    const n = 140, P = [], I = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2, y = h * (.35 + .3 * Math.sin(a * 7 + h) + .2 * Math.sin(a * 17) + .25 * Math.sin(a * 3 + 1) ** 2);
      P.push(Math.cos(a) * dist, -1, Math.sin(a) * dist, Math.cos(a) * dist, Math.max(2, y), Math.sin(a) * dist);
      if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setIndex(I); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide })));
  }
  for (let i = 0; i < 150; i++) { const a = rnd() * 6.283; halo(Math.cos(a) * 148, .4 + rnd() * 2.5, Math.sin(a) * 148, 0xffd9a0, 1.1, .9); }
  for (let i = 0; i < 650; i++) {
    const a = rnd() * 6.283, h = .08 + rnd() * .92, r = Math.sqrt(1 - h * h) * 240;
    halo(Math.cos(a) * r, h * 240, Math.sin(a) * r, 0xdfe6ff, .8 + rnd() ** 4 * 2.6, .5 + rnd() * .5);
  }
  add(G.ball, 0xfff2cc, place(-40, 46, -150, 0, 4.2), 1.5); halo(-40, 46, -150, 0xbcc8ff, 34, .5);

  /* island */
  add(new THREE.CylinderGeometry(22, 23.4, .9, 90), 0xe0c28f, place(0, -.47, 0));
  add(G.disc, 0x5b9e55, place(0, .005, -2, 0, 17));
  add(G.disc, 0xe6dac2, place(0, .02, -6.5, 0, 5.4));
  for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283; add(G.box, 0x2f8c86, place(Math.cos(a) * 4.2, .035, -6.5 + Math.sin(a) * 4.2, -a, .5, .012, .34)); }
  const stone = new THREE.CylinderGeometry(1, 1.08, 1, 6);
  const path = (x1, z1, x2, z2, w) => {
    const len = Math.hypot(x2 - x1, z2 - z1), n = Math.ceil(len / .46), dx = (x2 - x1) / len, dz = (z2 - z1) / len;
    for (let i = 0; i <= n; i++) for (let k = 0; k < w; k++) {
      const off = (k - (w - 1) / 2) * .48 + (i % 2) * .2;
      add(stone, [0xd9cbb0, 0xcabb9d, 0xe4d8bf][(rnd() * 3) | 0], place(x1 + dx * i * len / n - dz * off, .03, z1 + dz * i * len / n + dx * off, rnd(), .25, .035 + rnd() * .012, .23));
    }
  };
  path(0, 16, 0, -1.4, 5); path(-4, -5.5, -10.5, 3, 2); path(4, -5.5, 10.5, 3, 2); path(-4.6, -7, -7.4, -6.4, 2); path(4.6, -7, 9.4, -5.6, 2);

  /* plants */
  const leafGeo = (() => {                       // one drooping palm frond with notched edges
    const P = [], n = 9;
    const at = (i, s) => { const u = i / n, w = Math.sin(Math.PI * Math.min(.96, u + .06)) * .34 * (i % 2 ? .72 : 1); return [s * w, Math.sin(u * 2.3) * .55 - u * u * .75 - Math.abs(s) * .07, u * 2.3]; };
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      const a = at(i, 0), b = at(i + 1, 0), c = at(i, s), d = at(i + 1, s);
      P.push(...a, ...c, ...b, ...b, ...c, ...d);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
  })();
  const seg = new THREE.CylinderGeometry(.8, 1, 1, 9);
  function palm(x, z, h) {
    const lean = rnd() * 6.283, n = 9;
    let px = x, pz = z;
    for (let i = 0; i < n; i++) {
      px = x + Math.sin(lean) * (i / n) ** 2 * .9; pz = z + Math.cos(lean) * (i / n) ** 2 * .9;
      add(seg, i % 2 ? 0x8d6038 : 0x6f4a2c, place(px, (i + .5) * h / n, pz, 0, .2 - i * .009, h / n * 1.08, .2 - i * .009));
    }
    for (let i = 0; i < 9; i++) add(leafGeo, [0x3f9e48, 0x59b857, 0x2f8a44][i % 3], place(px, h + (i % 2) * .08, pz, i * .698 + lean, 1.15, 1.1, 1.15 + rnd() * .2, -.1 - (i % 3) * .13));
    for (let i = 0; i < 3; i++) add(G.ball, 0x5b3a1e, place(px + Math.sin(i * 2.1) * .17, h - .14, pz + Math.cos(i * 2.1) * .17, 0, .14));
    solid(x, z, .35);
  }
  [[-16, 6, 4.6], [16, 6, 4.8], [-18, -5, 5.4], [18, -3, 5], [-14, -13, 5.6], [14.5, -12, 4.6], [-6, -17, 5], [8, -17.5, 5.4], [0, -19, 4.4],
    [-7.5, 12, 4.2], [7.8, 12.4, 4.7], [-13, 12, 5], [13.5, 11, 4.3], [-5.5, -11.5, 4.4], [6, -9.5, 4.8], [-19, 1, 4], [19.4, 2.5, 4.2]].forEach(a => palm(...a));
  const free = (x, z, r) => Math.abs(x) > 2 && solids.every(s => Math.hypot(x - s[0], z - s[1]) > s[2] + r) &&
    Object.values(SPOTS).every(s => Math.hypot(x - s.x, z - s.z) > 2.6 + r) && Math.hypot(x, z + 6.5) > 6;
  for (let i = 0, made = 0; i < 400 && made < 55; i++) {
    const x = (rnd() - .5) * 34, z = -2 + (rnd() - .5) * 34;
    if (Math.hypot(x, z + 2) > 16.4 || !free(x, z, .4)) continue;
    made++;
    for (let k = 0; k < 4; k++) add(G.low, [0x35874a, 0x479c50, 0x2c7342][k % 3], place(x + (rnd() - .5) * .8, .17 + rnd() * .14, z + (rnd() - .5) * .8, rnd() * 6, .34 + rnd() * .2));
    for (let k = 0; k < 5; k++) add(G.low, [0xff86b6, 0xffd25a, 0xffffff][(rnd() * 3) | 0], place(x + (rnd() - .5) * 1, .38 + rnd() * .22, z + (rnd() - .5) * 1, 0, .055));
  }
  const blade = new THREE.ConeGeometry(.035, 1, 4).translate(0, .5, 0);
  for (let i = 0; i < 1500; i += 5) {
    const x = (rnd() - .5) * 34, z = -2 + (rnd() - .5) * 34;
    if (Math.hypot(x, z + 2) > 16.7 || Math.abs(x) < 1.6 || Math.hypot(x, z + 6.5) < 5.6) continue;
    for (let k = 0; k < 5; k++) add(blade, k % 2 ? 0x6fb95c : 0x4f9a4c, place(x + (rnd() - .5) * .3, 0, z + (rnd() - .5) * .3, rnd() * 6, 1, .18 + rnd() * .2, 1, (rnd() - .5) * .7, (rnd() - .5) * .7));
  }

  /* lamps, string lights, bunting, balloon arch */
  function lamp(x, z) {
    add(G.cyl, 0x1d2540, place(x, 0, z, 0, .13, .12)); add(G.cyl, 0x2b3558, place(x, 0, z, 0, .045, 2.3));
    add(G.ball, 0xffe9bd, place(x, 2.45, z, 0, .17), 1.7); halo(x, 2.45, z, 0xffc56e, 1.7, .55); solid(x, z, .2);
  }
  [[-2, 13], [2, 13], [-6, 1], [6, 1], [-13, 1], [13, 0], [-7, -13], [8, -13], [-12, 8], [12.5, 7]].forEach(a => lamp(...a));
  const flag = new THREE.ConeGeometry(.14, .3, 3).rotateX(Math.PI);
  function wire(a, b, sag, flags) {
    const n = Math.ceil(a.distanceTo(b) / .42);
    for (let i = 0; i <= n; i++) {
      const p = a.clone().lerp(b, i / n); p.y -= Math.sin(i / n * Math.PI) * sag;
      if (flags) add(flag, PALETTE[i % 6], place(p.x, p.y - .14, p.z, Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2, 1, 1, .1));
      else { add(G.ball, 0xfff0cc, place(p.x, p.y, p.z, 0, .042), 2); halo(p.x, p.y, p.z, 0xffcf80, .42, .45); }
    }
  }
  const poles = [-3.1, 3.1].map(x => [8.2, 3.4, -.8].map(z => { add(G.cyl, 0xf1e6d0, place(x, 0, z, 0, .055, 3)); add(G.ball, 0xd9a441, place(x, 3.05, z, 0, .09)); solid(x, z, .2); return V(x, 3, z); }));
  poles.forEach(p => { wire(p[0], p[1], .45); wire(p[1], p[2], .45); });
  wire(poles[0][2], poles[1][2], .6); wire(poles[0][1], poles[1][1], .5, true); wire(poles[0][0], poles[1][0], .5, true);
  for (const s of [-1, 1]) { wire(V(0, 7.4, -8.6), V(s * 9, 3.2, -1), 1.1); wire(V(0, 7.4, -8.6), V(s * 11, 3.4, -11), 1.1, true); add(G.cyl, 0xf1e6d0, place(s * 9, 0, -1, 0, .06, 3.2)); add(G.cyl, 0xf1e6d0, place(s * 11, 0, -11, 0, .06, 3.4)); solid(s * 9, -1, .2); }
  const arch = group(scene, () => { for (let i = 0; i <= 40; i++) {
    const a = i / 40 * Math.PI, x = Math.cos(a) * 2.5, y = .9 + Math.sin(a) * 2.6;
    add(G.ball, PALETTE[i % 5], place(x, y, 10 + (i % 2) * .16, 0, .27));
    add(G.ball, PALETTE[(i + 2) % 5], place(x * 1.1, y + Math.sin(a) * .14, 9.86, 0, .19));
    if (i % 3 === 0) { add(G.ball, 0xfff0cc, place(x * .93, y - .06, 10.3, 0, .05), 2); halo(x * .93, y - .06, 10.3, 0xffcf80, .5, .5); }
  }
  for (const s of [-1, 1]) { add(G.cyl, 0xf1e6d0, place(s * 2.5, 0, 10, 0, .1, 1)); solid(s * 2.5, 10, .4); } });

  /* clock tower */
  add(G.box, 0x1f5a57, place(0, .3, -8.6, 0, 2.9, .6, 2.9)); add(G.box, 0xd9a441, place(0, .62, -8.6, 0, 3, .08, 3));
  add(new THREE.CylinderGeometry(1.05, 1.4, 3.6, 4).rotateY(Math.PI / 4), 0xf1ebde, place(0, 2.45, -8.6));
  add(G.box, 0x1f5a57, place(0, 4.28, -8.6, 0, 2.05, .18, 2.05)); add(G.box, 0xd9a441, place(0, 4.45, -8.6, 0, 2.3, .16, 2.3));
  add(G.box, 0xf6f1e6, place(0, 5.32, -8.6, 0, 1.75, 1.6, 1.75)); add(G.box, 0xd9a441, place(0, 6.2, -8.6, 0, 2.1, .16, 2.1));
  add(new THREE.ConeGeometry(1.45, 1.35, 4).rotateY(Math.PI / 4), 0x22726b, place(0, 6.95, -8.6));
  add(G.cyl, 0xd9a441, place(0, 7.5, -8.6, 0, .04, .7)); add(G.ball, 0xffdc82, place(0, 8.25, -8.6, 0, .14), 2); halo(0, 8.25, -8.6, 0xffd27a, 1.6, .7);
  add(G.box, 0x6a3f24, place(0, 1.25, -7.42, 0, .62, 1.2, .1, -.09)); add(G.ball, 0x6a3f24, place(0, 1.85, -7.47, 0, .31, .31, .06));
  for (let i = 0; i < 24; i++) { const x = -1.1 + (i % 12) * .2, y = i < 12 ? 4.6 : 6.33; add(G.ball, 0xfff0cc, place(x, y, -7.44, 0, .035), 2); }
  const face = canvasTex(256, 256, g => {
    g.fillStyle = '#d9a441'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
    g.fillStyle = '#fff8e6'; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill();
    g.fillStyle = '#2b2b33'; g.font = 'bold 26px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 6 * Math.PI; g.fillText(i, 128 + Math.sin(a) * 90, 128 - Math.cos(a) * 90); }
  });
  const faceMesh = new THREE.Mesh(new THREE.CircleGeometry(.68, 40), new THREE.MeshBasicMaterial({ map: face, color: 0xdddddd }));
  faceMesh.position.set(0, 5.32, -7.71); scene.add(faceMesh);
  const hands = [[.3, .075], [.48, .045]].map(([len, w]) => {
    const h = new THREE.Mesh(new THREE.BoxGeometry(w, len, .03).translate(0, len / 2 - .04, 0), new THREE.MeshBasicMaterial({ color: 0x23232c }));
    h.position.set(0, 5.32, -7.68); scene.add(h); return h;
  });
  solid(0, -8.6, 1.9);

  /* huts, tea stall, rocks */
  function hut(x, z, ry, wall, roof) {
    const M = place(x, 0, z, ry), put = (g, hex, m, glow) => add(g, hex, M.clone().multiply(m), glow);
    put(G.box, 0x8a5a32, place(0, .12, .25, 0, 3, .24, 2.9));
    put(G.box, wall, place(0, 1.2, 0, 0, 2.4, 2, 2));
    for (const s of [-1, 1]) {
      put(G.box, roof, place(0, 2.62, s * .68, 0, 2.95, .14, 1.62, s * .46));
      for (let i = 0; i < 9; i++) put(G.box, 0xdfeae6, place(-1.36 + i * .34, 2.7, s * .68, 0, .05, .06, 1.62, s * .46));
      put(G.cyl, 0xf1e6d0, place(s * 1.35, 0, 1.55, 0, .06, 2.2));
    }
    put(G.box, 0xdcd6cf, place(-.55, .95, 1.02, 0, .62, 1.45, .05));
    put(G.box, 0xffd78a, place(.55, 1.35, 1.02, 0, .62, .6, .04), 1.35);
    put(G.box, 0x6a4628, place(.55, 1.35, 1.05, 0, .04, .62, .02)); put(G.box, 0x6a4628, place(.55, 1.35, 1.05, 0, .64, .04, .02));
    put(G.box, 0x7a4b28, place(.55, .97, 1.1, 0, .72, .14, .16));
    for (let i = 0; i < 5; i++) put(G.low, PALETTE[i], place(.3 + i * .125, 1.1, 1.12, 0, .075));
    const p = V(.55, 1.35, 1.3).applyMatrix4(M); halo(p.x, p.y, p.z, 0xffb65c, 1.8, .35);
    solid(x, z, 1.8);
  }
  hut(-14.5, -3, 1.1, 0xe9dcae, 0x23766f); hut(13, -10.5, -.6, 0x8fc7cf, 0xc94b4b);
  (() => {
    const x = 4.6, z = -13;
    add(G.box, 0x2c8d96, place(x, .55, z, 0, 2.4, 1.1, .9)); add(G.box, 0xf1e6d0, place(x, 1.13, z, 0, 2.6, .08, 1.05));
    for (const s of [-1, 1]) add(G.cyl, 0xf1e6d0, place(x + s * 1.15, 0, z + .4, 0, .05, 2.5));
    for (let i = 0; i < 10; i++) add(G.box, i % 2 ? 0xfff6ea : 0xd9434f, place(x - 1.17 + i * .26, 2.55, z + .25, 0, .26, .07, 1.2, .35));
    add(G.ball, 0xb9793a, place(x - .6, 1.34, z, 0, .2, .18, .2)); add(G.cyl, 0xb9793a, place(x - .38, 1.3, z, 0, .035, .2, .035, 0, -.9));
    for (let i = 0; i < 5; i++) add(G.cyl, [0xfff6ea, 0x6a3f24][i % 2], place(x + .1 + i * .2, 1.17, z + .15, 0, .07, .13));
    for (let i = 0; i < 4; i++) add(G.cyl, PALETTE[i], place(x - .75 + i * .5, 1.75, z - .35, 0, .12, .3));
    add(G.box, 0x7a4b28, place(x, 1.7, z - .38, 0, 2.3, .07, .3));
    halo(x, 2.1, z + .6, 0xffc06a, 2.4, .35); solid(x, z, 1.4);
  })();
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * 6.283 + rnd() * .2, r = 21 + rnd() * 2.2;
    if (Math.sin(a) > .55) continue;
    add(G.low, i % 2 ? 0x6b7089 : 0x555a73, place(Math.cos(a) * r, .02, Math.sin(a) * r, rnd() * 6, .5 + rnd() * .8, .35 + rnd() * .5, .5 + rnd() * .6));
  }

  /* places to visit */
  const S = SPOTS;
  // letter table
  add(G.cyl, 0x6b4428, place(S.desk.x, 0, S.desk.z, 0, .09, .72)); add(G.cyl, 0x9a663a, place(S.desk.x, .72, S.desk.z, 0, .62, .08));
  add(G.box, 0xfff1d6, place(S.desk.x, .83, S.desk.z, .3, .55, .05, .38)); add(G.ball, 0xd9304a, place(S.desk.x, .87, S.desk.z, 0, .07, .03, .07));
  halo(S.desk.x, 1.2, S.desk.z, 0xff8fbd, 1.4, .45); solid(S.desk.x, S.desk.z, .65);
  // balloon pad
  add(G.cyl, 0xd9c29a, place(S.balloon.x, 0, S.balloon.z, 0, 2.1, .1)); add(G.cyl, 0x249a8e, place(S.balloon.x, 0, S.balloon.z, 0, 1.55, .13));
  add(G.cyl, 0xf6f0e4, place(S.balloon.x, 0, S.balloon.z, 0, 1.25, .15));
  for (let i = 0; i < 10; i++) { const a = i * .628, x = S.balloon.x + Math.cos(a) * 1.82, z = S.balloon.z + Math.sin(a) * 1.82; add(G.cyl, 0xfff0cc, place(x, .1, z, 0, .09, .2), 1.6); halo(x, .28, z, 0xffcf80, .7, .5); }
  // dance floor with disco ball
  for (let i = 0; i < 36; i++) add(G.box, PALETTE[(i + (i / 6 | 0)) % 4], place(S.dance.x - 1.5 + (i % 6) * .6, .05, S.dance.z - 1.5 + (i / 6 | 0) * .6, 0, .56, .06, .56), .45);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(G.cyl, 0xdfe4ee, place(S.dance.x + sx * 1.95, 0, S.dance.z + sz * 1.95, 0, .05, 3.2));
  for (const s of [-1, 1]) { add(G.box, 0xdfe4ee, place(S.dance.x, 3.2, S.dance.z + s * 1.95, 0, 3.95, .06, .06)); add(G.box, 0xdfe4ee, place(S.dance.x + s * 1.95, 3.2, S.dance.z, 0, .06, .06, 3.95)); add(G.box, 0x1b1d2c, place(S.dance.x + s * 1.6, .55, S.dance.z - 2.3, 0, .7, 1.1, .5)); add(G.ball, 0x777f99, place(S.dance.x + s * 1.6, .72, S.dance.z - 2.04, 0, .22, .22, .04)); }
  add(new THREE.IcosahedronGeometry(1, 2), 0xcfd8ff, place(S.dance.x, 2.85, S.dance.z - 1.9, 0, .3), .9); halo(S.dance.x, 2.85, S.dance.z - 1.9, 0xaebcff, 1.8, .5);
  // 2027 photo booth
  for (let i = 0; i < 12; i++) add(G.box, i % 2 ? 0xc9557f : 0xe47c9f, place(S.booth.x - 1.65 + i * .3, 1.6, S.booth.z - 1.2, 0, .29, 3, .1 + (i % 2) * .05));
  for (const s of [-1, 1]) { add(G.box, 0xd9a441, place(S.booth.x + s * 1.9, 1.6, S.booth.z - 1.2, 0, .14, 3.2, .2)); for (let i = 0; i < 9; i++) add(G.ball, PALETTE[(i + (s > 0 ? 2 : 0)) % 5], place(S.booth.x + s * 1.82 + Math.sin(i * 2) * .12, .25 + i * .34, S.booth.z - .95, 0, .24)); }
  add(G.box, 0xd9a441, place(S.booth.x, 3.2, S.booth.z - 1.2, 0, 3.95, .14, .2));
  add(G.box, 0xf1e6d0, place(S.booth.x, .48, S.booth.z - .6, 0, 1.9, .1, .45)); for (const s of [-1, 1]) add(G.box, 0x1f6e68, place(S.booth.x + s * .7, .22, S.booth.z - .6, 0, .12, .45, .35));
  for (let i = 0; i < 12; i++) { const x = S.booth.x - 1.7 + i * .31; add(G.ball, 0xfff0cc, place(x, 3.33, S.booth.z - 1.1, 0, .045), 2); halo(x, 3.33, S.booth.z - 1.1, 0xffcf80, .4, .5); }
  const year = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(480, 200, g => { g.font = 'bold 150px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ffcf6a'; g.shadowBlur = 18; g.fillStyle = '#fff6e0'; g.fillText('2027', 240, 105); }) }));
  year.position.set(S.booth.x, 2.3, S.booth.z - 1.05); scene.add(year);
  solid(S.booth.x, S.booth.z - 1.3, 1.5);
  // wish board
  for (const s of [-1, 1]) add(G.cyl, 0x6b4428, place(S.board.x + s * .95, 0, S.board.z, 0, .07, 2.3));
  add(G.box, 0x8a5a32, place(S.board.x, 1.5, S.board.z, 0, 2.1, 1.35, .1)); add(G.box, 0xc94b4b, place(S.board.x, 2.3, S.board.z + .08, 0, 2.3, .1, .45, .25));
  for (let i = 0; i < 8; i++) { const x = S.board.x - .9 + i * .257; add(G.ball, 0xfff0cc, place(x, 2.22, S.board.z + .3, 0, .035), 2); halo(x, 2.22, S.board.z + .3, 0xffcf80, .35, .5); }
  solid(S.board.x - .6, S.board.z, .45); solid(S.board.x + .6, S.board.z, .45);
  const boardTex = canvasTex(640, 390, () => {});
  const board = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.16), new THREE.MeshBasicMaterial({ map: boardTex, color: 0xaaaaaa, fog: false }));
  board.position.set(S.board.x, 1.5, S.board.z + .057); scene.add(board);
  const setWish = text => {
    const g = boardTex.image.getContext('2d');
    g.fillStyle = '#fff5de'; g.fillRect(0, 0, 640, 390);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#b3304d'; g.font = 'bold 44px Georgia, serif'; g.fillText('★ New Year Wish ★', 320, 50);
    g.fillStyle = '#3a2410';
    let size = 56, lines;
    do {
      g.font = `bold ${size}px Georgia, serif`; lines = [''];
      for (const word of String(text).split(/\s+/)) {
        const t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + word : word;
        if (g.measureText(t).width > 580 && lines[lines.length - 1]) lines.push(word); else lines[lines.length - 1] = t;
      }
      size -= 3;
    } while (lines.length * size * 1.3 > 270 && size > 18);
    lines.forEach((l, i) => g.fillText(l, 320, 230 + (i - (lines.length - 1) / 2) * size * 1.35, 600));
    boardTex.needsUpdate = true;
  };
  // campfire corner, using the supplied camping pack
  const loader = new GLTFLoader();
  const prop = (name, x, z, ry, s, lift = 0) => {
    const bytes = Uint8Array.from(atob(PROPS[name]), c => c.charCodeAt(0));
    loader.parse(bytes.buffer, '', gltf => {
      const o = gltf.scene; o.scale.setScalar(s); o.rotation.y = ry;
      o.updateMatrixWorld(true);
      o.position.set(x, -new THREE.Box3().setFromObject(o).min.y + lift, z);
      o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } });
      scene.add(o);
    });
  };
  const F = S.fire;
  prop('Campfire', F.x, F.z - 1.4, 0, 1.1); prop('Log', F.x, F.z + .05, Math.PI / 2, 1.05); prop('Log', F.x - 1.7, F.z - 1.4, 0, 1);
  prop('Tent', F.x - 4.4, F.z - 3, .8, 1.9); solid(F.x, F.z - 1.4, .85); solid(F.x - 4.4, F.z - 3, 1.9);
  halo(F.x, .7, F.z - 1.4, 0xff8a2a, 3.6, .55);
  const fireLight = new THREE.PointLight(0xff8a35, 14, 11, 1.6); fireLight.position.set(F.x, 1.1, F.z - 1.4); scene.add(fireLight);

  bake(scene);
  return { arch, solids, halos, hands, setWish, fireLight, sea, fire: { x: F.x, z: F.z - 1.4 } };
}
