/* ===== cloud-config.js - the ONLY file you edit to change the sharing backend =====
   enabled: true  -> shared wishes are published online and links open on any device
   base   : the public address of the deployed Wishora API (Cloudflare Pages + KV) - wishes are stored there
   site   : the public address of the app itself - the receiver link points here (https://<app>/#/w/<id>)
   Set enabled:false to go back to on-device-only links. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.cloudConfig = { enabled: true, base: 'https://wishora-app.pages.dev', site: 'https://wishlandprojects.com/wishora/' };
})();
