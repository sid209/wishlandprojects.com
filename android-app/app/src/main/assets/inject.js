/* Android WebView helper: routes <a download href="blob:..."> clicks (used by the
   wish video exporter) to the native WishoraAndroid bridge so files are saved
   to the device's Downloads folder. Desktop browsers download blob links by
   themselves; Android WebView does not, so we intercept them here. */
(function () {
  'use strict';
  if (window.__wishoraAndroidBridge) return;
  window.__wishoraAndroidBridge = true;

  function b64OfBlob(blob, id) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var u8 = new Uint8Array(fr.result);
        var CH = 768 * 1024;
        var i;
        for (i = 0; i < u8.length; i += CH) {
          var end = Math.min(i + CH, u8.length);
          var bin = '';
          for (var j = i; j < end; j++) bin += String.fromCharCode(u8[j]);
          window.WishoraAndroid.downloadChunk(id, btoa(bin));
        }
        window.WishoraAndroid.downloadEnd(id);
      } catch (e) {
        window.WishoraAndroid.downloadEnd(id);
      }
    };
    fr.onerror = function () { window.WishoraAndroid.downloadEnd(id); };
    fr.readAsArrayBuffer(blob);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('blob:') !== 0 || !a.hasAttribute('download')) return;
    e.preventDefault();
    e.stopPropagation();
    var name = a.getAttribute('download') || 'wishora-export';
    var id = String(Date.now()) + Math.floor(Math.random() * 1e6);
    try {
      window.WishoraAndroid.downloadStart(id, name, 'application/octet-stream');
      fetch(href).then(function (r) { return r.blob(); }).then(function (blob) {
        b64OfBlob(blob, id);
      }).catch(function () { window.WishoraAndroid.downloadEnd(id); });
    } catch (err) { /* ignore */ }
  }, true);
})();
