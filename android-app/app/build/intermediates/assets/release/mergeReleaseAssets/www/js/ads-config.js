/* ===== ads-config.js - the ONLY file you edit to switch from demo ads to real Google AdSense =====
   1) mode: 'demo' (grey placeholder boxes, nothing is loaded from Google)
            'live' (real AdSense, only after the visitor accepts the ad notice)
            'off'  (no ad boxes at all)
   2) client: your publisher id from AdSense, looks like  ca-pub-1234567890123456
   3) slots : create one "Display ad" (responsive) per place in AdSense > Ads > By ad unit,
              paste each ad unit's numeric slot id below.
   Also upload ads.txt (root of your domain) with your real publisher id. See README > "Ads".          */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  W.adsConfig = {
    mode: 'demo',
    client: 'ca-pub-XXXXXXXXXXXXXXXX',
    slots: { home: '0000000000', wishes: '0000000000', about: '0000000000', guide: '0000000000' },
    /* Google's OFFICIAL TEST ids (AdMob). They always serve a labelled "Test Ad" and never earn money.
       IMPORTANT: these are AdMob (Android SDK) ids - the web AdSense script above cannot use them.
       The Android app (android-app/) loads the test BANNER natively in MainActivity; replace the
       banner id there AND the app id in AndroidManifest.xml with your real AdMob ids when ready. */
    admobTest: {
      appId: 'ca-app-pub-3940256099942544~3347511713',
      banner: 'ca-app-pub-3940256099942544/6300978111',
      interstitial: 'ca-app-pub-3940256099942544/1033173712',
      rewarded: 'ca-app-pub-3940256099942544/5224354917',
      nativeAdvanced: 'ca-app-pub-3940256099942544/2247696110'
    },
    /* Full-screen "interstitial" ad: once when the app opens, then on in-app Back buttons, never more often than every 2-3 minutes.
       Demo only: Google AdSense does NOT allow custom pop-up/overlay ads (use Google's own Auto ads > Vignette instead).
       For another network (e.g. Adsterra) set demoOnly:false and fill renderReal(container, done). */
    /* Temporarily disabled on request - set enabled back to true to bring the full-screen ads back. */
    interstitial: { enabled: false, demoOnly: true, onOpen: true, openDelaySec: 30, onBack: true, gapMinSec: 120, gapMaxSec: 180, closeAfterSec: 3, renderReal: null }
  };
})();
