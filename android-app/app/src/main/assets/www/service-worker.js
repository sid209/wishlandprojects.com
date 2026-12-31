/* Wishora service worker - offline app shell with a safe update strategy.
   - Shell files are precached under a versioned cache name.
   - Navigation + same-origin GETs: network-first, fall back to cache (so updates always win when online).
   - When you ship a new version, bump CACHE_VERSION; old caches are deleted on activate.
   - The new worker waits until the page asks it to take over (no surprise reloads mid-wish). */
const CACHE_VERSION = 'wishora-v7-40';
const SHELL = [
  './', 'index.html', 'about.html', 'privacy.html', 'terms.html', 'manifest.webmanifest',
  'css/tokens.css', 'css/base.css', 'css/screens.css', 'css/wish.css', 'css/pastel.css', 'css/christmas.css', 'css/newyear.css', 'css/ads.css', 'css/static.css', 'assets/guide/g1_theme.webp', 'assets/guide/g2_preview.webp', 'assets/guide/g3_colours.webp', 'assets/guide/g4_adv.webp', 'assets/guide/g5_addpage.webp', 'assets/guide/g6_pencil.webp', 'assets/guide/g7_photos.webp', 'assets/guide/g9_gifts.webp', 'assets/guide/g10_game.webp', 'assets/guide/g11_save.webp', 'assets/guide/g12_share.webp', 'js/ads-config.js', 'js/core/ads.js',
  'data/catalog.js',
  'js/core/util.js', 'js/cloud-config.js', 'js/core/store.js', 'js/core/art.js', 'js/core/art2d.js', 'js/core/router.js', 'js/core/ui.js', 'js/core/wishes.js', 'js/core/app.js',
  'js/wish-engine/security.js', 'js/wish-engine/message.js', 'js/wish-engine/audio.js', 'js/wish-engine/videoexport.js', 'js/wish-engine/fx.js', 'js/wish-engine/media.js', 'js/wish-engine/share.js', 'js/wish-engine/scenes.js', 'js/wish-engine/words.js', 'js/wish-engine/words-hi.js', 'js/core/i18n.js', 'js/core/qr.js', 'js/core/hero3d.js', 'js/core/hero3d-more.js', 'js/wish-engine/kawaii3d.js', 'js/vendor/three.r128.min.js', 'js/screens/tour.js', 'js/wish-engine/kawaii-animals.js', 'js/wish-engine/kawaii.js', 'js/wish-engine/christmas.js', 'js/wish-engine/newyear-scenes.js', 'js/wish-engine/inlineedit.js', 'js/wish-engine/engine.js', 'js/core/cloud.js', 'js/core/geo.js', 'js/core/crash.js',
  'js/screens/splash.js', 'js/screens/auth.js', 'js/screens/home.js', 'js/screens/themes.js', 'js/screens/create.js', 'js/screens/preview.js', 'js/screens/play.js', 'js/screens/mywishes.js', 'js/screens/settings.js', 'js/screens/guide.js',
  'assets/christmas/christmas-house.webp', 'assets/christmas/fir.webp', 'assets/christmas/gift-blue.webp', 'assets/christmas/gift-green.webp', 'assets/christmas/gift-red.webp', 'assets/christmas/merry-christmas-sign.webp', 'assets/christmas/moon.webp', 'assets/christmas/reindeer-run-1.webp', 'assets/christmas/reindeer-run-2.webp', 'assets/christmas/reindeer-run-3.webp', 'assets/christmas/reindeer-run-4.webp', 'assets/christmas/santa-presenting.webp', 'assets/christmas/santa-sleigh.webp', 'assets/christmas/santa-thumbs-up.webp', 'assets/christmas/snowman.webp', 'assets/christmas/tree.webp', 'assets/christmas/village-strip.webp', 'assets/art/rings.webp', 'assets/art/couple.webp', 'assets/art/bq_white.webp', 'assets/art/bq_pink.webp', 'assets/art/bq_red.webp', 'assets/art/letter_redrose.webp', 'assets/art/letter_goldheart.webp',
  'themes/newyear/index.html', 'themes/newyear/style.css', 'themes/newyear/config.js', 'themes/newyear/sound.js', 'themes/newyear/art.js', 'themes/newyear/show.js', 'themes/newyear/newyear.js',
  'island-newyear/index.html', 'island-newyear/config.js', 'island-newyear/sound.js',
  'assets/icons/icon.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(SHELL)).catch(() => {}));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
