// Original chibi couple, built from simple shapes, with walk / hold hands / wave / sit / dance.
import * as THREE from 'three';

const mats = new Map();
const mat = (hex, rough = .75) => {
  const k = hex + '_' + rough;
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: hex, roughness: rough, emissive: new THREE.Color(hex).multiplyScalar(.09) }));
  return mats.get(k);
};
function part(parent, geo, hex, x, y, z, sx = 1, sy = sx, sz = sx) {
  const m = new THREE.Mesh(geo, mat(hex));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true;
  parent.add(m); return m;
}
const ball = new THREE.SphereGeometry(1, 20, 16);
const cap = new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * .5);
const limb = (r, len) => new THREE.CapsuleGeometry(r, len, 4, 10).translate(0, -len / 2, 0);
const joint = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

export function chibi(o) {
  const root = new THREE.Group(), body = joint(root, 0, 0, 0);
  const legs = [-1, 1].map(s => {
    const hip = joint(body, s * .11, .46, 0);
    part(hip, limb(.085, .16), o.pants, 0, 0, 0);
    const knee = joint(hip, 0, -.19, 0);
    part(knee, limb(.078, .14), o.pants, 0, 0, 0);
    part(knee, ball, o.boot, 0, -.22, .04, .105, .085, .14);
    return { hip, knee };
  });
  part(body, new THREE.CylinderGeometry(.17, .25, .38, 18), o.coat, 0, .64, 0);
  part(body, ball, o.coat, 0, .81, 0, .185, .1, .16);
  part(body, ball, o.shirt, 0, .72, .15, .085, .16, .075);
  for (let i = 0; i < 3; i++) part(body, ball, o.trim, .055, .72 - i * .09, .205 + i * .012, .018);
  part(body, new THREE.TorusGeometry(.13, .055, 10, 24).rotateX(Math.PI / 2), o.scarf, 0, .86, 0);
  part(body, new THREE.BoxGeometry(.09, .24, .05), o.scarf, .07, .74, .19).rotation.z = .12;
  const arms = [-1, 1].map(s => {
    const sh = joint(body, s * .22, .8, 0);
    part(sh, limb(.068, .24), o.coat, 0, 0, 0);
    part(sh, ball, o.skin, 0, -.33, 0, .062);
    return sh;
  });
  const head = joint(body, 0, 1.14, 0);
  part(head, ball, o.skin, 0, 0, 0, .29, .275, .27);
  for (const s of [-1, 1]) {
    part(head, ball, o.skin, s * .285, -.02, 0, .045, .06, .035);
    part(head, ball, 0x2a1a16, s * .1, -.015, .252, .038, .052, .022);
    part(head, ball, 0xffffff, s * .1 + .014, .006, .272, .012);
    part(head, ball, o.hair, s * .1, .065, .258, .05, .011, .012).rotation.z = -s * .12;
    part(head, ball, 0xf08a80, s * .17, -.085, .212, .045, .027, .02);
  }
  part(head, ball, o.skin, 0, -.055, .268, .022);
  part(head, new THREE.TorusGeometry(.042, .009, 8, 16, Math.PI), 0x8a3b32, 0, -.11, .252).rotation.z = Math.PI;
  // hair: cap tipped back, plus tufts
  part(head, cap, o.hair, 0, .02, -.015, .312, .3, .305).rotation.x = -.42;
  if (o.girl) {
    part(head, ball, o.hair, 0, -.12, -.13, .29, .31, .17);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) part(head, ball, o.hair, s * (.25 + (i % 2) * .03), -.02 - i * .09, .06 - i * .02, .085);
    for (let i = 0; i < 5; i++) part(head, ball, o.hair, -.18 + i * .085, .17 - Math.abs(i - 1.5) * .018, .21, .075, .055, .055);
    part(head, cap, o.hat, 0, .1, -.02, .325, .29, .315).rotation.x = -.16;
    part(head, new THREE.TorusGeometry(.305, .045, 10, 32).rotateX(Math.PI / 2), o.hat, 0, .115, -.02).rotation.x = -.16;
    part(head, new THREE.IcosahedronGeometry(1, 2), o.pom, 0, .44, -.09, .1);
  } else {
    let i = 0;
    for (let ring = 0; ring < 3; ring++) for (let k = 0; k < 9 - ring * 2; k++, i++) {
      const a = k / (9 - ring * 2) * Math.PI * 2 + ring * .4, r = .24 - ring * .085;
      part(head, ball, o.hair, Math.sin(a) * r, .2 + ring * .065 - Math.max(0, -Math.cos(a)) * .03, Math.cos(a) * r - .03, .095 - ring * .008);
    }
  }
  return { root, body, legs, arms, head, phase: 0 };
}

// mode: stand | sit | dance. holdSide: which arm reaches to the partner (0 = left, 1 = right, -1 = none)
export function animate(c, dt, t, { walk = 0, mode = 'stand', holdSide = -1, wave = 0 }) {
  c.phase += dt * 9 * walk;
  const s = Math.sin(c.phase) * walk;
  c.body.position.y = Math.abs(Math.cos(c.phase)) * .035 * walk + Math.sin(t * 2.2) * .006;
  c.body.rotation.z = 0;
  c.legs.forEach((l, i) => {
    const d = i ? -1 : 1;
    l.hip.rotation.x = s * d * .7;
    l.knee.rotation.x = Math.max(0, -s * d) * .7;
  });
  c.arms.forEach((a, i) => {
    const side = i ? 1 : -1;
    a.rotation.set(-s * side * .6, 0, side * .16);
    if (i === holdSide) a.rotation.set(0, 0, side * .28);
  });
  c.head.rotation.set(Math.sin(t * 1.3) * .03, 0, Math.sin(t * .9) * .025);
  if (mode === 'sit') {
    c.body.position.y = 0;
    c.legs.forEach(l => { l.hip.rotation.x = -1.45; l.knee.rotation.x = 1.35; });
    c.arms.forEach((a, i) => { a.rotation.set(-.6, 0, (i ? 1 : -1) * (i === holdSide ? .3 : .1)); });
    c.head.rotation.z = holdSide === 0 ? .14 : -.14;
  } else if (mode === 'dance') {
    c.body.position.y = Math.abs(Math.sin(t * 4)) * .08;
    c.body.rotation.z = Math.sin(t * 4) * .09;
    c.arms.forEach((a, i) => a.rotation.set(-1.25 + Math.sin(t * 4 + i) * .15, 0, (i ? -1 : 1) * .25));
    c.legs.forEach((l, i) => { l.hip.rotation.x = Math.sin(t * 4 + i * Math.PI) * .25; });
  }
  if (wave > 0) c.arms[1].rotation.set(0, 0, 2.5 + Math.sin(t * 11) * .3);
}
