'use strict';
// Original music and soft effects made in the browser: no audio files needed.
const Sound = (() => {
  let ac, out, timer, step = 0, next = 0, muted = false;
  const hz = n => 440*Math.pow(2, (n-69)/12);
  function tone(n, at, len, vol, type = 'sine') {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = hz(n);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + Math.min(.04, len/4));
    g.gain.exponentialRampToValueAtTime(.0001, at + len);
    o.connect(g).connect(out); o.start(at); o.stop(at + len + .05);
  }
  const chords = [[48,55,64],[45,52,60],[41,48,57],[43,50,59]];
  const tune = [76,0,79,81, 79,0,76,0, 72,0,76,79, 76,0,0,0,  72,0,69,72, 77,0,76,72, 74,0,79,83, 81,79,0,0];
  function schedule() {
    while (next < ac.currentTime + .4) {
      if (step % 8 === 0) for (const n of chords[(step/8|0) % 4]) tone(n, next, 3.1, .045, 'triangle');
      const n = tune[step % tune.length];
      if (n) { tone(n, next, 1.1, .085); tone(n+12, next, .5, .018); }
      next += .375; step++;
    }
  }
  function noise(len, vol, freq) {
    if (!ac) return;
    const n = Math.floor(ac.sampleRate*len), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random()*2-1)*(1-i/n);
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    src.connect(f).connect(g).connect(out); src.start();
  }
  return {
    start() {
      try {
        if (!ac) {
          const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
          ac = new AC(); out = ac.createGain(); out.gain.value = muted ? 0 : 1; out.connect(ac.destination);
          next = ac.currentTime + .1; timer = setInterval(schedule, 100);
          document.addEventListener('visibilitychange', () => document.hidden ? ac.suspend() : ac.resume());
        }
        ac.resume();
      } catch (e) {}
    },
    toggle() { muted = !muted; if (out) out.gain.value = muted ? 0 : 1; return muted; },
    tick() { if (ac) tone(88, ac.currentTime, .25, .12); },
    midnight() { if (ac) [72,76,79,84,88,91].forEach((n, i) => tone(n, ac.currentTime + i*.09, 2.2, .1)); },
    sparkle() { if (ac) for (let i = 0; i < 4; i++) tone(91 + [0,2,4,7,9][Math.random()*5|0], ac.currentTime + i*.05, .3, .025); },
    whistle() { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1500, t + .7); g.gain.setValueAtTime(.02, t); g.gain.exponentialRampToValueAtTime(.0001, t + .75); o.connect(g).connect(out); o.start(t); o.stop(t + .8); },
    pop() { noise(.07, .16, 1800); },
    hiss() { noise(.4, .035, 5000); },
    chime() { if (ac) [79,86].forEach((n, i) => tone(n, ac.currentTime + i*.08, .7, .09)); },
  };
})();
