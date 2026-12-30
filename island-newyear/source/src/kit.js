// Small building kit: static parts are merged into two meshes so phones draw them fast.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
let lit = [], bright = [];
// parts added inside build() become their own group, so they can be hidden
export function group(scene, build) {
  const keep = [lit, bright]; lit = []; bright = [];
  build();
  const g = new THREE.Group(); bake(g); scene.add(g);
  [lit, bright] = keep; return g;
}
const col = new THREE.Color();
export function place(x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) {
  return new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(sx, sy, sz));
}
export function add(geo, hex, m, glow = 0) {
  const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(m);
  g.deleteAttribute('uv');
  col.set(hex); if (glow) col.multiplyScalar(glow);
  const n = g.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.toArray(c, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  (glow ? bright : lit).push(g);
}
export function bake(scene) {
  const a = new THREE.Mesh(mergeGeometries(lit), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, side: THREE.DoubleSide }));
  a.castShadow = a.receiveShadow = true;
  const b = new THREE.Mesh(mergeGeometries(bright), new THREE.MeshBasicMaterial({ vertexColors: true }));
  scene.add(a, b);
}
export const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  ball: new THREE.SphereGeometry(1, 16, 12),
  low: new THREE.IcosahedronGeometry(1, 1),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 14).translate(0, .5, 0),
  cone: new THREE.ConeGeometry(1, 1, 16).translate(0, .5, 0),
  disc: new THREE.CircleGeometry(1, 72).rotateX(-Math.PI / 2),
};
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
export const haloTex = canvasTex(64, 64, g => {
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
});

// glowing points: stars, lamp halos, sparks. Each has its own colour and size.
export class Glows {
  constructor(scene, max) {
    this.max = max; this.n = 0;
    this.geo = new THREE.BufferGeometry();
    for (const [name, size] of [['position', 3], ['color', 3], ['size', 1]])
      this.geo.setAttribute(name, new THREE.BufferAttribute(new Float32Array(max * size), size).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: haloTex }, h: { value: 500 } },
      vertexShader: `attribute float size; attribute vec3 color; uniform float h; varying vec3 c;
        void main(){ c = color; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p;
          gl_PointSize = clamp(size*h/-p.z, 1.5, 160.); }`,
      fragmentShader: `uniform sampler2D map; varying vec3 c;
        void main(){ gl_FragColor = vec4(c*texture2D(map, gl_PointCoord).a, 1.); }`,
      blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }
  clear() { this.n = 0; }
  push(x, y, z, r, g, b, size) {
    if (this.n >= this.max) return;
    const i = this.n++, a = this.geo.attributes;
    a.position.array.set([x, y, z], i * 3); a.color.array.set([r, g, b], i * 3); a.size.array[i] = size;
  }
  done() { this.geo.setDrawRange(0, this.n); for (const k in this.geo.attributes) this.geo.attributes[k].needsUpdate = true; }
}
