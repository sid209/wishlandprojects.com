/* ===== kawaii3d.js (v7) - real 3D world for the Kawaii Walk game (Three.js, via W.hero3d.scene).
   kawaii.js keeps ALL game logic + 2D overlay (speech bubble, hearts, finger circle) and feeds this layer its state every frame.
   W.kawaii3d.create(host, {pal, scene, animal, plush}) -> {set(state), project(x,y,z), headPoint(), destroy()} or null (no WebGL). ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var GW = 450, GH = 800, INK = 0x43261d;

  function create(host, o) {
    var H = W.hero3d; if (!H || !H.scene || !H.lib || !H.supported()) return null;
    var api = { st: { stage: 'INTRO', p: 0, introT: 0, stopId: '', collected: {}, pose: 'walkBack', blink: false }, cam: null, head: null };
    var view = H.scene(host, function (T) { return build(T, o, api); });
    if (!view) return null;
    api.destroy = view.destroy;
    api.set = function (s) { var k; for (k in s) api.st[k] = s[k]; };
    api.project = function (x, y, z) { var v = new window.THREE.Vector3(x, y, z).project(api.cam); return { x: (v.x * .5 + .5) * GW, y: (-v.y * .5 + .5) * GH }; };
    api.headPoint = function () { var p = new window.THREE.Vector3(); api.head.getWorldPosition(p); return api.project(p.x, p.y + 1.15, p.z); };
    return api;
  }

  function build(T, o, api) {
    var L = W.hero3d.lib, B = L.B, TM = L.TM, mk = L.mk, E = L.E, KAW = L.KAW, pal = o.pal;
    var scene = new T.Scene(), cam = new T.PerspectiveCamera(50, GW / GH, .1, 200);
    cam.position.set(0, 3.5, 11.2); cam.lookAt(0, 1.5, 0); api.cam = cam;

    /* sky gradient + intro colour */
    var sc = document.createElement('canvas'); sc.width = 8; sc.height = 256; var sx = sc.getContext('2d'), sg = sx.createLinearGradient(0, 0, 0, 256);
    sg.addColorStop(0, pal.sky[0]); sg.addColorStop(.22, pal.sky[1]); sg.addColorStop(.42, pal.sky[2]); sg.addColorStop(1, pal.sky[2]); sx.fillStyle = sg; sx.fillRect(0, 0, 8, 256);
    var skyTex = new T.CanvasTexture(sc); skyTex.encoding = T.sRGBEncoding; var introCol = new T.Color(pal.bg);
    scene.background = introCol; scene.fog = new T.Fog(new T.Color(pal.sky[2]), 26, 62);

    scene.add(new T.HemisphereLight(0xffffff, 0x9a8070, .5));
    var dl = new T.DirectionalLight(0xffffff, .5); dl.position.set(3, 6, 6); scene.add(dl);

    var world = new T.Group(); world.visible = false; scene.add(world);
    var gcol = new T.Color(pal.hill).multiplyScalar(.85);
    var ground = new T.Mesh(new T.PlaneGeometry(160, 160), new T.MeshToonMaterial({ color: gcol })); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -50); world.add(ground);
    var road = new T.Mesh(new T.PlaneGeometry(2.3, 130), new T.MeshToonMaterial({ color: new T.Color(pal.path) })); road.rotation.x = -Math.PI / 2; road.position.set(0, .01, -52); world.add(road);
    [-1, 1].forEach(function (s) { var e = new T.Mesh(new T.PlaneGeometry(.09, 130), new T.MeshBasicMaterial({ color: INK })); e.rotation.x = -Math.PI / 2; e.position.set(s * 1.15, .02, -52); world.add(e); });

    /* far scenery: hills, sun, clouds, stars */
    var hillM = TM(T, new T.Color(pal.hill).multiplyScalar(.95).getHex());
    [[-16, 6, -48, 15, 6, 9], [14, 5, -52, 17, 7, 9], [0, 4, -64, 24, 8, 9]].forEach(function (h) { var m = mk(T, new T.SphereGeometry(1, 32, 18), hillM, .012); m.position.set(h[0], h[1] - 4.5, h[2]); m.scale.set(h[3], h[4], h[5]); world.add(m); });
    var sunc = document.createElement('canvas'); sunc.width = sunc.height = 128; var su = sunc.getContext('2d'), sgr = su.createRadialGradient(64, 64, 4, 64, 64, 64);
    sgr.addColorStop(0, pal.sun[0]); sgr.addColorStop(.62, pal.sun[1]); sgr.addColorStop(1, pal.sun[2]); su.fillStyle = sgr; su.fillRect(0, 0, 128, 128);
    var sun = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(sunc), transparent: true, depthWrite: false, fog: false })); sun.position.set(-13, 6.5, -58); sun.scale.set(30, 30, 1); world.add(sun);
    var clouds = new T.Group(); world.add(clouds);
    [[-16, 17, -58, pal.cloud1], [10, 20, -60, pal.cloud2], [20, 14, -56, pal.cloud1], [-4, 22, -62, pal.cloud2]].forEach(function (c) {
      var g = new T.Group(); g.position.set(c[0], c[1], c[2]);
      [[0, 0, 4.2], [4.5, -.6, 3.4], [-4.5, -.9, 3], [2, 2, 3]].forEach(function (b) { var m = new T.Mesh(new T.SphereGeometry(b[2], 16, 12), new T.MeshBasicMaterial({ color: new T.Color(c[3]), fog: false })); m.position.set(b[0], b[1], 0); g.add(m); });
      clouds.add(g);
    });
    var stars = null;
    if (o.scene === 'night') {
      var sp = new Float32Array(90 * 3); for (var i = 0; i < 90; i++) { sp[i * 3] = (Math.random() - .5) * 90; sp[i * 3 + 1] = 12 + Math.random() * 22; sp[i * 3 + 2] = -60; }
      var sgeo = new T.BufferGeometry(); sgeo.setAttribute('position', new T.BufferAttribute(sp, 3)); stars = new T.Points(sgeo, new T.PointsMaterial({ color: 0xffffff, size: .9, map: L.dot(T), transparent: true, depthWrite: false, fog: false })); world.add(stars);
    }

    /* scrolling scenery: path marks, bushes, trees, flowers */
    var LOOP = 46, items = [];
    function item(obj, x, base, y) { obj.position.set(x, y || 0, 0); world.add(obj); items.push({ o: obj, base: base, x: x, y: y || 0 }); }
    for (var i = 0; i < 15; i++) { var mark = new T.Mesh(new T.PlaneGeometry(1.9, .07), new T.MeshBasicMaterial({ color: 0xc9b69c })); mark.rotation.x = -Math.PI / 2; item(mark, (i % 2 ? .1 : -.1), i * (LOOP / 15), .02); }
    var greens = [0x4eaf45, 0x62c455, 0x3f9a46].map(function (c) { return TM(T, new T.Color(pal.hill).lerp(new T.Color(c), .35).multiplyScalar(.85).getHex()); });
    var trunkM = TM(T, 0x8a5a33);
    for (var j = 0; j < 14; j++) {
      var side = j % 2 ? 1 : -1, base = j * (LOOP / 14) + (j % 3) * .9, x = side * (2.7 + (j * 1.37) % 3.2), g = new T.Group();
      if (j % 3 === 0) { var tr = mk(T, new T.CylinderGeometry(.16, .22, 1.2, 8), trunkM, .03); tr.position.y = .6; g.add(tr); var cr = mk(T, new T.SphereGeometry(.95, 18, 14), greens[j % 3], .025); cr.position.y = 1.7; g.add(cr); }
      else { var bs = mk(T, new T.SphereGeometry(.6, 16, 12), greens[j % 3], .03); bs.scale.set(1.2, .8, 1); bs.position.y = .4; g.add(bs); }
      item(g, x, base, 0);
    }
    var fcols = [0xffffff, 0xffd23f, 0xff8fb8, 0xb894ff];
    for (var k = 0; k < 26; k++) { var fm = new T.Mesh(new T.SphereGeometry(.1, 8, 6), new T.MeshBasicMaterial({ color: fcols[k % 4] })); item(fm, (k % 2 ? 1 : -1) * (1.9 + (k * .73) % 4.5), (k * 1.77) % LOOP, .08); }

    /* character */
    function norm(grp, h) { var bb = new T.Box3().setFromObject(grp), sz = bb.getSize(new T.Vector3()), c = bb.getCenter(new T.Vector3()); grp.position.set(-c.x, -bb.min.y, -c.z); var p = new T.Group(); p.add(grp); p.scale.setScalar(h / sz.y); return p; }
    var ch = B[KAW[o.animal] || 'dog'](T), chP = norm(ch.group, 1.55), char = new T.Group(); char.add(chP); char.position.set(-.7, 0, 5.2); scene.add(char);
    api.head = new T.Object3D(); api.head.position.set(0, 1.55, 0); char.add(api.head);
    var cs = new T.Mesh(new T.PlaneGeometry(2.4, 2.4), new T.MeshBasicMaterial({ map: L.shadowTex(T, '40,20,10', .5), transparent: true, depthWrite: false })); cs.rotation.x = -Math.PI / 2; cs.position.set(0, .02, 0); char.add(cs);

    /* stop props */
    var props = {}, pdef = { flowers: ['flowercart', 1.0], cookies: ['cookietable', 1.0], plushie: ['plushshelf', .95] };
    Object.keys(pdef).forEach(function (id) { var ob = B[pdef[id][0]](T), g = new T.Group(); g.add(ob.group); g.scale.setScalar(.55 * pdef[id][1]); g.visible = false; scene.add(g); props[id] = { g: g, ob: ob }; });

    /* collected mini gifts */
    var gifts = {}, gdefs = {
      flowers: function () { var b = B.bouquet(T); return norm(b.group, 1.0); },
      cookies: function () { var g = new T.Group(); g.add(mk(T, new T.CylinderGeometry(.5, .42, .06, 22), TM(T, 0xffffff), .03)); for (var i = 0; i < 3; i++) { var x = (i - 1) * .24, y = .1 + i * .02, c = E(T, g, .27, TM(T, 0xd99a50), x, y, (i % 2) * .06, 1, .3, 1, .03, 20); for (var k = 0; k < 6; k++) E(T, g, .035, TM(T, 0x4a2a1c), x + Math.cos(k * 2.2 + i) * .13, y + .08, (i % 2) * .06 + Math.sin(k * 2.2 + i) * .13, 1.2, .6, 1, 0, 6); } return norm(g, .55); },
      plushie: function () { var a = B[KAW[o.plush] || KAW[o.animal] || 'bear'](T); return norm(a.group, .95); }
    }, gx = { flowers: .45, cookies: 1.05, plushie: 1.65 };
    Object.keys(gdefs).forEach(function (id) { var g = gdefs[id](); g.visible = false; g.userData.s = g.scale.x; g.position.set(gx[id], 0, 5.6); scene.add(g); gifts[id] = { g: g, k: 0, s: g.scale.x }; });
    var hrt = B.heart(T).group, hp = new T.Group(); hp.add(hrt); hp.scale.setScalar(.5); hp.visible = false; hp.position.set(-.7, 3.1, 5.2); scene.add(hp);

    var scroll = 0, prevP = 0, yaw = 0, introDone = 0;
    function ease(a, b, k) { return a + (b - a) * k; }
    function tick(t, dt) {
      var s = api.st, stage = s.stage, walking = stage === 'WALK';
      var intro = stage === 'INTRO'; world.visible = !intro; scene.background = intro ? introCol : skyTex; scene.fog.near = intro ? 999 : 26; scene.fog.far = intro ? 1000 : 62;
      /* scroll with walk progress */
      if (walking) { var dp = s.p - prevP; if (dp > 0) scroll += dp * 37.4; }
      prevP = s.p;
      items.forEach(function (it) { var z = (((it.base + scroll) % LOOP) + LOOP) % LOOP - 36; it.o.position.z = z; });
      /* props */
      Object.keys(props).forEach(function (id) {
        var pr = props[id], on = !intro && s.stopId === id && (stage === 'WALK' || stage === 'STOP');
        pr.g.visible = on; if (!on) return; var p = stage === 'STOP' ? 1 : s.p;
        pr.g.position.set(1.4, 0, -34 + 37.4 * Math.min(1, p)); pr.g.rotation.y = -.5; pr.ob.tick(t);
      });
      /* character pose */
      var ty = Math.PI, px = -.7, bob = 0, roll = 0;
      if (intro) { var e = Math.min(1, (s.introT || 0) / 1.1); e = 1 - Math.pow(1 - e, 3); px = -4.2 + e * 3.4; ty = .25; bob = (e > .85 ? Math.abs(Math.sin(t * 8)) * .08 : 0); roll = e > .85 ? Math.sin(t * 8) * .1 : 0; }
      else if (walking) { ty = (s.pose === 'walkFrontLook') ? 2.5 : Math.PI; bob = Math.abs(Math.sin(t * 8.5)) * .13; roll = Math.sin(t * 8.5) * .07; }
      else { ty = (stage === 'STOP') ? -.35 : 0; bob = Math.abs(Math.sin(t * 5)) * .05; roll = Math.sin(t * 3) * .03; if (stage === 'FINALE') { bob = Math.abs(Math.sin(t * 6)) * .12; } }
      yaw += (ty - yaw) * Math.min(1, dt * 7); char.rotation.y = yaw; char.rotation.z = roll; char.position.x += (px - char.position.x) * Math.min(1, dt * 8); char.position.y = bob;
      ch.tick(t);
      /* gifts */
      Object.keys(gifts).forEach(function (id) { var g = gifts[id], on = !intro && !!(s.collected && s.collected[id]); g.k += ((on ? 1 : 0) - g.k) * Math.min(1, dt * 8); g.g.visible = g.k > .02; var kk = g.k * (1 + Math.sin(g.k * Math.PI) * .25); g.g.scale.setScalar(g.s * kk); g.g.position.y = Math.abs(Math.sin(t * 2 + gx[id])) * .04; g.g.rotation.y = Math.sin(t * 1.2 + gx[id]) * .3; });
      hp.visible = stage === 'FINALE'; if (hp.visible) { var kb = .5 * (1 + Math.pow(Math.max(0, Math.sin(t * 3.2)), 6) * .12); hp.scale.setScalar(kb); hp.rotation.y = Math.sin(t * 1.4) * .5; hp.position.y = 3.1 + Math.sin(t * 2) * .08; }
      if (stars) stars.material.opacity = .6 + Math.sin(t * 2) * .3;
      clouds.position.x = Math.sin(t * .15) * 2;
    }
    return { scene: scene, cam: cam, tick: tick };
  }

  W.kawaii3d = { create: create };
})();
