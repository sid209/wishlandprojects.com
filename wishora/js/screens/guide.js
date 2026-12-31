/* ===== guide.js - Theme editing guide (/guide) with screenshots ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var STEPS = [
    ['g1_theme', 'Create in 3 taps', 'Pick an occasion, type the name, your relationship and your name, then tap <b>Create wish</b>. Message, photos, voice and PIN live under <b>Add extras</b>. These details can be changed only on this Create page.'],
    ['g2_preview', 'Preview and the pencil icons', 'You see exactly what your friend will see. Every text, picture and button has a small <b>pencil</b> (red outline). Tap it to edit only that part.'],
    ['g3_colours', 'Advanced and Change Theme', 'Under the preview there are two buttons: <b>Advanced</b> for colours and extra pages, and <b>Change Theme</b> to pick another look. Tap <b>Next page</b> to walk through every page.'],
    ['g4_adv', 'Colours', 'Open Advanced, then the <b>Colours</b> tab. Pick a ready colour set (Rose Gold, Ocean, Forest...) or tune each colour yourself. Tap Done to see it.'],
    ['g5_addpage', 'Add page: Kawaii Walk game', 'Open the <b>Add page</b> tab and tick <b>Kawaii Walk game</b>. A walking-animal game is added just before the final page of any theme.'],
    ['g10_game', 'Game tab', 'After you tick the game (or with the Kawaii theme) a <b>Game</b> tab appears: choose the walking animal, plushie, bouquet, scenery and what the animal says at each stop.'],
    ['g6_pencil', 'Edit one line', 'Tap a pencil and a small box opens for that line only. Leave it empty to keep the automatic words. <b>Reset</b> brings the original line back.'],
    ['g7_photos', 'Photo pages', 'Photo pages (photo table, puzzle, swipe cards, misty glass, photo book) use the photos you added on the Create page. Tap the pencil on the page to change its title or words.'],
    ['g9_gifts', 'Gifts and YouTube song', 'On the <b>Choose a gift</b> page tap the pencil to change the gift titles and to paste a YouTube link for the song gift. The video plays inside the gift and needs internet.'],
    ['g11_save', 'Confirm and save', 'When you are happy, tap <b>Skip to Confirm and Save</b> (or keep tapping Next page), check the summary and tap <b>Save &amp; Get Link</b>.'],
    ['g12_share', 'Send it to your friend', 'Tap the green <b>Send on WhatsApp</b> button, or copy the link or show the QR code. Your friend opens the link and the wish plays in full screen.']
  ];
  W.router.add('/guide', function (root) {
    root.innerHTML = '<div class="st guide">' + W.ui.header('sub') + '<h1 class="script gold-text center" style="font-size:36px;margin:2px 0">Theme editing guide</h1>' +
      '<p class="small muted center">Follow these steps to make your wish (the red outline shows where to tap).</p>' +
      STEPS.map(function (s, i) {
        return '<section class="st-card gd-step"><h3><span class="gd-n">' + (i + 1) + '</span> ' + s[1] + '</h3><img class="gd-img" src="assets/guide/' + s[0] + '.webp" alt="Screenshot: ' + W.esc(s[1].replace(/<[^>]+>/g, '')) + '" loading="lazy" width="260" height="562"><p class="small">' + s[2] + '</p></section>';
      }).join('') +
      '<div class="act-row"><button class="btn btn-gold btn-block" id="gd-go" type="button">Start creating</button></div><div id="gd-ad"></div></div>';
    W.ui.bindHeader(root, { backTo: '/more' });
    W.$('#gd-go', root).onclick = function () { W.router.go('/theme/romantic'); };
    W.$('#gd-ad', root).appendChild(W.ads.create('guide'));
  }, { auth: true, nav: 'more' });
})();
