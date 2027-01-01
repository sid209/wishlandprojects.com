/* ===== share.js - Share Engine: unguessable link, copy, native share (copy fallback), targets ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.share = {
    link: function (id) {
      /* The receiver link must point at the PUBLIC app (cloudConfig.site) - not at whatever
         origin the app happens to run on (the Android app's internal appassets origin opens
         nowhere else), and not at the API host. Without a configured site, use this page. */
      var cfg = W.cloudConfig || {}, base = cfg.site || '';
      if (!base) base = (W.cloud && W.cloud.enabled()) ? W.cloud.base() : location.href.split('#')[0];
      return base.replace(/\/+$/, '') + '/#/w/' + encodeURIComponent(id);
    },
    whatsapp: function (text, url) { return 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url); },
    async copy(text) {
      try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
      try {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy'); ta.remove(); return ok;
      } catch (e) { return false; }
    },
    /** Native share sheet when available; otherwise copies the link. Returns 'shared' | 'copied' | 'cancelled' | 'failed' */
    async native(title, text, url) {
      if (navigator.share) {
        try { await navigator.share({ title: title, text: text, url: url }); return 'shared'; }
        catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
      }
      return (await W.share.copy(url)) ? 'copied' : 'failed';
    },
    targets: function (text, url) {
      var t = encodeURIComponent(text + ' ' + url);
      return [
        { name: 'WhatsApp', href: 'https://wa.me/?text=' + t },
        { name: 'Telegram', href: 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text) },
        { name: 'SMS', href: 'sms:?&body=' + t },
        { name: 'Email', href: 'mailto:?subject=' + encodeURIComponent('A surprise wish for you') + '&body=' + t }
      ];
    }
  };
})();
