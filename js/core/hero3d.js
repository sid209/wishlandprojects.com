/* ===== hero3d.js (v6) - real 3D objects (Three.js r128, bundled in js/vendor) =====
   Style follows the reference art: kawaii animals / cartoon tree / line-art rings = toon shading + ink outline,
   cake and rose bouquet = soft realistic materials.
   ONE shared WebGL renderer draws every 3D view and copies the result into a small 2D canvas per view,
   so Home can show many 3D cards without hitting the browser's WebGL-context limit.
   Public: W.hero3d.upgrade(sceneEl, ctx)  - swap flat art inside a wish scene
           W.hero3d.cards(rootEl)          - turn every [data-h3d="kind"] element into a 3D view
           W.hero3d.attach(host, kind, o)  - low level
   Falls back to the SVG silently when WebGL / Three.js is missing, in performance mode, or on error. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var glOK = null, R = null, RS = 960, failed = false, views = [], raf = 0, envTex = null, grad = null;

  function supported() {
    if (failed || !window.THREE) return false;
    var app = document.getElementById('app'); if (app && app.classList.contains('perf')) return false;
    if (glOK == null) { try { var c = document.createElement('canvas'), x = c.getContext('webgl2') || c.getContext('webgl'); glOK = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } catch (e) { glOK = false; } }
    return glOK;
  }

  /* ---------- tiny helpers ---------- */
  function glow(T, hex) {
    var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, hex); g.addColorStop(1, 'rgba(255,160,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return new T.CanvasTexture(c);
  }
  function shadowTex(T, rgb, al) {
    al = al || .62;
    var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(' + rgb + ',' + al + ')'); g.addColorStop(.72, 'rgba(' + rgb + ',' + al * .8 + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
  }
  function dot(T) { var c = document.createElement('canvas'); c.width = c.height = 32; var x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new T.CanvasTexture(c); }
  function sparkTex(T) {
    var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d'); x.translate(32, 32); x.fillStyle = '#fff';
    x.beginPath(); for (var i = 0; i < 8; i++) { var r = i % 2 ? 5 : 30, a = i * Math.PI / 4 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill();
    var g = x.createRadialGradient(0, 0, 0, 0, 0, 16); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-32, -32, 64, 64);
    return new T.CanvasTexture(c);
  }
  function gradMap(T) {
    if (grad) return grad; grad = new T.DataTexture(new Uint8Array([140, 200, 255]), 3, 1, T.LuminanceFormat);
    grad.minFilter = grad.magFilter = T.NearestFilter; grad.generateMipmaps = false; grad.needsUpdate = true; return grad;
  }
  function TM(T, c, o) { o = o || {}; return new T.MeshToonMaterial({ color: c, gradientMap: gradMap(T), emissive: o.e || 0, emissiveIntensity: o.ei == null ? 1 : o.ei }); }
  function SM(T, c, o) { o = o || {}; return new T.MeshStandardMaterial({ color: c, roughness: o.r == null ? .55 : o.r, metalness: o.m || 0, envMapIntensity: o.env == null ? .35 : o.env, side: o.ds ? T.DoubleSide : T.FrontSide, emissive: o.e || 0, emissiveIntensity: o.ei || 1 }); }
  function shade(c, k) { var r = (c >> 16 & 255) * k, g = (c >> 8 & 255) * k, b = (c & 255) * k; return (Math.min(255, r) << 16) | (Math.min(255, g) << 8) | Math.min(255, b); }

  /* ink outline = inverted hull with welded normals (no gaps at hard edges) */
  var INK = new Float32Array([.23, .13, .2]);
  function hull(T, geo, th) {
    var g = geo.clone(), p = g.attributes.position, n = g.attributes.normal; if (!n) { g.computeVertexNormals(); n = g.attributes.normal; }
    var map = {}, keys = new Array(p.count), i, k, v;
    for (i = 0; i < p.count; i++) { k = Math.round(p.getX(i) * 400) + ',' + Math.round(p.getY(i) * 400) + ',' + Math.round(p.getZ(i) * 400); keys[i] = k; v = map[k] || (map[k] = [0, 0, 0]); v[0] += n.getX(i); v[1] += n.getY(i); v[2] += n.getZ(i); }
    var nn = new Float32Array(p.count * 3);
    for (i = 0; i < p.count; i++) { v = map[keys[i]]; var l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) || 1; nn[i * 3] = v[0] / l; nn[i * 3 + 1] = v[1] / l; nn[i * 3 + 2] = v[2] / l; }
    g.setAttribute('normal', new T.BufferAttribute(nn, 3));
    var m = new T.ShaderMaterial({ uniforms: { th: { value: th } }, side: T.BackSide,
      vertexShader: 'uniform float th;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*th,1.0);}',
      fragmentShader: 'void main(){gl_FragColor=vec4(.23,.13,.2,1.0);}' });
    var h = new T.Mesh(g, m); h.userData.hull = 1; return h;
  }
  function mk(T, geo, mat, th) { var m = new T.Mesh(geo, mat); if (th) m.add(hull(T, geo, th)); return m; }
  function sph(T, r, seg) { return new T.SphereGeometry(r, seg || 28, Math.round((seg || 28) * .72)); }
  /* ellipsoid added to group g */
  function E(T, g, r, mat, x, y, z, sx, sy, sz, th, seg) { var m = mk(T, sph(T, r, seg), mat, th); m.position.set(x, y, z); m.scale.set(sx || 1, sy || 1, sz || 1); g.add(m); return m; }
  function flame(T, parent, x, y, z, s) {
    var spr = new T.Sprite(new T.SpriteMaterial({ map: glow(T, 'rgba(255,190,60,.95)'), blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
    spr.position.set(x, y, z); spr.scale.set(s, s * 1.5, 1); parent.add(spr);
    var core = new T.Mesh(new T.SphereGeometry(s * .13, 12, 12), new T.MeshBasicMaterial({ color: 0xfff2b0 })); core.scale.set(1, 1.6, 1); core.position.set(x, y, z); parent.add(core);
    return function (t, k) { var f = 1 + Math.sin(t * 9 + k) * .08 + Math.sin(t * 17 + k * 2) * .05; spr.scale.set(s * f, s * 1.5 * f, 1); core.scale.set(f, 1.6 * f, f); };
  }
  function arc(T, r, tube, len) { return new T.TorusGeometry(r, tube, 8, 16, len || Math.PI); }

  var B = {};

  /* ================= KAWAII ANIMALS (toon + outline) ================= */
  function hz(x, y) { var a = x / 1.2, b = y - 1.6, v = 1 - a * a - b * b; return 1.02 * Math.sqrt(Math.max(0, v)); }
  function animal(T, k) {
    var C = {
      panda: { skin: 0xffffff, dark: 0x2c2b33, belly: 0xffffff, muz: 0xffffff, pad: 0xf6a5b4 },
      rabbit: { skin: 0xabadb6, belly: 0xffffff, muz: 0xffffff, pad: 0x4b4b57, inner: 0xf7aabd },
      bear: { skin: 0xcf9461, belly: 0xf3cca4, muz: 0xf3cca4, pad: 0xf6a5b4, inner: 0xf3cca4 },
      cat: { skin: 0xaaadb4, belly: 0xffffff, muz: 0xffffff, pad: 0xf6a5b4, inner: 0xf7aabd, stripe: 0x585b66 },
      dog: { skin: 0xdfab6e, belly: 0xfff1da, muz: 0xfff1da, pad: 0xf6a5b4, dark: 0x8d5b35 }
    }[k];
    var g = new T.Group(), skin = TM(T, C.skin), belly = TM(T, C.belly), muz = TM(T, C.muz), ink = new T.MeshBasicMaterial({ color: 0x2a1822 }), white = new T.MeshBasicMaterial({ color: 0xffffff });
    var pink = TM(T, 0xff9fb8), padM = TM(T, C.pad), dark = TM(T, C.dark || 0x333333), inner = TM(T, C.inner || 0xf7aabd), eyes = [], tk = [];
    var th = .04;
    /* body, belly, legs, arms */
    E(T, g, .85, skin, 0, .3, 0, .92, 1.08, .84, th);
    E(T, g, .55, belly, 0, .22, .62, .98, 1.05, .3, 0, 20);
    var legM = k === 'panda' ? dark : skin;
    [-1, 1].forEach(function (s) {
      var foot = E(T, g, .36, legM, s * .5, -.58, .3, 1.1, .74, 1.25, th); foot.rotation.y = s * .12;
      E(T, foot, .16, k === 'rabbit' ? padM : padM, 0, -.02, .5, 1.25, .8, .55, 0, 14);
    });
    var armM = k === 'panda' ? dark : skin, arms = [];
    [-1, 1].forEach(function (s) {
      var a = new T.Group(); a.position.set(s * .86, .62, .12); g.add(a);
      var m = E(T, a, .27, armM, 0, -.28, 0, .82, 1.3, .82, th); arms.push({ a: a, s: s });
      if (k === 'panda') E(T, a, .11, padM, 0, -.52, .17, 1.2, .8, .5, 0, 12);
      a.rotation.z = s * (k === 'panda' ? -2.45 : -.28);
    });
    /* head */
    var head = E(T, g, 1, skin, 0, 1.6, 0, 1.2, 1, 1.02, .05, 40);
    function onHead(o, x, y, dz, tilt) { o.position.set(x, y, hz(x, y) + dz); o.rotation.y = Math.asin(Math.max(-.9, Math.min(.9, x / 1.25))) * .9; o.rotation.x = -(y - 1.6) * (tilt == null ? .5 : tilt); g.add(o); return o; }
    /* ears */
    if (k === 'panda' || k === 'bear') {
      var earM = k === 'panda' ? dark : skin;
      [-1, 1].forEach(function (s) { var e = E(T, g, .4, earM, s * .86, 2.46, -.1, 1, 1, .7, th); E(T, e, .22, k === 'panda' ? padM : inner, 0, 0, .2, 1, 1, .45, 0, 14); tk.push(function (t) { e.rotation.z = Math.sin(t * 1.6 + s) * .06; }); });
    }
    if (k === 'rabbit') {
      [-1, 1].forEach(function (s) { var e = new T.Group(); e.position.set(s * .6, 2.45, 0); e.rotation.z = -s * .2; g.add(e); E(T, e, .4, skin, 0, .85, 0, .6, 2.05, .3, th); E(T, e, .3, inner, 0, .8, .1, .48, 1.7, .2, 0, 20); tk.push(function (t) { e.rotation.z = -s * .2 + Math.sin(t * 2 + s) * .05; }); });
    }
    if (k === 'cat') {
      [-1, 1].forEach(function (s) { var cg = new T.ConeGeometry(.52, .95, 4, 1); var e = mk(T, cg, skin, th); e.position.set(s * .8, 2.45, -.02); e.rotation.set(0, Math.PI / 4, -s * .38); e.scale.set(1, 1, .55); g.add(e); var i2 = new T.Mesh(new T.ConeGeometry(.34, .7, 4, 1), inner); i2.position.set(0, -.08, .13); i2.scale.set(1, 1, .6); e.add(i2); });
      [-.28, 0, .28].forEach(function (x) { var st = E(T, g, .06, TM(T, C.stripe), x, 2.5 - Math.abs(x) * .35, hz(x, 2.5) - .03, 1, 3.2 - Math.abs(x) * 2, .6, 0, 10); st.rotation.z = -x * .8; });
    }
    if (k === 'dog') {
      [-1, 1].forEach(function (s) { var e = E(T, g, .46, dark, s * 1.14, 1.75, -.05, .55, 1.3, .38, th); e.rotation.z = s * .22; tk.push(function (t) { e.rotation.z = s * (.22 + Math.sin(t * 2 + s) * .05); }); });
      E(T, g, .42, dark, -.55, 1.78, hz(-.55, 1.78) - .24, 1, 1.05, .35, 0, 22);
    }
    /* face */
    if (k === 'panda') {
      [-1, 1].forEach(function (s) { var p = E(T, g, .38, dark, s * .52, 1.6, hz(s * .52, 1.6) - .06, .78, 1.12, .4, 0, 22); p.rotation.z = s * .35; p.rotation.y = s * .4; var e = new T.Mesh(arc(T, .1, .028, Math.PI), white); onHead(e, s * .5, 1.62, .06, 0); e.rotation.z = 0; });
    } else {
      [-1, 1].forEach(function (s) {
        var eg = new T.Group(); var e = E(T, eg, .22, ink, 0, 0, 0, .78, 1.12, .45, 0, 22);
        E(T, eg, .085, white, .05, .09, .09, 1, 1, .6, 0, 12); E(T, eg, .045, white, -.06, -.08, .09, 1, 1, .6, 0, 10);
        onHead(eg, s * .46, 1.6, .0, .4); eyes.push(e);
      });
    }
    [-1, 1].forEach(function (s) { var c = E(T, g, .2, pink, 0, 0, 0, 1.3, .8, .35, 0, 16); onHead(c, s * .82, 1.28, -.02, .3); });
    if (k === 'bear' || k === 'dog' || k === 'rabbit' || k === 'cat') { var m = E(T, g, .36, muz, 0, 1.3, hz(0, 1.3) - .1, 1.25, .88, .55, 0, 22); }
    var nose = E(T, g, .1, k === 'rabbit' || k === 'cat' ? TM(T, 0xff8fa8) : ink, 0, k === 'dog' ? 1.42 : 1.38, hz(0, 1.38) + .06, k === 'dog' ? 1.7 : 1.25, .85, .7, 0, 14);
    if (k === 'bear' || k === 'panda' || k === 'dog') {
      var mo = E(T, g, .17, TM(T, 0x8c1f3b), 0, 1.14, hz(0, 1.14) - .03, 1.05, .8, .3, 0, 18), tg = E(T, mo, .09, pink, 0, -.08, .1, 1.2, .6, .4, 0, 10);
      if (k === 'dog') { tk.push(function (t) { tg.position.y = -.08 - Math.abs(Math.sin(t * 3)) * .02; }); }
    } else {
      [-1, 1].forEach(function (s) { var a = new T.Mesh(arc(T, .075, .017, Math.PI), ink); a.rotation.z = Math.PI; onHead(a, s * .075, 1.22, .04, .2); });
    }
    if (k === 'bear') { var tuft = mk(T, new T.ConeGeometry(.12, .34, 8), skin, .02); tuft.position.set(.06, 2.64, .1); tuft.rotation.z = -.5; g.add(tuft); var t2 = mk(T, new T.ConeGeometry(.1, .28, 8), skin, .02); t2.position.set(-.12, 2.62, .12); t2.rotation.z = .55; g.add(t2); }
    if (k === 'cat') {
      [-1, 1].forEach(function (s) { [.12, -.02, -.16].forEach(function (dy, i) { var w = new T.Mesh(new T.CylinderGeometry(.008, .008, .62, 5), ink); w.position.set(s * 1.0, 1.3 + dy, hz(s * .9, 1.3) + .02); w.rotation.z = Math.PI / 2 + s * (i - 1) * -.18; w.rotation.y = s * .5; g.add(w); }); });
      var pts = []; for (var i = 0; i <= 12; i++) { var a = i / 12; pts.push(new T.Vector3(.7 + Math.sin(a * 2.6) * .8, -.5 + a * 1.9 - Math.pow(a, 3) * .2, -.45 - Math.sin(a * 3) * .1)); }
      var tail = mk(T, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, .17, 12), skin, .035); g.add(tail);
      tk.push(function (t) { tail.rotation.z = Math.sin(t * 2) * .08; });
    }
    if (k === 'rabbit') { E(T, g, .22, TM(T, 0xffffff), -.0, -.3, -.78, 1, 1, 1, th, 16); }
    if (k === 'panda') { arms.forEach(function (o) { tk.push(function (t) { o.a.rotation.z = o.s * -(2.45 + Math.sin(t * 4 + (o.s > 0 ? 0 : 1.7)) * .22); }); }); }
    var blink = 0;
    return { group: g, sway: true, shadow: '125,155,175', tick: function (t) {
      tk.forEach(function (f) { f(t); });
      var ph = t % 3.4, s = ph > 3.25 ? .1 : 1; eyes.forEach(function (e) { e.scale.y = 1.12 * s; });
    } };
  }
  ['panda', 'rabbit', 'bear', 'cat', 'dog'].forEach(function (k) { B[k] = function (T) { return animal(T, k); }; });

  /* ================= CARTOON CHRISTMAS TREE ================= */
  B.tree = function (T) {
    var g = new T.Group(), greens = [0x2f9e3a, 0x3bb043, 0x48c24b, 0x58d255], lights = [];
    [[1.85, 1.5, 0], [1.55, 1.4, 1.0], [1.25, 1.3, 1.95], [.9, 1.2, 2.8]].forEach(function (c, i) {
      var geo = new T.ConeGeometry(c[0], c[1], 64, 3, true), p = geo.attributes.position;
      for (var j = 0; j < p.count; j++) { var y = p.getY(j); if (y < -c[1] / 2 + .001) { var th = Math.atan2(p.getZ(j), p.getX(j)); p.setY(j, y - Math.abs(Math.sin(th * (7 + i) / 2)) * .26); } }
      geo.computeVertexNormals();
      var m = mk(T, geo, TM(T, greens[i]), .035); m.material.side = T.DoubleSide; m.position.y = c[2] + c[1] / 2; g.add(m);
    });
    var trunk = mk(T, new T.CylinderGeometry(.3, .36, .6, 20), TM(T, 0x8a6a3a), .03); trunk.position.y = -.3; g.add(trunk);
    /* gold garland spiral */
    var pts = [], turns = 3.6, N = 160, Y0 = .35, Y1 = 3.45;
    for (var i = 0; i <= N; i++) { var a = i / N, y = Y0 + a * (Y1 - Y0), r = (1.9 * (1 - a * .88)) + .02, ang = a * turns * Math.PI * 2; pts.push(new T.Vector3(Math.cos(ang) * r, y + Math.sin(ang * 1.0) * .05, Math.sin(ang) * r)); }
    var curve = new T.CatmullRomCurve3(pts), gar = mk(T, new T.TubeGeometry(curve, 220, .065, 8), TM(T, 0xf3b63b, { e: 0x6a4300, ei: .25 }), .022); g.add(gar);
    /* ornaments hang from the garland */
    var cols = [0xff4d5e, 0xffd23f, 0x4ab8ff, 0x37c46b, 0xb07cf0, 0xff4d5e, 0xffd23f, 0x4ab8ff];
    for (var k = 0; k < 24; k++) {
      var a2 = (k + .5) / 24 * .94 + .02, p = curve.getPoint(a2), c = cols[k % cols.length], sz = .15 - a2 * .05, o = new T.Group();
      o.position.set(p.x * 1.03, p.y - .22, p.z * 1.03);
      var s = mk(T, sph(T, sz, 18), TM(T, c, { e: c, ei: .18 }), .018); o.add(s); lights.push(s);
      E(T, o, sz * .35, new T.MeshBasicMaterial({ color: 0xffffff }), sz * .35, sz * .4, sz * .75, 1, 1, .5, 0, 8);
      var cap = new T.Mesh(new T.CylinderGeometry(sz * .3, sz * .3, sz * .35, 10), TM(T, 0xf3b63b)); cap.position.y = sz * 1.05; o.add(cap);
      var st = new T.Mesh(new T.CylinderGeometry(.008, .008, .2, 4), new T.MeshBasicMaterial({ color: 0xd9a52a })); st.position.y = sz * 1.05 + .16; o.add(st);
      g.add(o);
    }
    /* star */
    var sh = new T.Shape(); for (var q = 0; q < 10; q++) { var rr = q % 2 ? .21 : .5, aa = q * Math.PI / 5 + Math.PI / 2; (q ? sh.lineTo : sh.moveTo).call(sh, Math.cos(aa) * rr, Math.sin(aa) * rr); } sh.closePath();
    var sg = new T.ExtrudeGeometry(sh, { depth: .12, bevelEnabled: true, bevelThickness: .08, bevelSize: .07, bevelSegments: 3 }); sg.center();
    var star = mk(T, sg, TM(T, 0xffd23f, { e: 0xffa800, ei: .5 }), .03); star.position.y = 4.05; g.add(star);
    /* sparkles */
    var sp = [], stx = sparkTex(T);
    [[1.6, 1.6, .8], [-1.4, 2.6, .9], [1.0, 3.3, .6], [-.4, .9, 1.7]].forEach(function (p, i) { var s = new T.Sprite(new T.SpriteMaterial({ map: stx, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.position.set(p[0], p[1], p[2]); s.scale.setScalar(.45); g.add(s); sp.push(s); });
    return { group: g, tick: function (t) {
      star.rotation.y = Math.sin(t * 1.4) * .7; star.scale.setScalar(1 + Math.sin(t * 4) * .05);
      lights.forEach(function (b, i) { b.material.emissiveIntensity = .12 + (Math.sin(t * 3 + i * 1.3) + 1) * .22; });
      sp.forEach(function (s, i) { s.scale.setScalar(.12 + (Math.sin(t * 3 + i * 1.7) + 1) * .22); });
    } };
  };

  /* ================= WEDDING RINGS (line-art look: gold bands, diamond, flowers, leaves) ================= */
  function bandGeo(T, rad, w, t) {
    var pts = [], hw = w / 2, ht = t / 2, cr = Math.min(hw, ht) * .85, corner = [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]];
    corner.forEach(function (c) { for (var i = 0; i <= 5; i++) { var a = (c[2] * 90 + i * 18) * Math.PI / 180 - 0; pts.push(new T.Vector2(rad + c[0] * (ht - cr) + Math.cos(a) * cr * 1, c[1] * (hw - cr) + Math.sin(a) * cr)); } });
    pts.push(pts[0].clone()); return new T.LatheGeometry(pts, 72);
  }
  function leaf(T, mat, x, y, z, rot, s, th) { var l = E(T, new T.Group(), .2, mat, 0, 0, 0, .55, 1.6, .18, th || .015, 14); var h = new T.Group(); l.position.y = .3 * s; l.scale.multiplyScalar(s); h.add(l); h.position.set(x, y, z); h.rotation.z = rot; return h; }
  B.rings = function (T) {
    var g = new T.Group(), gold = TM(T, 0xf5b933, { e: 0x7a4a00, ei: .22 }), gold2 = TM(T, 0xffcd55, { e: 0x7a4a00, ei: .22 }), green = TM(T, 0x5cbf6a), green2 = TM(T, 0x3f9f56);
    /* ring A (flowers) */
    var A = new T.Group(); A.position.set(-.7, -.15, .1); A.rotation.set(.12, .62, .1); g.add(A);
    var ra = mk(T, bandGeo(T, 1.05, .44, .17), gold2, .03); ra.rotation.x = Math.PI / 2; A.add(ra);
    var fl = new T.Group(); fl.position.set(-.15, 1.12, .35); fl.rotation.set(-.2, -.25, .35); A.add(fl);
    for (var i = 0; i < 5; i++) { var pg = new T.Group(); pg.rotation.z = i / 5 * Math.PI * 2; var pt = E(T, pg, .2, TM(T, 0xfff6ee), 0, .27, 0, .95, 1.25, .35, .016, 18); pt.rotation.x = -.15; fl.add(pg); }
    E(T, fl, .12, TM(T, 0xffcf5a), 0, 0, .1, 1, 1, .8, .014, 14);
    [[-1.0, 1.0, .35, 1.5, 1.2], [-.45, 1.55, .2, .8, 1.1], [.35, 1.35, .3, -.2, 1.0], [-1.25, .5, .3, 1.9, 1.0], [-.8, 1.5, .1, .35, .9]].forEach(function (l, i) { var lh = leaf(T, i % 2 ? green2 : green, l[0] + -.2, l[1], l[2] - .1, l[3] - 1.5 + 0, l[4]); A.add(lh); });
    /* sprig on the left */
    var sp = []; for (var s = 0; s <= 6; s++) sp.push(new T.Vector3(-1.45 - Math.sin(s / 6 * 1.4) * .25, .1 + s * .2, -.1 + s * .02));
    var sprig = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp), 20, .02, 6), TM(T, 0x3f9f56)); A.add(sprig);
    sp.forEach(function (p, i) { if (i === 0) return; [-1, 1].forEach(function (d) { var lh = leaf(T, green, p.x, p.y, p.z, d * 1.0 - .2, .5); A.add(lh); }); });
    /* ring B (diamond) */
    var Bg = new T.Group(); Bg.position.set(.7, .1, -.05); Bg.rotation.set(-.08, -.5, -.12); g.add(Bg);
    var rb = mk(T, bandGeo(T, 1.15, .4, .15), gold, .03); rb.rotation.x = Math.PI / 2; Bg.add(rb);
    var prof = [[0, -.5], [.12, -.34], [.5, .02], [.54, .1], [.5, .2], [.32, .44], [0, .44]].map(function (p) { return new T.Vector2(p[0] * .85, p[1] * .85); });
    var gemGeo = new T.LatheGeometry(prof, 8), gem = new T.Mesh(gemGeo, new T.MeshPhysicalMaterial({ color: 0xd9f1ff, roughness: .04, metalness: .15, clearcoat: 1, flatShading: true, envMapIntensity: 1.8, emissive: 0x3a6a9a, emissiveIntensity: .35 }));
    gem.add(hull(T, gemGeo, .028)); gem.position.set(0, 1.47, 0); gem.rotation.z = .0; Bg.add(gem);
    for (var p = 0; p < 4; p++) { var pr = mk(T, new T.CylinderGeometry(.03, .045, .34, 8), gold2, .012), a = p * Math.PI / 2 + Math.PI / 4; pr.position.set(Math.cos(a) * .36, 1.33, Math.sin(a) * .36); pr.rotation.set(Math.sin(a) * .35, 0, -Math.cos(a) * .35); Bg.add(pr); }
    /* right sprig */
    var sp2 = []; for (var q = 0; q <= 6; q++) sp2.push(new T.Vector3(1.8 + Math.sin(q / 6 * 1.4) * .15, .5 - q * .15, -.25));
    Bg.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp2), 20, .02, 6), TM(T, 0x3f9f56)));
    sp2.forEach(function (p, i) { if (i === 0) return; [-1, 1].forEach(function (d) { Bg.add(leaf(T, green2, p.x, p.y, p.z, d * 1.1 + 3.1, .5)); }); });
    /* sparkles */
    var stx = sparkTex(T), sps = [];
    [[.3, 1.9, .4], [-.5, 1.7, .5], [1.5, 1.0, .3], [-1.5, -.6, .4], [.9, -1.2, .5]].forEach(function (p) { var s = new T.Sprite(new T.SpriteMaterial({ map: stx, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: 0xffe9a6 })); s.position.set(p[0], p[1], p[2]); s.scale.setScalar(.4); g.add(s); sps.push(s); });
    return { group: g, tick: function (t) {
      A.rotation.x = .12 + Math.sin(t * .9) * .06; Bg.rotation.x = -.08 + Math.sin(t * .9 + 1.4) * .06; gem.material.emissiveIntensity = .3 + (Math.sin(t * 3) + 1) * .22;
      sps.forEach(function (s, i) { s.scale.setScalar(.1 + (Math.sin(t * 2.6 + i * 1.9) + 1) * .22); });
    } };
  };

  /* ================= ROSE BOUQUET (soft realistic) ================= */
  function rose(T, col) {
    var g = new T.Group(), cD = shade(col, .66), cM = col, cL = shade(col, 1.14);
    var mat = function (c) { return SM(T, c, { r: .5, env: .3, ds: true }); };
    var core = new T.Mesh(new T.SphereGeometry(.2, 16, 12), mat(cD)); core.scale.set(1, 1.3, 1); core.position.y = .08; g.add(core);
    function ring(n, rad, h, w, tilt, y, c, phi, off) {
      for (var i = 0; i < n; i++) { var piv = new T.Group(); piv.rotation.y = i / n * Math.PI * 2 + off; var m = new T.Mesh(new T.SphereGeometry(1, 14, 10, Math.PI / 2 - phi / 2, phi, .2, 2.2), mat(c)); m.scale.set(w, h, .34); m.position.set(0, y, rad); m.rotation.x = -tilt; piv.add(m); g.add(piv); }
    }
    ring(3, .09, .3, .22, .05, .14, cD, 2.4, 0); ring(4, .17, .36, .27, .2, .1, shade(col, .86), 2.2, .4); ring(5, .27, .42, .31, .45, .05, cM, 2.0, .2); ring(6, .36, .5, .32, .5, .02, cM, 1.9, .5); ring(7, .46, .52, .34, .72, -.02, cL, 1.8, .1);
    return g;
  }
  B.bouquet = function (T) {
    var g = new T.Group(), up = new T.Vector3(0, 1, 0), tk = [];
    var leafM = SM(T, 0x2e6b3a, { r: .5, ds: true }), leaf2 = SM(T, 0x3f8a4c, { r: .5, ds: true }), euc = SM(T, 0x9cb8a0, { r: .6, ds: true }), fern = SM(T, 0x4c8f3f, { r: .6, ds: true });
    function alongTube(pts, rad, m) { return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 12, rad, 5), m); }
    /* stems bundle */
    var stemM = SM(T, 0x4f7a3a, { r: .7 });
    for (var s = 0; s < 14; s++) { var a = s / 14 * Math.PI * 2, st = new T.Mesh(new T.CylinderGeometry(.035, .035, 1.3, 6), stemM); st.position.set(Math.cos(a) * .2, -.9, Math.sin(a) * .2); st.rotation.set(Math.sin(a) * .06, 0, -Math.cos(a) * .06); g.add(st); }
    var tie = new T.Mesh(new T.TorusGeometry(.33, .045, 8, 24), SM(T, 0xc9a26b, { r: .8 })); tie.rotation.x = Math.PI / 2; tie.position.y = -.9; g.add(tie);
    /* ferns fan below the flowers */
    for (var f = 0; f < 9; f++) {
      var fa = f / 9 * Math.PI * 2, fg = new T.Group(); fg.rotation.y = fa;
      for (var j = 0; j < 9; j++) { var lf = new T.Mesh(new T.SphereGeometry(.16, 8, 6), fern); lf.scale.set(.5, .08, 1 - j * .06); lf.position.set(0, .15 - j * .0 - Math.pow(j / 8, 2) * .45, .55 + j * .2); lf.rotation.x = .25 + j * .03; fg.add(lf); }
      var rib = new T.Mesh(new T.CylinderGeometry(.01, .015, 2, 4), fern); rib.rotation.x = Math.PI / 2 - .2; rib.position.set(0, .0, 1.4); fg.add(rib);
      g.add(fg);
    }
    /* big dark leaves between roses */
    for (var l = 0; l < 16; l++) {
      var la = l / 16 * Math.PI * 2 + .2, lv = new T.Mesh(new T.SphereGeometry(.5, 14, 10), l % 2 ? leafM : leaf2), pg = new T.Group(); pg.rotation.y = la;
      lv.scale.set(.46, 1.0, .07); lv.position.set(0, 0, 0); var arm = new T.Group(); arm.position.set(0, .55, .55); arm.rotation.x = .95 - (l % 3) * .12; lv.position.y = .5; arm.add(lv); pg.add(arm); g.add(pg);
    }
    /* roses on a dome */
    var cols = [0xc8102c, 0xee7f9f, 0xffe6c2, 0xc8102c, 0xee7f9f, 0xffe6c2, 0xc8102c, 0xee7f9f, 0xffe6c2, 0xb00c28];
    var spots = [[0, 1.2, 0], [.85, .85, .35], [-.85, .9, .3], [.2, .8, 1.0], [.1, .8, -.95], [1.0, .6, -.5], [-.95, .55, -.55], [-.35, .55, 1.0], [.95, .4, .75], [-1.0, .35, .6]];
    var rs = [1.1, 1, 1, .95, .95, .9, .92, .9, .88, .88];
    spots.forEach(function (p, i) {
      var r = rose(T, cols[i]), pos = new T.Vector3(p[0], p[1] + .45, p[2]), dir = pos.clone().sub(new T.Vector3(0, -.3, 0)).normalize();
      r.quaternion.setFromUnitVectors(up, dir); r.position.copy(pos).multiplyScalar(1.0); r.scale.setScalar(rs[i] * 1.18); g.add(r);
    });
    /* eucalyptus sprigs + gypsophila */
    for (var e = 0; e < 6; e++) {
      var ea = e / 6 * Math.PI * 2 + .5, dirv = new T.Vector3(Math.cos(ea) * .8, .9, Math.sin(ea) * .8).normalize(), base = new T.Vector3(0, .1, 0), tip = base.clone().add(dirv.clone().multiplyScalar(2.1)), mid = base.clone().lerp(tip, .5).add(new T.Vector3(0, .15, 0));
      var eg = new T.Group(); eg.add(alongTube([base, mid, tip], .012, SM(T, 0x6d8f6f)));
      for (var d = 1; d <= 7; d++) { var pp = base.clone().lerp(tip, .4 + d * .085), disc = new T.Mesh(new T.SphereGeometry(.1, 10, 8), euc); disc.scale.set(1, 1, .22); disc.position.copy(pp).add(new T.Vector3((d % 2 ? .1 : -.1) * Math.cos(ea + 1.5), 0, (d % 2 ? .1 : -.1) * Math.sin(ea + 1.5))); disc.lookAt(pp.clone().add(new T.Vector3(0, 1, 0))); eg.add(disc); }
      g.add(eg);
    }
    var wh = SM(T, 0xffffff, { r: .7 });
    for (var w = 0; w < 7; w++) { var wa = w / 7 * Math.PI * 2 + .9, wd = new T.Vector3(Math.cos(wa) * .7, 1, Math.sin(wa) * .7).normalize().multiplyScalar(2.1).add(new T.Vector3(0, .2, 0)); for (var b = 0; b < 7; b++) { var bb = new T.Mesh(new T.SphereGeometry(.035, 6, 6), wh); bb.position.set(wd.x + Math.cos(b * 2.3) * .12, wd.y + Math.sin(b * 1.7) * .1, wd.z + Math.sin(b * 2.9) * .12); g.add(bb); } }
    /* green wrap */
    var wrap = new T.Mesh(new T.CylinderGeometry(.62, .3, .72, 28, 1, true), SM(T, 0x2e7a44, { r: .45, ds: true })); wrap.position.y = -.38; g.add(wrap);
    var fold = new T.Mesh(new T.TorusGeometry(.5, .09, 10, 28, Math.PI), SM(T, 0x1f6a37, { r: .4 })); fold.position.set(0, -.1, .1); fold.rotation.set(0, 0, 0); g.add(fold);
    g.rotation.x = 0;
    return { group: g, tick: function (t) { } , fitH: 1 };
  };
  B.couple = B.bouquet; B.rose = B.bouquet;

  /* ================= BIRTHDAY CAKE (soft realistic, twisted candles) ================= */
  B.cake = function (T) {
    var g = new T.Group(), cream = SM(T, 0xfffaf0, { r: .5, env: .55 }), cream2 = SM(T, 0xfbeed6, { r: .5, env: .5 }), brown = SM(T, 0x5a2a22, { r: .3, env: .9 }), ticks = [];
    /* plate */
    var pp = [[0, 0], [1.95, 0], [2.08, .07], [2.0, .13], [1.9, .13], [0, .13]].map(function (p) { return new T.Vector2(p[0], p[1]); });
    var plate = new T.Mesh(new T.LatheGeometry(pp, 64), brown); g.add(plate);
    var rim = new T.Mesh(new T.TorusGeometry(1.95, .05, 10, 64), SM(T, 0xffffff, { r: .3 })); rim.rotation.x = Math.PI / 2; rim.position.y = .12; g.add(rim);
    function tier(r, h, y) {
      var geo = new T.CylinderGeometry(r, r, h, 80, 18, true), p = geo.attributes.position;
      for (var i = 0; i < p.count; i++) { var x = p.getX(i), yy = p.getY(i), z = p.getZ(i), th = Math.atan2(z, x), k = 1 + .028 * Math.sin(yy / h * 14 + th * 3) + .012 * Math.sin(yy / h * 28 - th * 5); p.setX(i, x * k); p.setZ(i, z * k); }
      geo.computeVertexNormals(); var m = new T.Mesh(geo, cream); m.position.y = y + h / 2; g.add(m);
      var cap = new T.Mesh(new T.CircleGeometry(r * .985, 64), cream); cap.rotation.x = -Math.PI / 2; cap.position.y = y + h; g.add(cap);
    }
    tier(1.5, .95, .13); tier(1.02, .8, 1.08);
    /* swirl dollops on the lower tier */
    var sp = []; for (var i = 0; i <= 14; i++) { var a = i / 14, r = (1 - a) * (.2 + Math.sin(a * 14) * .03) + .02, y = a * .5 * (1 + Math.sin(a * 3) * .05); sp.push(new T.Vector2(r + (i === 0 ? .03 : 0), y)); }
    sp[sp.length - 1].x = 0; var swirl = new T.LatheGeometry(sp, 24), sm = SM(T, 0xfbefd9, { r: .45, env: .6 });
    for (var d = 0; d < 9; d++) { var da = d / 9 * Math.PI * 2, dm = new T.Mesh(swirl, sm); dm.position.set(Math.cos(da) * 1.27, 1.08, Math.sin(da) * 1.27); dm.scale.set(1.2, 1, 1.2); g.add(dm); }
    /* bead border + sprinkles */
    for (var b = 0; b < 30; b++) { var ba = b / 30 * Math.PI * 2, bd = new T.Mesh(new T.SphereGeometry(.1, 12, 10), cream2); bd.position.set(Math.cos(ba) * 1.55, .2, Math.sin(ba) * 1.55); bd.scale.set(1.1, .9, 1.1); g.add(bd); }
    var sc = [0xffb3c7, 0xffffff, 0x3a2a2a, 0xffe08a], sg = new T.BoxGeometry(.07, .025, .025), sprMat = sc.map(function (c) { return SM(T, c, { r: .4 }); });
    for (var s = 0; s < 70; s++) {
      var onTop = s < 40, rr = onTop ? Math.sqrt((s * 37 % 100) / 100) * .95 : 1.6 + ((s * 13) % 10) / 12, aa = s * 2.399, m = new T.Mesh(sg, sprMat[s % 4]); m.position.set(Math.cos(aa) * rr, onTop ? 1.9 : .15, Math.sin(aa) * rr); m.rotation.y = s * 1.3; g.add(m);
    }
    /* twisted candles */
    var cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; var cx = cv.getContext('2d'); cx.fillStyle = '#fff4ee'; cx.fillRect(0, 0, 64, 64); cx.fillStyle = '#f2b4c2'; for (var q = -64; q < 128; q += 16) { cx.beginPath(); cx.moveTo(q, 64); cx.lineTo(q + 8, 64); cx.lineTo(q + 40, 0); cx.lineTo(q + 32, 0); cx.fill(); }
    var ct = new T.CanvasTexture(cv); ct.wrapS = ct.wrapT = T.RepeatWrapping; ct.repeat.set(1, 3); var candleM = new T.MeshStandardMaterial({ map: ct, roughness: .5 });
    var top = 1.88, cpos = [[0, 0]]; for (var c = 0; c < 6; c++) cpos.push([Math.cos(c / 6 * 6.283 + .3) * .62, Math.sin(c / 6 * 6.283 + .3) * .62]);
    cpos.forEach(function (p, i) {
      var h = .7 + (i % 3) * .06, cm = new T.Mesh(new T.CylinderGeometry(.055, .055, h, 16), candleM); cm.position.set(p[0], top + h / 2, p[1]); g.add(cm);
      var wk = new T.Mesh(new T.CylinderGeometry(.01, .01, .1, 6), new T.MeshBasicMaterial({ color: 0x2a1a14 })); wk.position.set(p[0], top + h + .04, p[1]); g.add(wk);
      ticks.push(flame(T, g, p[0], top + h + .2, p[1], .36));
    });
    return { group: g, wide: true, tick: function (t) { ticks.forEach(function (f, i) { f(t, i); }); } };
  };

  /* ================= GIFT / HEART / DIYA (toon) ================= */
  B.gift = function (T) {
    var g = new T.Group(), red = TM(T, 0xf0375e), red2 = TM(T, 0xff5577), gold = TM(T, 0xffcc4d, { e: 0x7a4a00, ei: .2 });
    var box = mk(T, new T.BoxGeometry(2, 1.5, 2), red, .04); box.position.y = .75; g.add(box);
    var lid = mk(T, new T.BoxGeometry(2.25, .5, 2.25), red2, .04); lid.position.y = 1.75; g.add(lid);
    [[.34, 1.5, 2.04, 0, .75, 0], [2.04, 1.5, .34, 0, .75, 0], [.36, .52, 2.29, 0, 1.75, 0], [2.29, .52, .36, 0, 1.75, 0]].forEach(function (r) { var m = mk(T, new T.BoxGeometry(r[0], r[1], r[2]), gold, .02); m.position.set(r[3], r[4], r[5]); g.add(m); });
    var bow = new T.Group(); bow.position.y = 2.05; g.add(bow);
    [-1, 1].forEach(function (s) { var l = mk(T, new T.TorusGeometry(.4, .14, 12, 28), gold, .025); l.position.set(s * .42, .25, 0); l.rotation.set(0, 0, s * .75); l.scale.set(1, 1.35, 1); bow.add(l); });
    E(T, bow, .2, gold, 0, .08, 0, 1, 1, 1, .025, 20);
    E(T, g, .12, new T.MeshBasicMaterial({ color: 0xffffff }), .7, 1.2, 1.02, 1, 2.5, .3, 0, 8).rotation.z = .3;
    return { group: g, tick: function (t) { lid.position.y = 1.75 + Math.max(0, Math.sin(t * 2.2)) * .06; bow.position.y = 2.05 + Math.max(0, Math.sin(t * 2.2)) * .06; } };
  };
  B.heart = function (T) {
    var s = new T.Shape(); s.moveTo(0, -1); s.bezierCurveTo(-.2, -.8, -1.1, -.2, -1.1, .45); s.bezierCurveTo(-1.1, 1.1, -.2, 1.25, 0, .65); s.bezierCurveTo(.2, 1.25, 1.1, 1.1, 1.1, .45); s.bezierCurveTo(1.1, -.2, .2, -.8, 0, -1);
    var geo = new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: true, bevelThickness: .3, bevelSize: .3, bevelSegments: 10, curveSegments: 40 }); geo.center();
    var m = mk(T, geo, TM(T, 0xff3d6e, { e: 0xff2060, ei: .12 }), .05), g = new T.Group(); g.add(m);
    var sh = E(T, g, .16, new T.MeshBasicMaterial({ color: 0xffffff }), -.58, .62, .86, 1, 1.9, .3, 0, 10); sh.rotation.z = .5;
    E(T, g, .06, new T.MeshBasicMaterial({ color: 0xffffff }), -.3, .98, .86, 1, 1, .3, 0, 8);
    return { group: g, tick: function (t) { var k = 1 + Math.pow(Math.max(0, Math.sin(t * 3.2)), 6) * .1; g.scale.set(k, k, k); } };
  };
  B.diya = function (T) {
    var g = new T.Group(), pts = []; for (var i = 0; i <= 10; i++) { var a = i / 10 * Math.PI / 2; pts.push(new T.Vector2(.25 + Math.sin(a) * 1.15, -Math.cos(a) * .6)); }
    pts.unshift(new T.Vector2(.01, -.62)); pts.push(new T.Vector2(1.3, .02));
    var bm = TM(T, 0xe6772f); bm.side = T.DoubleSide; var bowl = mk(T, new T.LatheGeometry(pts, 48), bm, .04); g.add(bowl);
    var rim = mk(T, new T.TorusGeometry(1.3, .08, 12, 64), TM(T, 0xffcd4d, { e: 0x7a4a00, ei: .25 }), .02); rim.rotation.x = Math.PI / 2; rim.position.y = .02; g.add(rim);
    var oil = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, .02, 40), TM(T, 0x9b5314)); oil.position.y = -.1; g.add(oil);
    var wick = new T.Mesh(new T.CylinderGeometry(.04, .04, .35, 8), new T.MeshBasicMaterial({ color: 0x2a1a14 })); wick.position.set(.5, .05, 0); wick.rotation.z = -.3; g.add(wick);
    var f = flame(T, g, .6, .5, 0, 1.1);
    for (var j = 0; j < 9; j++) { var a2 = j / 9 * Math.PI * 2, d = new T.Mesh(new T.SphereGeometry(.08, 10, 10), TM(T, 0xffe08a)); d.position.set(Math.cos(a2) * 1.02, -.18, Math.sin(a2) * 1.02); g.add(d); }
    var light = new T.PointLight(0xffa844, 1.2, 8); light.position.set(.6, .8, .6); g.add(light);
    return { group: g, tick: function (t) { f(t, 0); light.intensity = 1.1 + Math.sin(t * 11) * .25; } };
  };
  B.fireworks = function (T) {
    var g = new T.Group(), N = 120, bursts = [], cols = [0xff2f7e, 0xffb000, 0x1fa0ff];
    cols.forEach(function (c, k) {
      var pos = new Float32Array(N * 3), dirs = []; for (var i = 0; i < N; i++) { var u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u); dirs.push([r * Math.cos(a), u, r * Math.sin(a), .6 + Math.random() * .5]); }
      var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
      var pts = new T.Points(geo, new T.PointsMaterial({ color: c, size: .26, map: dot(T), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); pts.position.set((k - 1) * 1.7, k === 1 ? .9 : -.2, 0); g.add(pts); bursts.push({ pts: pts, dirs: dirs, off: k * 1.1 });
    });
    return { group: g, noFit: true, tick: function (t) { bursts.forEach(function (b) { var ph = ((t + b.off) % 3.3) / 3.3, e = 1 - Math.pow(1 - Math.min(1, ph * 1.4), 3), a = b.pts.geometry.attributes.position, arr = a.array; for (var i = 0; i < N; i++) { var d = b.dirs[i]; arr[i * 3] = d[0] * e * 1.3 * d[3]; arr[i * 3 + 1] = d[1] * e * 1.3 * d[3] - ph * ph * .5; arr[i * 3 + 2] = d[2] * e * 1.3 * d[3]; } a.needsUpdate = true; b.pts.material.opacity = ph > .7 ? Math.max(0, 1 - (ph - .7) / .3) : 1; }); } };
  };

  /* ---------- shared renderer + environment ---------- */
  function makeEnv(T, renderer) {
    var s = new T.Scene(), geo = new T.SphereGeometry(10, 32, 16), col = [], pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) { var y = (pos.getY(i) / 10 + 1) / 2, c = new T.Color().setHSL(.08, .25, .35 + y * .5); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); s.add(new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    [[0, 6, 4, 6, 1.6], [-6, 2, 2, 2, 4], [6, 1, -3, 2, 4]].forEach(function (b) { var m = new T.Mesh(new T.BoxGeometry(b[3], b[4], .3), new T.MeshBasicMaterial({ color: 0xffffff })); m.position.set(b[0], b[1], b[2]); m.lookAt(0, 0, 0); s.add(m); });
    var pm = new T.PMREMGenerator(renderer), tex = pm.fromScene(s, .04).texture; pm.dispose(); return tex;
  }
  function shared() {
    if (R) return R; var T = window.THREE;
    try {
      R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); R.setPixelRatio(1); R.setSize(RS, RS, false);
      R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.NoToneMapping; R.setClearColor(0x000000, 0); R.setScissorTest(true);
      R.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); failed = true; views.slice().forEach(function (v) { v.destroy(true); }); R = null; envTex = null; grad = null; });
      envTex = makeEnv(T, R); return R;
    } catch (e) { failed = true; R = null; return null; }
  }

  /* ---------- views ---------- */
  function build(kind) {
    var T = window.THREE, mk2 = B[kind]; if (!mk2) return null;
    var scene = new T.Scene(); scene.environment = envTex;
    var obj = mk2(T), holder = new T.Group(); holder.add(obj.group); scene.add(holder);
    var bottom = -1.3;
    if (!obj.noFit) {
      var bx = new T.Box3().setFromObject(obj.group), size = bx.getSize(new T.Vector3()), ctr = bx.getCenter(new T.Vector3()), sc = Math.min(3.3 / Math.max(size.y, size.x * .7, size.z * .7), 3.5 / (Math.max(size.x, size.z) * 1.05));
      obj.group.scale.multiplyScalar(sc); obj.group.position.sub(ctr.multiplyScalar(sc)); bottom = -size.y * sc / 2;
    }
    scene.add(new T.HemisphereLight(0xffffff, 0x9a86a6, .42));
    var dl = new T.DirectionalLight(0xffffff, .62); dl.position.set(3, 5, 5); scene.add(dl);
    var rim = new T.DirectionalLight(0xffd7e8, .22); rim.position.set(-4, 2, -3); scene.add(rim);
    var sh = new T.Mesh(new T.PlaneGeometry(obj.sway ? 3.6 : 3.2, obj.sway ? 3.6 : 3.2), new T.MeshBasicMaterial({ map: shadowTex(T, obj.shadow || '60,30,50', obj.shadow ? .62 : .22), transparent: true, depthWrite: false }));
    sh.visible = !obj.noFit; sh.rotation.x = -Math.PI / 2; sh.position.y = bottom - .04; if (obj.sway) sh.scale.set(1, .62, 1); scene.add(sh);
    var cam = new T.PerspectiveCamera(32, 1, .1, 100); cam.position.set(0, .9, 8.4); cam.lookAt(0, -.05, 0);
    return { scene: scene, cam: cam, obj: obj, holder: holder };
  }
  function attach(host, kind, o) {
    o = o || {}; if (!supported() || !B[kind]) return function () { };
    var T = window.THREE; if (!shared()) return function () { };
    var b; try { b = build(kind); } catch (e) { console.warn('3D build failed', kind, e && e.message); return function () { }; } if (!b) return function () { };
    var cv = document.createElement('canvas'), c2 = cv.getContext('2d'); cv.className = 'h3d-cv'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y' + (o.still ? '' : ';cursor:grab');
    var old = host.innerHTML; host.innerHTML = ''; host.classList.add('h3d'); host.appendChild(cv);
    var v = { host: host, cv: cv, c2: c2, b: b, card: !!o.card, still: !!o.still, drawn: 0, vis: true, last: performance.now(), t: o.still ? .8 : Math.random() * 3, yaw: b.obj.sway ? 0 : (o.still ? .55 : Math.random() * 6), vel: .5, off: 0, pitch: 0, drag: false, dead: false, w: 0, h: 0, old: old };
    function size() { v.w = host.clientWidth || 120; v.h = host.clientHeight || v.w; v.drawn = 0; } size();
    v.ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (v.ro) v.ro.observe(host);
    v.io = window.IntersectionObserver ? new IntersectionObserver(function (es) { v.vis = es[0].isIntersecting; }) : null; if (v.io) v.io.observe(host);
    if (!o.still) {
      var lx = 0, ly = 0;
      cv.onpointerdown = function (e) { v.drag = true; lx = e.clientX; ly = e.clientY; cv.style.cursor = 'grabbing'; try { cv.setPointerCapture(e.pointerId); } catch (x) { } };
      cv.onpointermove = function (e) { if (!v.drag) return; var dx = e.clientX - lx; if (b.obj.sway) v.off = Math.max(-1.4, Math.min(1.4, v.off + dx * .01)); else { v.yaw += dx * .012; v.vel = dx * .02; } v.pitch = Math.max(-.45, Math.min(.45, v.pitch + (e.clientY - ly) * .005)); lx = e.clientX; ly = e.clientY; };
      cv.onpointerup = cv.onpointercancel = function () { v.drag = false; cv.style.cursor = 'grab'; };
    }
    v.destroy = function (silent) {
      if (v.dead) return; v.dead = true; var i = views.indexOf(v); if (i >= 0) views.splice(i, 1); if (v.ro) v.ro.disconnect(); if (v.io) v.io.disconnect();
      b.scene.traverse(function (n) { if (n.geometry) n.geometry.dispose(); if (n.material) (n.material.length ? n.material : [n.material]).forEach(function (m) { if (m.map && m.map !== grad) m.map.dispose(); m.dispose(); }); });
      if (cv.parentNode) cv.parentNode.removeChild(cv); if (silent || true) { host.classList.remove('h3d'); host.innerHTML = v.old; }
    };
    views.push(v); if (!raf) raf = requestAnimationFrame(loop);
    return function () { v.destroy(); };
  }
  function draw(v, now) {
    var T = window.THREE, dt = Math.min(.1, (now - v.last) / 1000); v.last = now;
    if (v.fixed) { v.t += dt; v.b.obj.tick(v.t, dt); }
    else if (!v.still) {
      v.t += dt; var o = v.b.obj;
      if (o.sway) { if (!v.drag) v.off += (0 - v.off) * Math.min(1, dt * 2.2); v.yaw = Math.sin(v.t * .8) * .5 + v.off; }
      else if (!v.drag) { v.yaw += v.vel * dt; v.vel += (.5 - v.vel) * Math.min(1, dt * 1.5); }
      v.pitch += (0 - v.pitch) * Math.min(1, dt * (v.drag ? 0 : .8));
    }
    var h = v.b.holder; if (!v.fixed) { h.rotation.y = v.yaw; h.rotation.x = v.pitch * .7 + (v.still ? 0 : Math.sin(v.t * .9) * .04); h.position.y = v.still ? 0 : Math.sin(v.t * 1.5) * .06; }
    if (!v.fixed) v.b.obj.tick(v.t);
    var dpr = Math.min(window.devicePixelRatio || 1, 2), rw = Math.round(v.w * dpr), rh = Math.round(v.h * dpr), k = Math.min(1, RS / Math.max(rw, rh)); rw = Math.max(8, Math.round(rw * k)); rh = Math.max(8, Math.round(rh * k));
    if (v.cv.width !== rw || v.cv.height !== rh) { v.cv.width = rw; v.cv.height = rh; v.b.cam.aspect = rw / rh; if (!v.fixed) v.b.cam.position.z = 8.4 * Math.max(1, .6 / v.b.cam.aspect); v.b.cam.updateProjectionMatrix(); }
    R.setViewport(0, 0, rw, rh); R.setScissor(0, 0, rw, rh); R.clear(); R.render(v.b.scene, v.b.cam);
    v.c2.clearRect(0, 0, rw, rh); v.c2.drawImage(R.domElement, 0, RS - rh, rw, rh, 0, 0, rw, rh); v.drawn++;
  }
  function loop(now) {
    if (!views.length || !R) { raf = 0; return; } raf = requestAnimationFrame(loop); if (document.hidden) return;
    var cards = [], i, v;
    for (i = 0; i < views.length; i++) {
      v = views[i]; if (v.dead || !v.vis) { v.last = now; continue; } if (v.still && v.drawn) continue;
      try { if (v.card && !v.still) cards.push(v); else draw(v, now); } catch (e) { console.warn('3D draw failed', e && e.message); v.destroy(); i--; }
    }
    cards.sort(function (a, b) { return a.last - b.last; });
    for (i = 0; i < cards.length && i < 3; i++) { try { draw(cards[i], now); } catch (e) { console.warn('3D draw failed', e && e.message); cards[i].destroy(); } }
  }


  /* custom fixed scene (used by the Kawaii game): factory(T) -> {scene, cam, tick(t, dt)} ; canvas is appended to host, pointer-events none */
  function customScene(host, factory) {
    if (!supported() || !shared()) return null;
    var T = window.THREE, f; try { f = factory(T); } catch (e) { console.warn('3D scene failed', e && e.message); return null; }
    f.scene.environment = envTex;
    var cv = document.createElement('canvas'), c2 = cv.getContext('2d'); cv.className = 'h3d-cv'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none';
    host.appendChild(cv);
    var v = { host: host, cv: cv, c2: c2, b: { scene: f.scene, cam: f.cam, obj: { tick: f.tick || function () { } }, holder: new T.Group() }, fixed: true, card: false, still: false, drawn: 0, vis: true, last: performance.now(), t: 0, dead: false, w: 0, h: 0, old: '' };
    function size() { v.w = host.clientWidth || 200; v.h = host.clientHeight || 300; v.drawn = 0; } size();
    v.ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (v.ro) v.ro.observe(host);
    v.destroy = function () {
      if (v.dead) return; v.dead = true; var i = views.indexOf(v); if (i >= 0) views.splice(i, 1); if (v.ro) v.ro.disconnect();
      f.scene.traverse(function (n) { if (n.geometry) n.geometry.dispose(); if (n.material) (n.material.length ? n.material : [n.material]).forEach(function (m) { if (m.map && m.map !== grad) m.map.dispose(); m.dispose(); }); });
      if (cv.parentNode) cv.parentNode.removeChild(cv);
    };
    views.push(v); if (!raf) raf = requestAnimationFrame(loop);
    return { destroy: v.destroy, view: v };
  }

  /* ---------- wish-scene integration ---------- */
  var ART2KIND = { cake: 'cake', rings: 'rings', crown: 'crown', clapper: 'clapper', balloons: 'balloons', envelope: 'envelope', frames: 'polaroids', rose: 'bouquet', heart: 'heart', bear: 'bear', tree: 'tree', fireworks: 'fireworks', diya: 'diya', gift: 'gift', panda: 'panda', rabbit: 'rabbit', cat: 'cat', dog: 'dog' };
  var KAW = { puppy: 'dog', panda: 'panda', bunny: 'rabbit', bear: 'bear', kitty: 'cat' };
  function mascotFor(ctx) {
    var d = ctx && ctx.data || {}, a = d.kawaii && d.kawaii.animal; if (a && KAW[a]) return KAW[a];
    var s = String(d.recipient || 'x'), h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return ['bear', 'panda', 'rabbit', 'cat', 'dog'][h % 5];
  }
  function upgrade(sceneEl, ctx) {
    var offs = []; if (!supported()) return function () { };
    var occArt = ctx && ctx.occ && ctx.occ.celebrationArt, book = ctx && ctx.theme && ctx.theme.photoStyle === 'book', mas = mascotFor(ctx);
    function kindOf(a) { return a === 'bear' ? mas : ART2KIND[a]; }
    [['.open-art', book ? null : 'gift', 0], ['.cele-art', kindOf(occArt), 0], ['.reveal-art', mas, 0], ['.b-bear', mas, 1], ['.b-art', kindOf(ctx && ctx.occ && ctx.occ.art === 'bear' ? 'gift' : ctx && ctx.occ && ctx.occ.art), 1]].forEach(function (p) {
      var n = sceneEl.querySelector(p[0]); if (!n || !p[1] || !B[p[1]] || n.dataset.h3d) return;
      try { n.dataset.h3d = '1'; var off = attach(n, p[1], { card: !!p[2] }); offs.push(off); } catch (e) { console.warn('3D hero skipped:', e && e.message); }
    });
    return function () { offs.forEach(function (f) { f(); }); offs = []; };
  }
  /* declarative: <div data-h3d="cake" [data-still]> ... svg fallback ... </div> */
  function cards(root) {
    var offs = []; if (!supported()) return function () { };
    Array.prototype.forEach.call(root.querySelectorAll('[data-h3d]'), function (n) {
      var kind = ART2KIND[n.getAttribute('data-h3d')] || n.getAttribute('data-h3d'); if (!B[kind] || n.classList.contains('h3d')) return;
      offs.push(attach(n, kind, { card: true, still: n.hasAttribute('data-still') }));
    });
    return function () { offs.forEach(function (f) { f(); }); offs = []; };
  }
  W.hero3d = { lib: { rose: rose, B: B, TM: TM, SM: SM, E: E, mk: mk, sph: sph, shade: shade, glow: glow, dot: dot, shadowTex: shadowTex, hull: hull, KAW: KAW }, scene: customScene, upgrade: upgrade, cards: cards, attach: attach, supported: supported, mascotFor: mascotFor, kinds: Object.keys(B) };
})();
