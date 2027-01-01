/* Sound effects built sample by sample (no audio files). Starts only after the first tap. */
(function () {
  'use strict';
  var ac = null, master, verb, wet, bank = {}, loops = {}, TAU = Math.PI * 2;
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function make(sec, fn) {
    var sr = ac.sampleRate, n = Math.ceil(sec * sr), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0);
    fn(d, sr, n);
    var peak = 0, i; for (i = 0; i < n; i++) peak = Math.max(peak, Math.abs(d[i]));
    if (peak > 0) for (i = 0; i < n; i++) d[i] *= .9 / peak;
    return b;
  }
  /* one-pole filtered noise: k near 0 = dull, near 1 = bright */
  function low(k) { var y = 0; return function () { y += k * (Math.random() * 2 - 1 - y); return y; }; }
  function high(k) { var l = low(k); return function () { var w = Math.random() * 2 - 1; return w - l() * 2; }; }
  /* random wood / paper crackles */
  function crackle(d, sr, from, to, perSec, amp) {
    for (var c = 0, total = (to - from) * perSec; c < total; c++) {
      var at = (rnd(from, to) * sr) | 0, len = (rnd(.0008, .007) * sr) | 0, a = amp * Math.pow(Math.random(), 2.5), h = high(rnd(.15, .6));
      for (var i = 0; i < len && at + i < d.length; i++) d[at + i] += h() * a * Math.exp(-5 * i / len);
    }
  }

  function build() {
    bank.scratch = make(.13, function (d, sr, n) { var h = high(.35), g = 0; for (var i = 0; i < n; i++) { if (i % 90 === 0) g = Math.random(); d[i] = h() * g * Math.sin(Math.PI * i / n); } });
    /* fire sounds are smooth on purpose: sharp pops sounded like gunshots */
    bank.ignite = make(1.1, function (d, sr, n) { var l = low(.22); for (var i = 0; i < n; i++) { var t = i / sr; d[i] = l() * Math.pow(Math.min(1, t / .25), 2) * Math.exp(-Math.max(0, t - .25) * 4); } });
    bank.fuse = make(2, function (d, sr, n) { var h = high(.18); for (var i = 0; i < n; i++) d[i] = h() * (.8 + .2 * Math.sin(TAU * 3.5 * i / sr)); });
    bank.burn = make(3, function (d, sr, n) { var l = low(.16); for (var i = 0; i < n; i++) d[i] = l() * (.75 + .25 * Math.sin(TAU * 2 * i / sr)); });
    bank.engine = make(3, function (d, sr, n) { var l = low(.02), m = low(.12); for (var i = 0; i < n; i++) d[i] = Math.tanh(l() * 5 + m() * .8) * (.85 + .15 * Math.sin(TAU * 17 * i / sr)); });
    bank.boom = make(3.4, function (d, sr, n) {
      var l = low(.045), m = low(.25), h = high(.4), ph = 0;
      for (var i = 0; i < n; i++) {
        var t = i / sr; ph += TAU * (38 + 90 * Math.exp(-t * 9)) / sr;
        d[i] = Math.tanh((Math.sin(ph) * 1.3 * Math.exp(-t * 3.2) + l() * 5 * Math.exp(-t * 2.1) + m() * 1.2 * Math.exp(-t * 7) + h() * Math.exp(-t * 60)) * Math.min(1, t * 900));
      }
    });
    bank.sparkle = make(1.8, function (d, sr) { crackle(d, sr, 0, .5, 90, .7); crackle(d, sr, .25, 1.4, 150, 1); crackle(d, sr, 1.2, 1.75, 50, .5); });
    bank.whistle = make(1.15, function (d, sr, n) {
      var h = high(.3), ph = 0;
      for (var i = 0; i < n; i++) { var t = i / sr, x = i / n; ph += TAU * (500 + 1900 * x * x + 35 * Math.sin(TAU * 27 * t)) / sr; d[i] = (Math.sin(ph) * .35 + h() * .3 * (.4 + x)) * Math.min(1, t * 12) * Math.min(1, (1 - x) * 5); }
    });
    bank.page = make(.6, function (d, sr, n) { var h = high(.2), g = 1; for (var i = 0; i < n; i++) { var x = i / n; if (i % 260 === 0) g = rnd(.25, 1); d[i] = h() * g * Math.pow(Math.sin(Math.PI * x), 1.6) * .7; } crackle(d, sr, .08, .45, 45, .5); });
    bank.key = make(.14, function (d, sr, n) { var h = high(.4); for (var i = 0; i < n; i++) { var t = i / sr; d[i] = Math.sin(TAU * 880 * t) * Math.exp(-t * 38) + Math.sin(TAU * 2410 * t) * .25 * Math.exp(-t * 60) + h() * .3 * Math.exp(-t * 400); } });
    bank.wrong = make(.35, function (d, sr, n) { for (var i = 0; i < n; i++) { var t = i / sr; d[i] = Math.tanh(Math.sin(TAU * 150 * t) * 3) * Math.exp(-t * 9) * (t % .17 < .11 ? 1 : 0); } });
    function bells(sec, notes, gap) {
      return make(sec, function (d, sr, n) {
        notes.forEach(function (f, k) {
          for (var i = (k * gap * sr) | 0, j = 0; i < n; i++, j++) { var t = j / sr; d[i] += (Math.sin(TAU * f * t) * Math.exp(-t * 3) + Math.sin(TAU * f * 2.76 * t) * .3 * Math.exp(-t * 7) + Math.sin(TAU * f * 5.4 * t) * .1 * Math.exp(-t * 12)) * Math.min(1, t * 500); }
        });
      });
    }
    bank.open = bells(1.6, [784, 988, 1319], .11);
    bank.party = bells(4.2, [523, 659, 784, 1047, 880, 1047, 1319, 1568, 1319, 2093], .24);
  }

  function unlock() {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        var comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.connect(ac.destination);
        master = ac.createGain(); master.gain.value = .9; master.connect(comp);
        var sr = ac.sampleRate, ir = ac.createBuffer(2, sr * 2, sr);
        for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c), l = low(.4); for (var i = 0; i < d.length; i++) d[i] = l() * Math.pow(1 - i / d.length, 3); }
        verb = ac.createConvolver(); verb.buffer = ir; wet = ac.createGain(); wet.gain.value = .5; verb.connect(wet); wet.connect(comp);
        build();
        document.addEventListener('visibilitychange', function () { if (ac) ac[document.hidden ? 'suspend' : 'resume'](); });
      }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) {}
  }
  function route(node, echo, pan) {
    var out = node;
    if (pan && ac.createStereoPanner) { var p = ac.createStereoPanner(); p.pan.value = pan; node.connect(p); out = p; }
    out.connect(master);
    if (echo) { var s = ac.createGain(); s.gain.value = echo; out.connect(s); s.connect(verb); }
  }
  var live = [];
  function stopAll() {
    live.forEach(function (s) { try { s.stop(); } catch (e) {} }); live = [];
    Object.keys(loops).forEach(function (k) { try { loops[k].s.stop(); loops[k].g.disconnect(); } catch (e) {} }); loops = {};
    if (verb) { var old = verb; verb = ac.createConvolver(); verb.buffer = old.buffer; verb.connect(wet); old.disconnect(); }
  }
  function play(name, vol, opt) {
    if (!ac || !bank[name]) return;
    opt = opt || {};
    var s = ac.createBufferSource(), g = ac.createGain(), at = ac.currentTime + (opt.delay || 0);
    s.buffer = bank[name]; s.playbackRate.value = opt.rate || 1; g.gain.value = vol === undefined ? 1 : vol;
    s.connect(g); route(g, opt.echo, opt.pan); s.start(at);
    live.push(s); s.onended = function () { var i = live.indexOf(s); if (i >= 0) live.splice(i, 1); };
  }
  /* call every frame while the fire is alive; it fades out by itself when the calls stop */
  function loop(name, vol) {
    if (!ac || !bank[name]) return;
    var L = loops[name], t = ac.currentTime;
    if (!L) {
      var s = ac.createBufferSource(), g = ac.createGain(); s.buffer = bank[name]; s.loop = true; g.gain.value = 0; s.connect(g); route(g, .08); s.start();
      L = loops[name] = { s: s, g: g };
    }
    L.g.gain.cancelScheduledValues(t); L.g.gain.setValueAtTime(L.g.gain.value, t);
    L.g.gain.linearRampToValueAtTime(vol, t + .08); L.g.gain.linearRampToValueAtTime(0, t + .45);
  }

  window.NYSound = { unlock: unlock, play: play, loop: loop, stopAll: stopAll, bank: bank };
})();
