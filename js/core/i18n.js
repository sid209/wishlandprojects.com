/* ===== i18n.js - tiny English / Hinglish dictionary for the NEW v4 screens (wizard, tour, quick create, edit bar, share...).
   Hinglish = Hindi in Roman letters. Older screens and long help texts are still English - extend DICT to translate more.
   W.lang() -> 'en' | 'hi'.  W.t('key', {vars}).  Wish text language is separate (data.lang) - see words-hi.js. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var DICT = {
    'wiz.1': ['Details', 'Details'], 'wiz.2': ['Preview', 'Preview'], 'wiz.3': ['Share', 'Share'],
    'wiz.step': ['Step {n} of 3', 'Step {n} / 3'],
    'wiz.t1': ['Who is it for?', 'Ye wish kiske liye hai?'], 'wiz.s1': ['Just a few basics. Takes 20 seconds.', 'Bas thodi si jaankari. 20 second ka kaam.'],
    'wiz.t2': ['Write your message', 'Apna message likho'], 'wiz.s2': ['Tap a ready message, or write your own.', 'Ready message par tap karo, ya apna likho.'],
    'wiz.next': ['Next', 'Aage'], 'wiz.back': ['Back', 'Peeche'], 'wiz.toTheme': ['Choose Theme', 'Theme chuno'],
    'wiz.saved': ['Draft saved', 'Draft save ho gaya'], 'wiz.saving': ['Saving...', 'Save ho raha hai...'],
    'f.name': ['Their name', 'Unka naam'], 'f.nameph': ['Enter name...', 'Naam likho...'], 'f.rel': ['Your relationship', 'Aapka rishta'],
    'f.relph': ['Choose one', 'Ek chuno'], 'f.you': ['Your name', 'Aapka naam'], 'f.youph': ['Who is this wish from?', 'Ye wish kisne bheji?'],
    'f.msg': ['Your message', 'Aapka message'], 'f.msgph': ['Write here, or tap a suggestion above', 'Yahan likho, ya upar se suggestion chuno'],
    'f.lang': ['Wish language', 'Wish ki bhasha'],
    'req.name': ['Please enter a name.', 'Please naam likho.'], 'req.you': ['Please enter your name.', 'Please apna naam likho.'], 'req.rel': ['Please choose one.', 'Please ek chuno.'], 'req.msg': ['Write a message or tap a suggestion.', 'Message likho ya suggestion chuno.'],
    'q.title': ['Quick Create', 'Quick Create'], 'q.sub': ['Only name + relationship. We fill the rest - edit anytime.', 'Sirf naam + rishta. Baaki sab hum bharenge - baad mein edit karo.'],
    'q.go': ['Create it for me', 'Mere liye bana do'], 'q.done': ['Ready! Tap "Edit this page" to change anything.', 'Ready! Kuch badalna ho to "Edit this page" dabao.'],
    'sug.h': ['Ready messages - tap to use', 'Ready messages - tap karke use karo'], 'sug.more': ['Show other ideas', 'Aur ideas dikhao'], 'sug.used': ['Message added - you can edit it', 'Message aa gaya - isse edit kar sakte ho'],
    'lang.en': ['English', 'English'], 'lang.hi': ['Hinglish', 'Hinglish'],
    'tour.1t': ['Welcome to Wishora', 'Wishora mein swagat hai'], 'tour.1p': ['Make a playable wish for someone you love, in about a minute.', 'Apno ke liye ek playable wish banao, sirf ek minute mein.'],
    'tour.2t': ['3 easy steps', '3 aasan steps'], 'tour.2p': ['1) Who it is for  2) Your message  3) Pick a theme. A bar on top always shows where you are.', '1) Kiske liye  2) Aapka message  3) Theme chuno. Upar ki bar hamesha dikhati hai ki aap kahan ho.'],
    'tour.3t': ['Short on time?', 'Jaldi mein ho?'], 'tour.3p': ['Use Quick Create: only a name and a relationship. Everything else is filled for you.', 'Quick Create use karo: sirf naam aur rishta. Baaki sab apne aap bhar jayega.'],
    'tour.4t': ['Change anything', 'Kuch bhi badlo'], 'tour.4p': ['Look for the pink "EDIT" buttons. You can also Undo or Reset to the original.', 'Pink "EDIT" buttons dhundo. Undo ya original par Reset bhi kar sakte ho.'],
    'tour.next': ['Next', 'Aage'], 'tour.start': ['Let us start', 'Chalo shuru karein'], 'tour.skip': ['Skip tour', 'Tour chhodo'],
    'edit.hint': ['Tap a pencil on the page to edit that part', 'Wish badalne ke liye pink button dabao - turant update hota hai'],
    'edit.col': ['Edit Colours', 'Colours badlo'], 'edit.colsub': ['Normal: texts and photos. Advanced: colours and pages', 'Normal: texts aur photos. Advanced: colours aur pages'], 'edit.pg': ['Edit', 'Badlo'],
    'edit.undo': ['Undo', 'Undo'], 'edit.reset': ['Reset to default', 'Default par wapas'], 'edit.nothing': ['Nothing to undo', 'Undo karne ko kuch nahi'],
    'edit.undone': ['Last change undone', 'Pichla change undo ho gaya'], 'edit.reseted': ['Back to the default look and words', 'Default look aur words wapas aa gaye'],
    'edit.resetq': ['Reset colours, texts and photo layout to the default for this theme? Your names, message, photos and PIN stay.', 'Is theme ke colours, texts aur photo layout default par laayein? Naam, message, photos aur PIN waise hi rahenge.'],
    'prev.title': ['Preview Your Wish', 'Apni Wish ka Preview'], 'prev.change': ['Change Theme', 'Theme badlo'], 'prev.go': ['Continue / Confirm', 'Aage badho / Confirm'],
    'share.wa': ['Send on WhatsApp', 'WhatsApp par bhejo'], 'share.qr': ['Scan to open', 'Scan karke kholo'], 'share.qrnote': ['Opens only in this browser (online sharing is turned off).', 'Abhi sirf isi browser mein khulega (online sharing band hai).'],
    'share.dl': ['Save QR', 'QR save karo'], 'share.wamsg': ['I made a special surprise for {name} ♥', '{name} ke liye maine ek special surprise banaya hai ♥'],
    'set.look': ['Appearance', 'Look'], 'set.pastel': ['Pastel', 'Pastel'], 'set.pastelsub': ['Soft & light', 'Halka aur soft'], 'set.romantic': ['Romantic', 'Romantic'], 'set.romsub': ['Red & gold', 'Laal aur sunehra'],
    'set.lang': ['Language', 'Bhasha'], 'set.big': ['Large text & buttons', 'Bada text aur bade buttons'], 'set.perf': ['Light / performance mode', 'Light / performance mode'],
    'set.perfsub': ['Turns off floating hearts, shadows and animations. Good for slow phones.', 'Floating hearts, shadows aur animations band. Slow phone ke liye achha.'],
    'set.tour': ['Show the welcome tour again', 'Welcome tour dobara dikhao'], 'set.mode': ['Display', 'Display'],
    'home.quick': ['Quick Create (20 sec)', 'Quick Create (20 sec)'], 'home.quicksub': ['Name + relationship, we do the rest', 'Naam + rishta, baaki hum karenge'],
    'themes.hint': ['Tip: tap "Customise theme" to change colours, texts and photos.', 'Tip: colours, texts aur photos badalne ke liye "Customise theme" dabao.'],
    'themes.edit': ['Edit details', 'Details badlo']
  };
  /* The site is English-only (v4.1). Hinglish text packs stay in the code but are switched off. */
  W.lang = function () { return 'en'; };
  W.setLang = function (l) {
    document.documentElement.setAttribute('data-lang', 'en');
  };
  W.t = function (key, vars) {
    var e = DICT[key], s = e ? e[W.lang() === 'hi' ? 1 : 0] : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] == null ? m : vars[k]; });
    return s;
  };
})();
