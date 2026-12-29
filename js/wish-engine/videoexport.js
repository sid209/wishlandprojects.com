/* ===== videoexport.js - "Download as video" =====
   Builds a ~25 second slideshow video IN THE BROWSER (canvas + MediaRecorder): title, photos, message, sign-off,
   with the chosen music when the browser allows it. Output is MP4 where the browser can record MP4, otherwise WebM.
   Honest limit: it is a styled slideshow of the wish, not a recording of every interactive scene. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var VW = 540, VH = 960, FPS = 30;

  function pickMime() {
    var list = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    if (!window.MediaRecorder) return null;
    for (var i = 0; i < list.length; i++) { try { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; } catch (e) { } }
    return null;
  }
  function loadImg(src) { return new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }
  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur); return lines;
  }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }

  /** opts: {occasionId, themeId, data, onProgress(0..1), signal:{cancelled}} -> Promise<{blob, ext, mime}> */
  W.videoExport = {
    supported: function () { return !!(pickMime() && HTMLCanvasElement.prototype.captureStream); },
    make: async function (opts) {
      var mime = pickMime(); if (!mime || !HTMLCanvasElement.prototype.captureStream) throw new Error('This browser cannot create videos. Try Chrome or a recent Safari.');
      var C = W.catalog, o = C.occasion(opts.occasionId), th = C.theme(opts.themeId), d = opts.data || {}, cu = (d.custom || {});
      var p = Object.assign({}, th.pal, cu.pal || {}), name = d.recipient || 'You';
      var title = String(o.celebrateTitle || o.headline || 'Happy Wishes!').replace('{name}', name);
      var imgs = (await Promise.all((d.photos || []).slice(0, 4).map(loadImg))).filter(Boolean);
      var sentences = String(d.message || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').filter(Boolean), chunks = [], i;
      for (i = 0; i < sentences.length && chunks.length < 4; i += 2) chunks.push(sentences.slice(i, i + 2).join(' '));
      if (!chunks.length) chunks = ['Wishing you a day full of love and joy.'];
      var scenes = [{ k: 'title', t: 3.2 }];
      imgs.forEach(function (im, k) { scenes.push({ k: 'photo', t: 3.2, im: im, n: k }); });
      chunks.forEach(function (c) { scenes.push({ k: 'text', t: 3.6, s: c }); });
      scenes.push({ k: 'end', t: 3.4 });
      var total = scenes.reduce(function (a, s) { return a + s.t; }, 0), acc = 0; scenes.forEach(function (s) { s.at = acc; acc += s.t; });

      var cv = document.createElement('canvas'); cv.width = VW; cv.height = VH; var ctx = cv.getContext('2d');
      var stream = cv.captureStream(FPS), audioOn = false, music = d.music && d.music !== 'none' ? d.music : '';
      if (music && W.audio && W.audio.captureStream) {
        try { var as = W.audio.captureStream(music); if (as) { as.getAudioTracks().forEach(function (t) { stream.addTrack(t); }); audioOn = true; } } catch (e) { }
      }
      var rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 2500000 }), chunksOut = [];
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunksOut.push(e.data); };
      var done = new Promise(function (res, rej) { rec.onstop = res; rec.onerror = function (e) { rej(e.error || new Error('Recording failed')); }; });

      function bg(t) {
        var g = ctx.createLinearGradient(0, 0, VW * .3, VH); g.addColorStop(0, p.bg1); g.addColorStop(1, p.bg2); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
        ctx.globalAlpha = .18; ctx.fillStyle = p.glow || '#fff';
        for (var k = 0; k < 14; k++) { var x = (k * 97 + t * 14 * (k % 3 + 1)) % VW, y = VH - ((k * 211 + t * 40 * (k % 4 + 1)) % VH), r = 6 + (k % 4) * 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
      var dark = (function () { function l(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) / 255; } return (l(p.bg1) + l(p.bg2)) / 2 < .58; })();
      var ink = dark ? '#ffffff' : '#3a2a3a', accent = p.accent || '#ffd666';
      function text(str, x, y, size, font, color, maxW, lh) {
        ctx.font = size + 'px ' + font; ctx.fillStyle = color; ctx.textAlign = 'center';
        var lines = maxW ? wrap(ctx, str, maxW) : [str]; lines.forEach(function (ln, k) { ctx.fillText(ln, x, y + k * (lh || size * 1.25)); }); return lines.length;
      }
      var SCRIPT = '"Dancing Script","Segoe Script","Brush Script MT",cursive', SANS = '"Poppins","Segoe UI",Arial,sans-serif';
      function draw(t) {
        bg(t); var s = scenes[scenes.length - 1]; for (var k = 0; k < scenes.length; k++) if (t >= scenes[k].at) s = scenes[k];
        var lt = t - s.at, a = ease(lt / .6) * ease((s.t - lt) / .6); ctx.save(); ctx.globalAlpha = a;
        if (s.k === 'title') {
          text(o.short || '', VW / 2, 330, 26, SANS, accent, 0); text(title, VW / 2, 420, 58, SCRIPT, ink, VW - 90, 70);
          text(d.age ? 'Turning ' + d.age : '', VW / 2, 640, 28, SANS, ink, 0);
          text('from ' + (d.sender || 'someone special'), VW / 2, 720, 30, SCRIPT, accent, 0);
        } else if (s.k === 'photo') {
          var im = s.im, z = 1 + lt * .02, bw = 400, bh = 480, x = (VW - bw) / 2, y = 190; ctx.translate(VW / 2, VH / 2); ctx.rotate((s.n % 2 ? 1 : -1) * .035); ctx.translate(-VW / 2, -VH / 2);
          ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.fillRect(x - 16, y - 16, bw + 32, bh + 90); ctx.shadowBlur = 0;
          ctx.save(); ctx.beginPath(); ctx.rect(x, y, bw, bh); ctx.clip();
          var sc = Math.max(bw / im.width, bh / im.height) * z, iw = im.width * sc, ih = im.height * sc; ctx.drawImage(im, x + (bw - iw) / 2, y + (bh - ih) / 2, iw, ih); ctx.restore();
          text((cu.photo && cu.photo.label || 'Memory') + ' ' + (s.n + 1), VW / 2, y + bh + 52, 32, SCRIPT, '#6b4a5a', 0);
        } else if (s.k === 'text') {
          ctx.fillStyle = dark ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.6)'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(40, 250, VW - 80, 460, 28); else ctx.rect(40, 250, VW - 80, 460); ctx.fill();
          text('Dear ' + name + ',', VW / 2, 320, 40, SCRIPT, accent, 0); text(s.s, VW / 2, 400, 30, SCRIPT, ink, VW - 140, 46);
        } else {
          text(d.signoff || 'With love,', VW / 2, 400, 52, SCRIPT, ink, VW - 80, 64); text(d.sender || '', VW / 2, 500, 64, SCRIPT, accent, VW - 80, 70);
          ctx.font = '90px serif'; ctx.textAlign = 'center'; ctx.fillStyle = accent; ctx.fillText('♥', VW / 2, 640 + Math.sin(t * 4) * 8);
        }
        ctx.restore();
        ctx.fillStyle = dark ? 'rgba(255,255,255,.55)' : 'rgba(60,40,60,.5)'; ctx.font = '16px ' + SANS; ctx.textAlign = 'center'; ctx.fillText('Made with Wishora', VW / 2, VH - 28);
      }
      draw(0); rec.start(250);
      if (audioOn && music !== 'custom' && W.audio.play) { try { W.audio.play(music); } catch (e) { } }
      var t0 = performance.now(), sig = opts.signal || {};
      await new Promise(function (res) {
        (function tick() {
          var t = (performance.now() - t0) / 1000;
          if (sig.cancelled || t >= total) return res();
          draw(t); if (opts.onProgress) opts.onProgress(Math.min(.99, t / total)); requestAnimationFrame(tick);
        })();
      });
      draw(total - .01); rec.stop(); await done;
      if (audioOn && W.audio.stop) { try { W.audio.stop(); } catch (e) { } }
      if (sig.cancelled) throw new Error('Cancelled');
      var blob = new Blob(chunksOut, { type: mime.split(';')[0] }), ext = /mp4/.test(mime) ? 'mp4' : 'webm';
      if (opts.onProgress) opts.onProgress(1);
      return { blob: blob, ext: ext, mime: mime, audio: audioOn };
    }
  };
})();
