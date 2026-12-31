/* ===== catalog.js - the ONE canonical catalog (occasions, themes, templates) =====
   Everything in the app reads from W.catalog. It is validated BEFORE any screen renders (see validate()).
   */
(function () {
  'use strict';
  var W = window.W = window.W || {};

  var THEMES = {
    fireworks:  { name: 'New Year',   desc: 'A playable New Year story: enter the PIN, strike a match, light the fuse and watch the rocket launch a midnight fireworks show.', photoStyle: 'polaroid', music: 'cinematic',
                  pal: { bg1: '#141a52', bg2: '#05061a', accent: '#ffd36e', paper: '#fff6e2', ink: '#3a2410', glow: '#ffb84d', btn: '#ffb02e' }, swatch: ['#ffd36e', '#141a52'] },
    island:     { name: 'Island New Year', desc: 'A playable 3D game: walk around a glowing island with your person, collect memories and pin your New Year wish on the board.', photoStyle: 'polaroid', music: 'happy',
                  pal: { bg1: '#0d143f', bg2: '#050820', accent: '#ffe6a8', paper: '#fff6e2', ink: '#2a1800', glow: '#ff9d2e', btn: '#e8b35c' }, swatch: ['#1d3a6e', '#ffd36e'] },
    romantic:   { name: 'Romantic',   desc: 'A heartfelt wish with roses, golden lights and magical effects.', photoStyle: 'polaroid', music: 'romantic',
                  pal: { bg1: '#a3123a', bg2: '#2a0510', accent: '#ffd36e', paper: '#fff1df', ink: '#7a0f2c', glow: '#ff4d7d', btn: '#5a0a1c' }, swatch: ['#ff4d7d', '#7a0f2c'] },
    pastel:     { name: 'Pastel',     desc: 'Soft pink and sky-blue with balloons and sweet confetti.', photoStyle: 'polaroid', music: 'happy',
                  pal: { bg1: '#ffc4de', bg2: '#a9c9ff', accent: '#ff6fa8', paper: '#ffffff', ink: '#b8165f', glow: '#ff8fbf', btn: '#7a0f3c' }, swatch: ['#ffc4de', '#a9c9ff'] },
    cinematic:  { name: 'Cinematic',  desc: 'A movie-night opening with a curtain countdown and deep twilight colours.', photoStyle: 'orbit', music: 'cinematic',
                  pal: { bg1: '#4a1d8f', bg2: '#0a0526', accent: '#ffb86b', paper: '#1b1347', ink: '#ffe9c8', glow: '#9a7bff', btn: '#2a1200' }, swatch: ['#6b3fd0', '#0a0526'] },
    luxury:     { name: 'Luxury',     desc: 'Rich gold on midnight black for a grand, timeless wish.', photoStyle: 'carousel', music: 'cinematic',
                  pal: { bg1: '#3a2a0a', bg2: '#0b0803', accent: '#ffd36e', paper: '#17120a', ink: '#f6e3aa', glow: '#ffd36e', btn: '#2a1d04' }, swatch: ['#ffd36e', '#0b0803'] },
    royal:      { name: 'Royal',      desc: 'Deep royal purple and gold with a crowned, ceremonial feel.', photoStyle: 'book', music: 'cinematic',
                  pal: { bg1: '#5b2bb0', bg2: '#150a35', accent: '#ffd36e', paper: '#fff6e3', ink: '#3d1a85', glow: '#b69bff', btn: '#2a1050' }, swatch: ['#5b2bb0', '#ffd36e'] },
    floral:     { name: 'Floral',     desc: 'Fresh blush petals and soft greens for a gentle celebration.', photoStyle: 'book', music: 'musicbox',
                  pal: { bg1: '#ffd3e0', bg2: '#bfe9cd', accent: '#e0457e', paper: '#fffaf6', ink: '#8a1c4d', glow: '#ff8fb5', btn: '#6a0f38' }, swatch: ['#ffd3e0', '#bfe9cd'] },
    interactive:{ name: 'Interactive',desc: 'Playful taps, a dodging "No" button and surprise gift boxes.', photoStyle: 'polaroid', music: 'happy',
                  pal: { bg1: '#ffd3e6', bg2: '#ff8fb8', accent: '#ff4f86', paper: '#ffffff', ink: '#a30f4a', glow: '#ff6fa3', btn: '#7a0f3c' }, swatch: ['#ffd3e6', '#ff4f86'] },
    emotional:  { name: 'Emotional',  desc: 'Quiet blue tones and a gentle, heartfelt letter.', photoStyle: 'carousel', music: 'musicbox',
                  pal: { bg1: '#3a5a8c', bg2: '#0c1830', accent: '#ffd9a0', paper: '#f4ecdf', ink: '#2a3a5c', glow: '#8fb4ff', btn: '#1a2a48' }, swatch: ['#3a5a8c', '#0c1830'] },
    scrapbook:  { name: 'Scrapbook',  desc: 'Taped photos, handwritten notes and paper textures.', photoStyle: 'polaroid', music: 'musicbox',
                  pal: { bg1: '#fff6f2', bg2: '#fbdce6', accent: '#c2336b', paper: '#fffaf0', ink: '#4a2f2a', glow: '#e8587a', btn: '#c2336b' }, swatch: ['#fbdce6', '#c2336b'] },
    christmas:  { name: 'Christmas', desc: 'A playable game: help Santa drop gifts on the cottage, the snowman and the tree.', photoStyle: 'polaroid', music: 'musicbox',
                  pal: { bg1: '#1b3a7a', bg2: '#071238', accent: '#ffd36e', paper: '#fffaf0', ink: '#a3122f', glow: '#8fb4ff', btn: '#b3122f' }, swatch: ['#c8102e', '#1f6a3c'] },
    kawaii:     { name: 'Kawaii Walk', like: 'pastel', desc: 'A playable game: hold hands with a cute animal and walk together, collecting flowers, cookies and plushies. Fully customisable.', photoStyle: 'polaroid', music: 'happy',
                  pal: { bg1: '#fbe3c6', bg2: '#f6a98d', accent: '#e2574c', paper: '#fff8ee', ink: '#43261d', glow: '#ff8fa3', btn: '#43261d' }, swatch: ['#f6a98d', '#73c95b'] }
  };
  var PLAYABLE = ['cinematic', 'scrapbook', 'interactive'];
  var THEME_ORDER = ['fireworks', 'island', 'romantic', 'kawaii', 'pastel', 'cinematic', 'luxury', 'royal', 'floral', 'interactive', 'emotional', 'scrapbook', 'christmas'];

  var COMMON_RELATIONS = ['Friend', 'Partner', 'Husband', 'Wife', 'Brother', 'Sister', 'Mom', 'Dad', 'Son', 'Daughter', 'Colleague', 'Other'];

  var OCCASIONS = {
    birthday: {
      name: 'Happy Birthday', short: 'Birthday', cardArt: 'cakeCard', art: 'cake', celebrationArt: 'cake', tagline: 'Make their birthday unforgettable...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Birthday Wish', sub: 'Add your personal touch and make it unforgettable!', recipientLabel: 'Birthday Boy/Girl Name' },
      fields: [
        { key: 'age', label: 'Age', type: 'number', min: 1, max: 120, placeholder: 'Enter Age...', required: true },
        { key: 'date', label: 'Birthday Date', type: 'date', required: true },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: COMMON_RELATIONS, placeholder: 'e.g. Friend, Brother, Partner...', required: true }
      ],
      headline: 'Happy Birthday!', boardTitle: 'Happy Birthday!', celebrateTitle: 'Happy Birthday, {name}!', celebrateAction: 'Blow out the candles',
      bearText: "I'm so lucky to have you!", enjoy: 'Enjoy Your Birthday!', sampleMessage: 'May all your dreams come true and your life be filled with happiness always...',
      reveal: { question: 'Ready for your birthday surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', "nah that's not right...", 'try again 😜', 'be serious...', 'okay last chance...'], after: 'I knew you would say yes! 🎉' }
    },
    anniversary: {
      name: 'Happy Anniversary', short: 'Anniversary', cardArt: 'annivCard', art: 'rings', celebrationArt: 'rings', tagline: 'Celebrate every year of love...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Anniversary Wish', sub: 'Celebrate your story together in a magical way.', recipientLabel: 'Partner Name' },
      fields: [
        { key: 'age', label: 'Years Together', type: 'number', min: 1, max: 100, placeholder: 'e.g. 5', required: true },
        { key: 'date', label: 'Anniversary Date', type: 'date', required: true },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: ['Husband', 'Wife', 'Partner', 'Fiance(e)', 'Friend', 'Parents', 'Other'], placeholder: 'e.g. Husband, Wife...', required: true }
      ],
      headline: 'Happy Anniversary!', boardTitle: 'Happy Anniversary!', celebrateTitle: 'Happy Anniversary, {name}!', celebrateAction: 'Raise a toast',
      bearText: 'Forever with you', enjoy: 'Here is to us!', sampleMessage: 'Every year with you is my favourite chapter. Thank you for being my home.',
      reveal: { question: 'Ready for a little anniversary surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...', 'okay last chance...'], after: 'I knew you would say yes! 💍' }
    },
    wedding: {
      name: 'Happy Wedding', short: 'Wedding', cardArt: 'weddingCard', art: 'couple', celebrationArt: 'couple', tagline: 'Blessings for the happy couple...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Wedding Wish', sub: 'Send heartfelt blessings to the newly wed.', recipientLabel: 'Couple / Names' },
      fields: [
        { key: 'age', label: 'Guests / Years (optional)', type: 'number', min: 0, max: 200, placeholder: 'optional', required: false },
        { key: 'date', label: 'Wedding Date', type: 'date', required: true },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: ['Friend', 'Brother', 'Sister', 'Cousin', 'Colleague', 'Relative', 'Other'], placeholder: 'e.g. Friend, Brother...', required: true }
      ],
      headline: 'Happy Wedding!', boardTitle: 'Happy Wedding!', celebrateTitle: 'Congratulations, {name}!', celebrateAction: 'Shower the couple with petals',
      bearText: 'Forever starts today', enjoy: 'Congratulations!', sampleMessage: 'Wishing you a lifetime of love, laughter and happiness together.',
      reveal: { question: 'Ready for a wedding surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...'], after: 'Congratulations! 💐' }
    },
    love: {
      name: 'I Love You', short: 'I Love You', cardArt: 'catCard', art: 'heart', celebrationArt: 'heart', tagline: 'Say it in a way they will never forget...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Love Wish', sub: 'Let your heart do the talking.', recipientLabel: 'Their Name' },
      fields: [
        { key: 'age', label: 'Age (optional)', type: 'number', min: 0, max: 120, placeholder: 'optional', required: false },
        { key: 'date', label: 'Special Date (optional)', type: 'date', required: false },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: ['Partner', 'Husband', 'Wife', 'Girlfriend', 'Boyfriend', 'Crush', 'Other'], placeholder: 'e.g. Partner...', required: true }
      ],
      headline: 'I Love You!', boardTitle: 'I Love You!', celebrateTitle: '{name}, you are my everything', celebrateAction: 'Tap to send love',
      bearText: 'I love you!', enjoy: 'Forever yours!', sampleMessage: 'You make every ordinary day feel like a celebration. I love you more than words can say.',
      reveal: { question: 'Do you love me?', yes: 'YES', no: 'NO', lines: ['Wait... are you sure? 😏', "nah that's not right...", 'try again 😜', 'be serious...', "okay now you're just playing...", 'okay last chance...'], after: "I knew you'd say yes ♥" }
    },
    miss: {
      name: 'I Miss You', short: 'I Miss You', cardArt: 'bearCard', art: 'bear', celebrationArt: 'bear', tagline: 'Distance is just a number...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Miss-You Wish', sub: 'Let them know they are always on your mind.', recipientLabel: 'Their Name' },
      fields: [
        { key: 'age', label: 'Age (optional)', type: 'number', min: 0, max: 120, placeholder: 'optional', required: false },
        { key: 'date', label: 'Last Time We Met (optional)', type: 'date', required: false },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: COMMON_RELATIONS, placeholder: 'e.g. Friend, Partner...', required: true }
      ],
      headline: 'I Miss You!', boardTitle: 'I Miss You!', celebrateTitle: '{name}, I miss you', celebrateAction: 'Send a hug',
      bearText: 'Miss you lots!', enjoy: 'Come back soon!', sampleMessage: 'No distance can change how much you mean to me. Counting the days until we meet again.',
      reveal: { question: 'Did you miss me too?', yes: 'YES', no: 'NO', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...', 'okay last chance...'], after: 'I knew it ♥' }
    },
    christmas: {
      name: 'Happy Christmas', short: 'Christmas', cardArt: 'xmasCard', art: 'tree', celebrationArt: 'tree', tagline: 'Sparkle, snow and surprises...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Christmas Wish', sub: 'Warm festive wishes wrapped with love.', recipientLabel: 'Their Name' },
      fields: [
        { key: 'age', label: 'Age (optional)', type: 'number', min: 0, max: 120, placeholder: 'optional', required: false },
        { key: 'date', label: 'Special Date (optional)', type: 'date', required: false },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: COMMON_RELATIONS, placeholder: 'e.g. Friend, Family...', required: true }
      ],
      headline: 'Merry Christmas!', boardTitle: 'Merry Christmas!', celebrateTitle: 'Merry Christmas, {name}!', celebrateAction: 'Light the tree',
      bearText: 'Merry Christmas!', enjoy: 'Have a magical Christmas!', sampleMessage: 'Wishing you a Christmas full of warmth, joy and the people you love most.',
      reveal: { question: 'Ready for your Christmas surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...', 'okay last chance...'], after: 'Ho ho ho! 🎄' }
    },
    newyear: {
      name: 'Happy New Year', short: 'New Year', cardArt: 'nyCard', art: 'fireworks', celebrationArt: 'fireworks', tagline: 'A fresh start, full of wishes...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your New Year Wish', sub: 'Start the year with a wish from the heart.', recipientLabel: 'Their Name' },
      fields: [
        { key: 'age', label: 'Age (optional)', type: 'number', min: 0, max: 120, placeholder: 'optional', required: false },
        { key: 'date', label: 'Special Date (optional)', type: 'date', required: false },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: COMMON_RELATIONS, placeholder: 'e.g. Friend, Family...', required: true }
      ],
      headline: 'Happy New Year!', boardTitle: 'Happy New Year!', celebrateTitle: 'Happy New Year, {name}!', celebrateAction: 'Launch the fireworks',
      bearText: 'Cheers to a new year!', enjoy: 'Cheers to a brand new year!', sampleMessage: 'May this new year bring you good health, happiness and every dream you are chasing.',
      reveal: { question: 'Ready for your New Year surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...', 'okay last chance...'], after: 'Here is to a wonderful year! 🎆' }
    },
    diwali: {
      name: 'Happy Diwali', short: 'Diwali', cardArt: 'diyaCard', art: 'diya', celebrationArt: 'diya', tagline: 'Light up their festival...',
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Diwali Wish', sub: 'Send light, sweets and blessings.', recipientLabel: 'Their Name' },
      fields: [
        { key: 'age', label: 'Age (optional)', type: 'number', min: 0, max: 120, placeholder: 'optional', required: false },
        { key: 'date', label: 'Special Date (optional)', type: 'date', required: false },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: COMMON_RELATIONS, placeholder: 'e.g. Friend, Family...', required: true }
      ],
      headline: 'Happy Diwali!', boardTitle: 'Happy Diwali!', celebrateTitle: 'Happy Diwali, {name}!', celebrateAction: 'Light the diya',
      bearText: 'Shubh Diwali!', enjoy: 'Shubh Deepavali!', sampleMessage: 'May the festival of lights fill your home with happiness, prosperity and sweet moments. Happy Diwali!',
      reveal: { question: 'Ready for your Diwali surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...', 'okay last chance...'], after: 'Shubh Diwali! 🪔' }
    },
    custom: {
      name: 'My Own Wish', short: 'Custom', art: 'gift', celebrationArt: 'gift', tagline: 'Any festival, any culture, any wish...', isCustom: true,
      themes: THEME_ORDER.slice(),
      create: { title: 'Create Your Own Wish', sub: 'Any festival or special moment - you name it.', recipientLabel: 'Their Name' },
      fields: [
        { key: 'age', label: 'Age (optional)', type: 'number', min: 0, max: 120, placeholder: 'optional', required: false },
        { key: 'date', label: 'Special Date (optional)', type: 'date', required: false },
        { key: 'relation', label: 'Your Relationship', type: 'select', options: COMMON_RELATIONS, placeholder: 'e.g. Friend, Family...', required: true }
      ],
      headline: 'Warm Wishes!', boardTitle: 'Warm Wishes!', celebrateTitle: 'Warm wishes, {name}!', celebrateAction: 'Celebrate',
      bearText: 'Warm wishes!', enjoy: 'Warm wishes to you!', sampleMessage: 'Wishing you joy, love and happiness on this special day.',
      reveal: { question: 'Ready for your surprise?', yes: 'YES!', no: 'No', lines: ['Wait... are you sure? 😏', 'try again 😜', 'be serious...', 'okay last chance...'], after: 'I knew you would say yes! 🎉' }
    }
  };

  /** Recommended themes per occasion: shown first, the rest sit under "More themes". */
  var RECOMMENDED = {
    birthday: ['pastel', 'romantic', 'kawaii'], anniversary: ['romantic', 'luxury', 'floral'], wedding: ['royal', 'floral', 'luxury'],
    miss: ['emotional', 'scrapbook', 'romantic'], love: ['romantic', 'interactive', 'kawaii'], christmas: ['christmas', 'pastel', 'luxury'],
    newyear: ['fireworks', 'island', 'cinematic'], diwali: ['royal', 'luxury', 'floral'], custom: ['pastel', 'romantic', 'floral']
  };

  /** Scene sequences. Templates reference one by name, so new templates need no new code. */
  var SCENE_SETS = {
    standard:    ['opening', 'celebration', 'photos', 'voice', 'letter', 'board'],
    interactive: ['opening', 'reveal', 'balloons', 'gifts', 'board'],
    scrapbook:   ['opening', 'flipbook', 'voice', 'song', 'board'],
    floral:      ['opening', 'garden', 'celebration', 'flipbook', 'voice', 'song', 'board'],
    royal:       ['opening', 'scroll', 'celebration', 'royalgallery', 'voice', 'song', 'board'],
    emotional:   ['opening', 'holdheart', 'fogphoto', 'voice', 'song', 'scratch', 'board'],
    book:        ['opening', 'celebration', 'flipbook', 'voice', 'letter', 'board'],
    cinematic:   ['opening', 'countdown', 'celebration', 'polaroids', 'chat', 'voice', 'song', 'board'],
    pastel:      ['opening', 'match', 'celebration', 'photostack', 'voice', 'song', 'scratch', 'board'],
    luxury:      ['opening', 'vault', 'celebration', 'photostack', 'voice', 'song', 'scratch', 'board'],
    romantic:    ['opening', 'lovemeter', 'photopuzzle', 'voice', 'song', 'seal', 'board'],
    kawaii:      ['opening', 'kawaii', 'polaroids', 'chat', 'voice', 'song', 'board'],
    christmas:   ['opening', 'xmas', 'polaroids', 'voice', 'song', 'board'],
    fireworks:   ['nyfire', 'board'],
    island:      ['island', 'board']
  };
  var SET_BY_THEME = { emotional: 'emotional', pastel: 'pastel', luxury: 'luxury', romantic: 'romantic', cinematic: 'cinematic', interactive: 'interactive', scrapbook: 'scrapbook', kawaii: 'kawaii', royal: 'royal', floral: 'floral', christmas: 'christmas', fireworks: 'fireworks', island: 'island' };
  var FEATURED = ['love-interactive', 'miss-scrapbook', 'anniversary-romantic', 'birthday-romantic'];
  var FEATURED_ART = { 'love-interactive': 'book', 'miss-scrapbook': 'frames', 'anniversary-romantic': 'jar', 'birthday-romantic': 'playheart' };
  var MUSIC = [
    { id: 'romantic', name: 'Romantic Music' }, { id: 'happy', name: 'Happy Celebration' },
    { id: 'musicbox', name: 'Music Box' }, { id: 'cinematic', name: 'Cinematic Pad' }, { id: 'none', name: 'No Music' }
  ];

  /** Build templates from occasions x themes so config stays the single source of truth. */
  var TEMPLATES = {};
  Object.keys(OCCASIONS).forEach(function (oid) {
    OCCASIONS[oid].themes.forEach(function (tid) {
      var th = THEMES[tid], key = oid + '-' + tid;
      TEMPLATES[key] = {
        id: key, occasion: oid, theme: tid, name: OCCASIONS[oid].short + ' - ' + th.name,
        sceneSet: SET_BY_THEME[tid] || 'standard', durationMin: tid === 'cinematic' ? 3 : 2,
        featured: FEATURED.indexOf(key) >= 0, featuredArt: FEATURED_ART[key] || null
      };
    });
  });

  /** Validate the whole catalog. Returns array of problems (empty = healthy). */
  function validate() {
    var errs = [];
    var C = W.catalog;
    if (!C || !C.occasions || !C.themes || !C.templates || !C.sceneSets) return ['Catalog is missing or incomplete'];
    Object.keys(C.occasions).forEach(function (oid) {
      var o = C.occasions[oid];
      if (!o.name || !o.art || !Array.isArray(o.themes) || !o.themes.length) errs.push('Occasion "' + oid + '" is incomplete');
      (o.themes || []).forEach(function (t) { if (!C.themes[t]) errs.push('Occasion "' + oid + '" references unknown theme "' + t + '"'); });
      if (typeof W.art[o.art] !== 'function') errs.push('Occasion "' + oid + '" uses unknown art "' + o.art + '"');
      if (!o.fields || !o.create || !o.reveal) errs.push('Occasion "' + oid + '" is missing form/reveal config');
    });
    Object.keys(C.templates).forEach(function (k) {
      var t = C.templates[k];
      if (!C.occasions[t.occasion]) errs.push('Template "' + k + '" has unknown occasion');
      if (!C.themes[t.theme]) errs.push('Template "' + k + '" has unknown theme');
      if (!C.sceneSets[t.sceneSet]) errs.push('Template "' + k + '" has unknown scene set');
    });
    Object.keys(C.themes).forEach(function (k) { var p = C.themes[k].pal; if (!p || !p.bg1 || !p.accent || !p.paper || !p.ink) errs.push('Theme "' + k + '" palette incomplete'); });
    C.featured.forEach(function (k) { if (!C.templates[k]) errs.push('Featured template "' + k + '" does not exist'); });
    return errs;
  }

  W.catalog = {
    occasions: OCCASIONS, themes: THEMES, templates: TEMPLATES, sceneSets: SCENE_SETS, featured: FEATURED, music: MUSIC,
    themeOrder: THEME_ORDER, occasionOrder: ['birthday', 'anniversary', 'wedding', 'miss', 'love', 'christmas', 'newyear', 'diwali', 'custom'],
    recommended: function (occ) { return (RECOMMENDED[occ] || RECOMMENDED.custom).slice(); },
    occLabel: function (occ, data) { var o = OCCASIONS[occ] || {}; return o.isCustom && data && data.occName ? data.occName : (o.short || ''); },
    validate: validate,
    templateFor: function (occ, theme) { return TEMPLATES[occ + '-' + theme] || null; },
    occasion: function (id) { return OCCASIONS[id] || null; },
    theme: function (id) { return THEMES[id] || null; },
    /** Demo data used ONLY for previews - never written to drafts or wishes. */
    demoData: function (occId) {
      var o = OCCASIONS[occId] || OCCASIONS.birthday;
      return { recipient: 'Priya', sender: 'Aarav', age: 25, date: '', relation: 'Friend', message: o.sampleMessage + '\n\nYou are not just my friend, but a part of my happiness. Wishing you a day filled with joy, love and endless smiles!',
        signoff: 'With all my love,', finalMessage: 'You are loved more than you know.', music: 'romantic', photos: [0, 1, 2, 3].map(function (i) { return W.art.placeholderPhoto(i); }), voice: null, youtube: { id: 'M7lc1UVf-VE' }, kawaii: { animal: 'puppy', scene: 'sunset' }, pinRec: null, demo: true };
    }
  };
})();
