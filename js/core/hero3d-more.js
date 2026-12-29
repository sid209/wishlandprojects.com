/* ===== hero3d-more.js (v7) - extra toon-3D objects: bridal couple, crown, clapper, balloons, envelope, polaroids,
   and the Kawaii-game props (flower cart, cookie table, plush shelf). Registers into the hero3d builder table. ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {}, H = W.hero3d;
  if (!H || !H.lib) return;
  var L = H.lib, B = L.B, TM = L.TM, SM = L.SM, E = L.E, mk = L.mk;
  var INKC = 0x2a1822;

  function basic(T, c) { return new T.MeshBasicMaterial({ color: c }); }
  function box(T, g, w, h, d, mat, x, y, z, th) { var m = mk(T, new T.BoxGeometry(w, h, d), mat, th); m.position.set(x, y, z); g.add(m); return m; }
  function cyl(T, g, rt, rb, h, mat, x, y, z, th, seg) { var m = mk(T, new T.CylinderGeometry(rt, rb, h, seg || 20), mat, th); m.position.set(x, y, z); g.add(m); return m; }
  function face(T, g, x, y, z, gap, s, blush) {
    var ink = basic(T, INKC), wh = basic(T, 0xffffff);
    [-1, 1].forEach(function (k) {
      E(T, g, .075 * s, ink, x + k * gap, y, z, 1, 1.25, .5, 0, 12); E(T, g, .025 * s, wh, x + k * gap - .02 * s, y + .035 * s, z + .05 * s, 1, 1, .5, 0, 8);
      if (blush) E(T, g, .1 * s, TM(T, 0xff9fb0), x + k * gap * 1.55, y - .13 * s, z - .02, 1.3, .8, .3, 0, 10);
    });
    var sm = new T.Mesh(new T.TorusGeometry(.09 * s, .02 * s, 6, 14, Math.PI), ink); sm.rotation.z = Math.PI; sm.position.set(x, y - .1 * s, z + .02); g.add(sm);
  }
  function signTex(T, text, bg, fg) {
    var c = document.createElement('canvas'); c.width = 256; c.height = 96; var x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, 256, 96); x.fillStyle = fg; x.font = '800 44px Poppins, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 50);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
  }

  /* ================= BRIDE & GROOM ================= */
  function person(T, groom) {
    var g = new T.Group(), skin = TM(T, 0xf3c8a5), th = .035;
    if (groom) {
      var suit = TM(T, 0x1f2d5c), hair = TM(T, 0x4a2c1a);
      [-1, 1].forEach(function (s) { cyl(T, g, .2, .2, .95, suit, s * .22, .5, 0, th, 16); E(T, g, .26, TM(T, 0x1b1b22), s * .22, .05, .1, 1, .55, 1.4, 0, 14); });
      E(T, g, .7, suit, 0, 1.55, 0, .92, 1.2, .62, th);
      E(T, g, .24, TM(T, 0xffffff), 0, 1.86, .38, .75, 1.5, .3, 0, 14);
      E(T, g, .07, TM(T, 0x15161e), -.1, 2.12, .5, 1.3, 1, .6, 0, 8); E(T, g, .07, TM(T, 0x15161e), .1, 2.12, .5, 1.3, 1, .6, 0, 8); E(T, g, .05, TM(T, 0x0c0d12), 0, 2.12, .52, 1, 1, 1, 0, 8);
      [-1, 1].forEach(function (s) { var a = E(T, g, .2, suit, s * .72, 1.5, .02, .8, 1.9, .8, th, 16); a.rotation.z = s * .12; E(T, g, .13, skin, s * .78, .98, .06, 1, 1, 1, 0, 12); });
      E(T, g, .6, skin, 0, 2.55, 0, 1, 1.02, .98, th, 28);
      E(T, g, .63, hair, 0, 2.75, -.07, 1, .74, 1, 0, 24);
      face(T, g, 0, 2.52, .55, .21, 1, true);
    } else {
      var dress = TM(T, 0xea7d6a), hairB = TM(T, 0x9c6a3c);
      var prof = [[0, 0], [1.05, 0], [1.1, .12], [.95, .5], [.7, 1.1], [.42, 1.5], [.34, 1.62], [0, 1.62]].map(function (p) { return new T.Vector2(p[0], p[1]); });
      var sk = mk(T, new T.LatheGeometry(prof, 32), dress, th); sk.position.y = .05; g.add(sk);
      E(T, g, .36, skin, 0, 1.82, 0, 1.15, .45, .6, 0, 16);
      [-1, 1].forEach(function (s) { var a = E(T, g, .15, skin, s * .5, 1.42, .08, .8, 1.8, .8, th, 14); a.rotation.z = s * .22; });
      E(T, g, .6, hairB, 0, 2.4, -.2, 1.05, 1.15, 1, 0, 22);
      E(T, g, .56, skin, 0, 2.4, 0, 1, 1.03, .98, th, 28);
      E(T, g, .58, hairB, 0, 2.62, .0, 1.02, .6, 1, 0, 24);
      E(T, g, .2, hairB, 0, 3.02, -.12, 1, 1, 1, th, 14);
      [-1, 1].forEach(function (k) { [[.56, 2.15, -.02, .17, .5], [.6, 1.85, -.04, .19, .5], [.55, 1.58, 0, .17, .46], [.5, 1.36, .02, .13, .4]].forEach(function (q, n) { E(T, g, q[3], hairB, k * q[0] + (n % 2 ? k * .05 : -k * .03), q[1], q[2], 1, q[4] * 2, .9, 0, 14); }); E(T, g, .06, TM(T, 0xffffff), k * .6, 2.28, .22, 1, 1, 1, 0, 8); });
      face(T, g, 0, 2.38, .52, .2, .95, true);
      var bq = new T.Group(); bq.position.set(.05, 1.18, .6); g.add(bq);
      [[0, 0, 0, 0xd8213c], [-.14, .06, .02, 0xff8a7a], [.14, .05, .02, 0xffd2c4], [0, .14, -.02, 0xc8102c]].forEach(function (f) { E(T, bq, .13, TM(T, f[3]), f[0], f[1], f[2], 1, 1, 1, .012, 12); });
      E(T, bq, .09, TM(T, 0x4cae5a), 0, -.15, 0, .7, 1.4, .7, 0, 8); [-1, 1].forEach(function (k) { var lf = E(T, bq, .1, TM(T, 0x3f9a4a), k * .2, -.02, -.03, 1, 1.9, .3, 0, 10); lf.rotation.z = -k * .8; });
    }
    return g;
  }
  B.bridal = function (T) {
    var g = new T.Group(), gr = person(T, true), br = person(T, false);
    gr.position.set(-.95, 0, 0); gr.rotation.y = .28; br.position.set(.95, 0, 0); br.rotation.y = -.28; g.add(gr); g.add(br);
    var hs = []; [[0, 3.75, .3, .3], [-1.0, 3.7, .2, .2], [1.0, 3.55, .2, .2]].forEach(function (p, i) { var h = B.heart(T).group; h.scale.setScalar(p[3]); h.position.set(p[0], p[1], p[2]); g.add(h); hs.push([h, p[3], i]); });
    return { group: g, sway: true, shadow: '125,155,175', tick: function (t) {
      gr.position.y = Math.abs(Math.sin(t * 2.2)) * .04; br.position.y = Math.abs(Math.sin(t * 2.2 + .6)) * .04; gr.rotation.z = Math.sin(t * 1.4) * .02; br.rotation.z = -Math.sin(t * 1.4) * .02;
      hs.forEach(function (o) { o[0].position.y += Math.sin(t * 2 + o[2]) * .003; o[0].rotation.y = Math.sin(t * 1.5 + o[2]) * .5; var k = o[1] * (1 + Math.pow(Math.max(0, Math.sin(t * 3 + o[2])), 6) * .2); o[0].scale.setScalar(k); });
    } };
  };

  /* ================= CROWN ================= */
  B.crown = function (T) {
    var g = new T.Group(), gold = SM(T, 0xffc83d, { r: .28, m: .85, env: 1.3, e: 0x6a4300, ei: .25 }), gold2 = TM(T, 0xffd75e, { e: 0x7a4a00, ei: .25 });
    var band = mk(T, new T.CylinderGeometry(1.22, 1.02, .85, 36, 1, true), new T.MeshStandardMaterial({ color: 0xffc83d, roughness: .28, metalness: .85, envMapIntensity: 1.3, side: T.DoubleSide, emissive: 0x6a4300, emissiveIntensity: .25 }), 0); band.position.y = .42; g.add(band);
    [.0, .86].forEach(function (y) { var r = new T.Mesh(new T.TorusGeometry(y ? 1.22 : 1.02, .08, 10, 40), gold); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); });
    var N = 6; for (var i = 0; i < N; i++) {
      var a = i / N * Math.PI * 2, x = Math.sin(a) * 1.14, z = Math.cos(a) * 1.14, big = i % 2 === 0;
      var c = mk(T, new T.ConeGeometry(.3, big ? 1.25 : .9, 6), gold2, .03); c.position.set(x, .85 + (big ? .62 : .45), z); g.add(c);
      var b = new T.Mesh(new T.SphereGeometry(.16, 16, 12), SM(T, 0xffe27a, { r: .2, m: .8, env: 1.3, e: 0x7a4a00, ei: .3 })); b.position.set(x, .85 + (big ? 1.3 : .95), z); g.add(b);
    }
    var gems = [0xe21f4a, 0x2f8bff, 0x34c46a, 0xe21f4a, 0x9b5de5, 0x2f8bff];
    for (var k = 0; k < 6; k++) { var an = k / 6 * Math.PI * 2 + .52, gm = new T.Mesh(new T.OctahedronGeometry(.17, 0), new T.MeshStandardMaterial({ color: gems[k], roughness: .1, metalness: .2, emissive: gems[k], emissiveIntensity: .35 })); gm.position.set(Math.sin(an) * 1.2, .42, Math.cos(an) * 1.2); gm.scale.set(1, 1.3, .8); gm.lookAt(gm.position.x * 3, .42, gm.position.z * 3); g.add(gm); }
    var vel = new T.Mesh(new T.SphereGeometry(1.0, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshToonMaterial({ color: 0xc41e4a, side: T.DoubleSide })); vel.position.y = .55; vel.scale.set(1, .85, 1); g.add(vel);
    return { group: g, tick: function (t) { g.position.y = Math.sin(t * 1.8) * .03; } };
  };

  /* ================= CLAPPERBOARD (Cinematic) ================= */
  B.clapper = function (T) {
    var g = new T.Group(), dark = TM(T, 0x26262e), white = TM(T, 0xfdfdfd), gold = TM(T, 0xffcc4d, { e: 0x7a4a00, ei: .2 });
    box(T, g, 2.6, 1.55, .22, dark, 0, 0, 0, .035);
    [-.45, -.05, .35].forEach(function (y, i) { box(T, g, 2.1 - i * .3, .06, .03, white, -.15 + i * -.0, y, .13, 0); });
    var star = E(T, g, .16, gold, .95, .42, .15, 1, 1, .3, 0, 5); star.rotation.z = .3;
    var bar = new T.Group(); bar.position.set(-1.3, .78, 0); g.add(bar);
    var arm = new T.Group(); arm.position.set(0, .0, .0); arm.rotation.z = .3; bar.add(arm);
    for (var i = 0; i < 8; i++) box(T, arm, .33, .42, .24, i % 2 ? white : dark, .17 + i * .325, .24, .02, .03);
    for (var j = 0; j < 8; j++) box(T, g, .325, .26, .24, j % 2 ? dark : white, -1.14 + j * .325, .66, 0, .02);
    return { group: g, tick: function (t) { arm.rotation.z = .08 + Math.max(0, Math.sin(t * 2.4)) * .38; } };
  };

  /* ================= BALLOONS (Interactive) ================= */
  B.balloons = function (T) {
    var g = new T.Group(), cols = [0xff5f93, 0x4aa8ff, 0xffd23f], bl = [];
    [[-.95, .75, 0, 0], [.95, .55, -.2, 1], [0, 1.15, .3, 2]].forEach(function (p) {
      var h = new T.Group(); h.position.set(p[0], p[1], p[2]); g.add(h);
      var m = TM(T, cols[p[3]]); E(T, h, .8, m, 0, .2, 0, .88, 1.05, .88, .04, 30);
      E(T, h, .14, basic(T, 0xffffff), -.32, .6, .6, .5, 1.5, .4, 0, 10);
      var kn = mk(T, new T.ConeGeometry(.12, .16, 12), m, 0); kn.position.y = -.68; kn.rotation.x = Math.PI; h.add(kn);
      var pts = [new T.Vector3(0, -.76, 0), new T.Vector3(.12, -1.3, 0), new T.Vector3(-.1, -1.9, 0), new T.Vector3(.0, -2.5, 0)];
      var st = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 12, .018, 5), basic(T, 0x7a6a78)); h.add(st);
      bl.push([h, p]);
    });
    return { group: g, tick: function (t) { bl.forEach(function (o, i) { o[0].position.y = o[1][1] + Math.sin(t * 1.6 + i * 1.7) * .1; o[0].rotation.z = Math.sin(t * 1.2 + i) * .06; }); } };
  };

  /* ================= ENVELOPE (Emotional) ================= */
  B.envelope = function (T) {
    var g = new T.Group(), body = TM(T, 0xf6d9b0), body2 = TM(T, 0xefc896), paper = TM(T, 0xffffff);
    var paperM = box(T, g, 1.9, 1.5, .05, paper, 0, .55, -.02, .02);
    [.95, .75, .55].forEach(function (y, i) { box(T, g, 1.3 - i * .25, .05, .02, TM(T, 0xff9fb8), -.15 + (i ? -.0 : 0), y + .06, .02, 0); });
    box(T, g, 2.6, 1.55, .2, body, 0, 0, 0, .03);
    var sh = new T.Shape(); sh.moveTo(-1.3, .78); sh.lineTo(1.3, .78); sh.lineTo(0, -.2); sh.lineTo(-1.3, .78);
    var fl = mk(T, new T.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }), body2, .03); fl.position.set(0, 0, .13); g.add(fl);
    var lo = new T.Shape(); lo.moveTo(-1.3, -.78); lo.lineTo(0, .1); lo.lineTo(1.3, -.78); var lw = mk(T, new T.ExtrudeGeometry(lo, { depth: .03, bevelEnabled: false }), body2, .02); lw.position.set(0, 0, .11); g.add(lw);
    var h = B.heart(T).group; h.scale.setScalar(.36); h.position.set(0, -.18, .3); g.add(h);
    g.rotation.z = -.05;
    return { group: g, tick: function (t) { var k = .36 * (1 + Math.pow(Math.max(0, Math.sin(t * 3.2)), 6) * .15); h.scale.setScalar(k); paperM.position.y = .55 + Math.max(0, Math.sin(t * 1.6)) * .12; } };
  };

  /* ================= POLAROIDS (Scrapbook) ================= */
  B.polaroids = function (T) {
    var g = new T.Group(), white = TM(T, 0xfffdf8), tape = new T.MeshToonMaterial({ color: 0xffe27a, transparent: true, opacity: .8 });
    function pol(x, rot, c1, c2, z) {
      var p = new T.Group(); p.position.set(x, 0, z); p.rotation.z = rot; g.add(p);
      box(T, p, 1.55, 1.85, .07, white, 0, 0, 0, .03);
      box(T, p, 1.28, 1.28, .08, TM(T, c1), 0, .13, .01, 0);
      var sun = E(T, p, .24, TM(T, 0xffffff), -.22, .38, .08, 1, 1, .3, 0, 14);
      var hill = E(T, p, .62, TM(T, c2), .12, -.3, .07, 1.2, .55, .3, 0, 18);
      var hh = B.heart(T).group; hh.scale.setScalar(.12); hh.position.set(.32, .5, .12); p.add(hh);
      var tp = new T.Mesh(new T.BoxGeometry(.55, .2, .03), tape); tp.position.set(0, .98, .06); tp.rotation.z = .08; p.add(tp);
      return p;
    }
    var a = pol(-.7, .18, 0xffb3c7, 0xff8fae, 0), b = pol(.75, -.14, 0xc9b8ff, 0x9d86ff, .2);
    return { group: g, tick: function (t) { a.rotation.z = .18 + Math.sin(t * 1.5) * .03; b.rotation.z = -.14 + Math.sin(t * 1.3 + 1) * .03; } };
  };

  /* ================= KAWAII GAME PROPS ================= */
  function flowerHead(T, g, x, y, z, col, r) {
    for (var i = 0; i < 5; i++) { var a = i / 5 * Math.PI * 2; E(T, g, r * .55, TM(T, col), x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, z, 1, 1, .7, .012, 12); }
    E(T, g, r * .45, TM(T, 0xffe14d), x, y, z + r * .15, 1, 1, .9, .012, 12);
  }
  B.flowercart = function (T) {
    var g = new T.Group(), teal = TM(T, 0x59cfe0), rim = TM(T, 0x2f9bd8), pot = TM(T, 0xe0765a);
    box(T, g, 2.5, .95, 1.4, teal, 0, .85, 0, .04);
    box(T, g, 2.6, .12, 1.5, rim, 0, 1.36, 0, .03);
    var sg = new T.Mesh(new T.PlaneGeometry(1.7, .55), new T.MeshBasicMaterial({ map: signTex(T, 'flower shop', '#ffffff', '#3b2a22') })); sg.position.set(0, .85, .72); g.add(sg);
    [-1, 1].forEach(function (s) { var w = new T.Group(); w.position.set(s * .85, .38, .78); g.add(w); var tire = new T.Mesh(new T.TorusGeometry(.38, .13, 10, 24), TM(T, 0x2f9bd8)); w.add(tire); var hub = new T.Mesh(new T.CylinderGeometry(.34, .34, .1, 20), TM(T, 0xb7ecf6)); hub.rotation.x = Math.PI / 2; w.add(hub); });
    var cols = [0xc8102c, 0xffc42e, 0xee7f9f, 0xb36cff, 0xffe6c2], fl = [];
    for (var i = 0; i < 5; i++) {
      var x = -1.0 + i * .5; cyl(T, g, .2, .15, .34, pot, x, 1.6, .1, .03, 14);
      cyl(T, g, .025, .025, .5, TM(T, 0x3fa24f), x, 1.95, .1, 0, 6);
      var h = new T.Group(); h.position.set(x, 2.3, .12); var rs = L.rose(T, cols[i]); rs.scale.setScalar(.36); h.add(rs); g.add(h); fl.push([h, i]);
      var lf = E(T, g, .1, TM(T, 0x3fa24f), x + .12, 1.9, .12, 1, 2, .3, 0, 10); lf.rotation.z = -.8;
    }
    return { group: g, noFit: true, tick: function (t) { fl.forEach(function (o) { o[0].rotation.z = Math.sin(t * 2 + o[1]) * .05; }); } };
  };
  B.cookietable = function (T) {
    var g = new T.Group(), wood = TM(T, 0xd9a066), cloth = TM(T, 0xfff3df), cookie = TM(T, 0xc98a4b), choc = TM(T, 0x4a2a1c);
    box(T, g, 2.6, .14, 1.4, cloth, 0, 1.0, 0, .035);
    [[-1.1, -.55], [1.1, -.55], [-1.1, .55], [1.1, .55]].forEach(function (p) { cyl(T, g, .07, .07, 1.0, wood, p[0], .5, p[1], .02, 8); });
    var sg = new T.Mesh(new T.PlaneGeometry(1.4, .5), new T.MeshBasicMaterial({ map: signTex(T, 'cookies', '#fff3df', '#7a3d1d') })); sg.position.set(0, .72, .72); g.add(sg);
    function cook(par, x, y, z, r, sd) {
      var c = E(T, par, r, TM(T, 0xd99a50), x, y, z, 1, .3, 1, .03, 24);
      var rim = new T.Mesh(new T.TorusGeometry(r * .92, r * .12, 8, 24), TM(T, 0xc4813a)); rim.rotation.x = Math.PI / 2; rim.position.set(x, y + r * .05, z); par.add(rim);
      for (var k = 0; k < 9; k++) { var a = k * 2.4 + sd, d = r * (.15 + ((k * 37 + sd * 11) % 60) / 100 * .65); E(T, par, r * .13, TM(T, 0x4a2a1c), x + Math.cos(a) * d, y + r * .3, z + Math.sin(a) * d, 1.2, .6, 1, 0, 7); }
      return c;
    }
    function plate(x, z, n) {
      cyl(T, g, .55, .45, .06, TM(T, 0xffffff), x, 1.1, z, .02, 24);
      for (var i = 0; i < n; i++) cook(g, x + (i % 2 ? .04 : -.04), 1.2 + i * .1, z + (i % 2 ? .02 : -.02), .4, i);
    }
    plate(-.7, .0, 4); plate(.55, .1, 3);
    var jar = cyl(T, g, .3, .3, .6, new T.MeshToonMaterial({ color: 0xcfeaff, transparent: true, opacity: .55 }), 1.0, 1.4, -.3, .02, 20);
    cyl(T, g, .33, .33, .1, TM(T, 0xff7a9a), 1.0, 1.74, -.3, .02, 20);
    for (var q = 0; q < 3; q++) cook(g, 1.0, 1.2 + q * .14, -.3, .24, q + 5);
    var big = cook(g, -.1, 1.45, -.35, .34, 3); big.parent.children.slice(-10).forEach(function (m) { m.rotation.x += 1.0; m.position.z += .02; });
    return { group: g, noFit: true, tick: function () { } };
  };
  B.plushshelf = function (T) {
    var g = new T.Group(), wood = TM(T, 0xe2a76a), back = TM(T, 0xfde4c8);
    box(T, g, 2.5, 2.0, .12, back, 0, 1.3, -.5, .03);
    [0.35, 1.45, 2.3].forEach(function (y) { box(T, g, 2.7, .12, 1.0, wood, 0, y, -.1, .03); });
    [-1.3, 1.3].forEach(function (x) { box(T, g, .12, 2.1, 1.0, wood, x, 1.35, -.1, .03); });
    var sg = new T.Mesh(new T.PlaneGeometry(1.5, .45), new T.MeshBasicMaterial({ map: signTex(T, 'plushies', '#fff3df', '#c2456f') })); sg.position.set(0, 2.55, .0); g.add(sg);
    var ks = ['bear', 'panda', 'rabbit', 'cat', 'dog', 'bear'], pos = [[-.7, 1.5], [.7, 1.5], [0, .4], [-.7, .4], [.7, .4], [0, 2.35]], tk = [];
    pos.forEach(function (p, i) { var a = B[ks[i]](T); var sc = .3; var pv = new T.Group(); var bb = new T.Box3().setFromObject(a.group); a.group.position.y = -bb.min.y; pv.add(a.group); pv.scale.setScalar(sc); pv.position.set(p[0], p[1] + .07, 0); g.add(pv); tk.push(a.tick); });
    return { group: g, noFit: true, tick: function (t) { tk.forEach(function (f) { f(t); }); } };
  };

  /* theme -> 3D icon kind */
  W.themeKind3d = function (k) { return ''; /* v7.2: themes are NOT 3D */ return { romantic: 'heart', kawaii: 'bear', pastel: 'cake', cinematic: 'clapper', luxury: 'crown', royal: 'rings', floral: 'bouquet', interactive: 'balloons', emotional: 'envelope', scrapbook: 'polaroids' }[k] || 'heart'; };
  H.kinds = Object.keys(B);
})();
