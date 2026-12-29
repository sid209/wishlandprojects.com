/* ===== audio.js - Audio Engine =====
   Original synthesized background tunes (no copyrighted music). NEVER autoplays:
   play() must be called from a user gesture. Supports play / pause / mute / volume.            */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var ctx = null, master = null, timer = null, track = null, trackId = null, step = 0, nextT = 0, muted = false, vol = 0.7, listeners = [];
  var dest = null, ducked = false, customUrl = '', customEl = null;
  function cvol() { return muted ? 0 : vol * (ducked ? .25 : 1); }
  function stopCustom() { if (customEl) { try { customEl.pause(); } catch (e) {} customEl = null; } }

  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  // chords as MIDI note arrays; pattern = chord-tone indexes per 8th note
  var TRACKS = {
    romantic: { bpm: 72, wave: 'sine', gain: 0.16, oct: 12, pat: [0, 1, 2, 3, 2, 1, 2, 3], bass: true,
      ch: [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 53]] },
    happy: { bpm: 116, wave: 'triangle', gain: 0.15, oct: 12, pat: [0, 2, 1, 2, 3, 2, 1, 2], bass: true,
      ch: [[48, 52, 55, 60], [53, 57, 60, 65], [55, 59, 62, 67], [48, 52, 55, 60]] },
    musicbox: { bpm: 88, wave: 'sine', gain: 0.14, oct: 24, pat: [0, 2, 1, 3, 2, 3, 1, 2], bass: false,
      ch: [[57, 60, 64, 67], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]] },
    cinematic: { bpm: 56, wave: 'triangle', gain: 0.12, oct: 0, pad: true,
      ch: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]] }
  };

  function emit() { listeners.forEach(function (f) { try { f(W.audio.state()); } catch (e) {} }); }
  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : vol * (ducked ? .25 : 1);
      var comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
      try { dest = ctx.createMediaStreamDestination(); comp.connect(dest); } catch (e) { dest = null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function note(m, t, dur, wave, g) {
    var o = ctx.createOscillator(), e = ctx.createGain();
    o.type = wave; o.frequency.value = hz(m);
    e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(g, t + 0.02);
    e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(e); e.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function tick() {
    if (!track) return;
    var spb = 60 / track.bpm, eighth = spb / 2;
    while (nextT < ctx.currentTime + 0.35) {
      var chordIdx = Math.floor(step / (track.pad ? 1 : 8)) % track.ch.length, ch = track.ch[chordIdx];
      if (track.pad) { ch.forEach(function (m) { note(m + 12, nextT, spb * 3.6, track.wave, track.gain * 0.5); }); nextT += spb * 4; }
      else {
        var k = step % 8; if (k === 0 && track.bass) note(ch[0] - 12, nextT, spb * 3, 'sine', track.gain * 1.3);
        note(ch[track.pat[k]] + track.oct, nextT, eighth * 2.4, track.wave, track.gain);
        nextT += eighth;
      }
      step++;
    }
  }

  W.audio = {
    tracks: Object.keys(TRACKS),
    /** the user's own uploaded song (data:audio URL). Plays only after a tap, like every other track. */
    setCustom: function (u) { var ok = typeof u === 'string' && u.indexOf('data:audio/') === 0; if ((ok ? u : '') !== customUrl) { if (trackId === 'custom') W.audio.stop(); customUrl = ok ? u : ''; } },
    hasCustom: function () { return !!customUrl; },
    /** Audio MediaStream used by the video export (synthesized tracks only; own songs need captureStream support). */
    captureStream: function (id) {
      if (id === 'custom') {
        if (!customUrl) return null; var a = new Audio(customUrl); a.loop = true; var cs = a.captureStream || a.mozCaptureStream; if (!cs) return null;
        a.play().catch(function () { }); customEl = a; trackId = 'custom'; return cs.call(a);
      }
      if (!TRACKS[id] || !ensure() || !dest) return null; return dest.stream;
    },
    state: function () { return { playing: !!track || !!customEl, trackId: trackId, muted: muted, volume: vol }; },
    onChange: function (f) { listeners.push(f); return function () { listeners = listeners.filter(function (x) { return x !== f; }); }; },
    /** Must be called from a click/tap handler. */
    play: function (id) {
      if (id === 'custom') {
        if (!customUrl) return false;
        clearInterval(timer); timer = null; track = null; stopCustom();
        try { customEl = new Audio(customUrl); customEl.loop = true; customEl.volume = cvol(); var pr = customEl.play(); if (pr && pr.catch) pr.catch(function () { customEl = null; trackId = null; emit(); W.toast && W.toast('Could not play this song on this device.'); }); } catch (e) { customEl = null; return false; }
        trackId = 'custom'; emit(); return true;
      }
      if (!TRACKS[id]) return false;
      stopCustom();
      if (!ensure()) return false;
      W.audio.pause(true);
      track = TRACKS[id]; trackId = id; step = 0; nextT = ctx.currentTime + 0.08;
      tick(); timer = setInterval(tick, 120); emit(); return true;
    },
    pause: function (silent) { clearInterval(timer); timer = null; track = null; stopCustom(); if (!silent) { trackId = trackId; emit(); } },
    stop: function () { clearInterval(timer); timer = null; track = null; stopCustom(); trackId = null; emit(); },
    toggle: function (id) { if ((track || customEl) && (!id || id === trackId)) { W.audio.pause(); return false; } return W.audio.play(id || trackId); },
    setMuted: function (m) { muted = !!m; if (customEl) customEl.volume = cvol(); if (master) master.gain.value = muted ? 0 : vol * (ducked ? .25 : 1); emit(); },
    setVolume: function (v) { vol = Math.max(0, Math.min(1, v)); if (customEl) customEl.volume = cvol(); if (master) master.gain.value = muted ? 0 : vol * (ducked ? .25 : 1); emit(); },
    /** lower music while a voice message plays */
    duck: function (on) { ducked = !!on; if (customEl) customEl.volume = cvol(); if (master) master.gain.value = muted ? 0 : vol * (ducked ? .25 : 1); }
  };
  try { vol = (W.settings.get().volume); } catch (e) {}
})();
