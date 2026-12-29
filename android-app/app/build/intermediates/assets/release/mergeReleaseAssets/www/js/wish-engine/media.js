/* ===== media.js - Photo Engine + Voice Engine ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};

  /* ---------- YouTube link (embedded player, needs internet; nothing is downloaded or stored but the 11-char video id) ---------- */
  W.youtube = {
    parse: function (str) {
      str = String(str || '').trim(); if (!str || str.length > 300) return null;
      if (/^[\w-]{11}$/.test(str)) return str;
      var u; try { u = new URL(/^https?:\/\//i.test(str) ? str : 'https://' + str); } catch (e) { return null; }
      var h = u.hostname.replace(/^(www\.|m\.|music\.)/, ''), id = null;
      if (h === 'youtu.be') id = u.pathname.split('/')[1];
      else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
        if (u.pathname === '/watch') id = u.searchParams.get('v');
        else { var m = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/); id = m && m[1]; }
      }
      return id && /^[\w-]{11}$/.test(id) ? id : null;
    },
    embedUrl: function (id) { return 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1&modestbranding=1'; }
  };

  /* ---------- Own song (audio file -> data URL) ---------- */
  var SONG = { maxBytes: 2.5 * 1024 * 1024, types: ['audio/mpeg', 'audio/mp3', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm'] };
  W.song = {
    config: SONG,
    /** Resolves {name, dataUrl}. Rejects with Error(message) for the UI. */
    read: function (file) {
      return new Promise(function (resolve, reject) {
        if (!file) return reject(new Error('No file chosen.'));
        var okType = SONG.types.indexOf(file.type) >= 0 || /\.(mp3|m4a|aac|wav|ogg|oga|webm)$/i.test(file.name || '');
        if (!okType) return reject(new Error('Please pick an MP3, M4A, WAV or OGG audio file.'));
        if (file.size > SONG.maxBytes) return reject(new Error('This song is larger than 2.5 MB. Please pick a shorter or smaller file (a 1-2 minute MP3 works well).'));
        var fr = new FileReader();
        fr.onerror = function () { reject(new Error('Could not read this file. Try again.')); };
        fr.onload = function () {
          var u = String(fr.result || '');
          if (u.indexOf('data:') !== 0) return reject(new Error('Could not read this file.'));
          if (u.indexOf('data:audio/') !== 0) u = 'data:audio/mpeg' + u.slice(u.indexOf(';'));   // some browsers report an empty type
          var name = String(file.name || 'My song').replace(/\.[a-z0-9]+$/i, '').replace(/[<>]/g, '').slice(0, 40) || 'My song';
          resolve({ name: name, dataUrl: u });
        };
        fr.readAsDataURL(file);
      });
    }
  };

  /* ---------- Photos ---------- */
  var CFG = { max: 4, recommendedMin: 3, maxBytes: 10 * 1024 * 1024, types: ['image/jpeg', 'image/png', 'image/webp'], maxDim: 1000, quality: 0.82 };
  W.photos = {
    config: CFG,
    validate: function (file) {
      if (!file) return 'No file chosen.';
      var okType = CFG.types.indexOf(file.type) >= 0 || /^image\//.test(file.type || '') || (!file.type && /\.(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i.test(file.name || ''));
      if (!okType) return 'Please pick a photo (JPG, PNG or WebP).';
      if (file.size > CFG.maxBytes) return 'This photo is larger than 10 MB. Please pick a smaller one.';
      return null;
    },
    /** Reads + downsizes to a JPEG data URL. onProgress(0..1). Rejects with Error(message) so the UI can offer Retry. */
    process: function (file, onProgress) {
      return new Promise(function (resolve, reject) {
        var err = W.photos.validate(file); if (err) return reject(new Error(err));
        var fr = new FileReader();
        fr.onprogress = function (e) { if (e.lengthComputable && onProgress) onProgress(Math.min(.7, e.loaded / e.total * .7)); };
        fr.onerror = function () { reject(new Error('Could not read this file. Try again.')); };
        fr.onload = function () {
          var img = new Image();
          img.onerror = function () { reject(new Error('This photo format cannot be opened here (HEIC/AVIF?). Please pick a JPG, PNG or WebP photo.')); };
          img.onload = function () {
            try {
              var s = Math.min(1, CFG.maxDim / Math.max(img.width, img.height)), w = Math.round(img.width * s), h = Math.round(img.height * s);
              var c = document.createElement('canvas'); c.width = w; c.height = h;
              var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
              if (onProgress) onProgress(1);
              resolve(c.toDataURL('image/jpeg', CFG.quality));
            } catch (e) { reject(new Error('Could not process this photo.')); }
          };
          img.src = fr.result;
        };
        fr.readAsDataURL(file);
      });
    }
  };

  /* ---------- Voice ---------- */
  var MAX_SEC = 45;
  W.voice = {
    maxSec: MAX_SEC,
    supported: function () { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
    /** Microphone permission is requested ONLY inside start(), which the UI calls from a Record tap. */
    recorder: function (cb) {
      var rec = null, stream = null, chunks = [], t0 = 0, tick = null, stopped = false;
      function cleanup() { clearInterval(tick); if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
      return {
        async start() {
          if (!W.voice.supported()) { cb.onError('Voice recording is not supported on this browser. You can still create the wish without it.'); return; }
          try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
          catch (e) { cb.onError(e && e.name === 'NotAllowedError' ? 'Microphone permission was denied. You can allow it in browser settings, or continue without a voice message.' : 'No microphone could be opened.'); return; }
          var mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].filter(function (m) { return window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m); })[0];
          try { rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); } catch (e) { cleanup(); cb.onError('Recording could not start.'); return; }
          chunks = []; stopped = false;
          rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
          rec.onstop = function () {
            cleanup(); var dur = Math.round((Date.now() - t0) / 1000);
            if (!chunks.length) { cb.onError('Nothing was recorded. Try again.'); return; }
            var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }), fr = new FileReader();
            fr.onload = function () { cb.onDone({ dataUrl: fr.result, dur: dur, size: blob.size }); };
            fr.onerror = function () { cb.onError('Could not save the recording.'); };
            fr.readAsDataURL(blob);
          };
          t0 = Date.now(); rec.start(); cb.onStart();
          tick = setInterval(function () { var s = Math.floor((Date.now() - t0) / 1000); cb.onTick(s); if (s >= MAX_SEC) this.stop(); }.bind(this), 250);
        },
        stop() { if (rec && rec.state !== 'inactive' && !stopped) { stopped = true; rec.stop(); } },
        cancel() { stopped = true; try { if (rec && rec.state !== 'inactive') { rec.onstop = null; rec.stop(); } } catch (e) {} cleanup(); }
      };
    }
  };
})();
