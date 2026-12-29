/* ===== words.js - every visible word of a wish, chosen by OCCASION + the RELATIONSHIP picked in the form.
   W.words.get(occId, data) -> T { eyebrow, giftsTitle, ... }  (user edits in data.custom.text always win)
   Groups: R romantic, F family, Fr friend, Fo formal/other. ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};

  var GROUP = { partner: 'R', husband: 'R', wife: 'R', 'fiance(e)': 'R', girlfriend: 'R', boyfriend: 'R', crush: 'R',
    mom: 'F', dad: 'F', parents: 'F', son: 'F', daughter: 'F', brother: 'F', sister: 'F', cousin: 'F', relative: 'F', friend: 'Fr', colleague: 'Fo', other: 'Fo' };
  function group(rel) { return GROUP[String(rel || '').trim().toLowerCase()] || 'Fo'; }

  /* generic words by group */
  var BASE = {
    R:  { eyebrow: 'A surprise for my love', songTitle: 'A song that reminds me of us', photosTitle: 'Our memories', voiceSub: 'A little something in my own voice.', giftMsg: 'I love you more than words can say, {name}.', signoff: 'With all my love,', hint: 'With all my love ♥', board: '♥ Your Special Message ♥' },
    F:  { eyebrow: 'A surprise for my dear {rel}', songTitle: 'A song I picked for you', photosTitle: 'Our family memories', voiceSub: 'A few words from my heart, in my own voice.', giftMsg: 'You mean the world to me, {name}.', signoff: 'With lots of love,', hint: 'With lots of love ♥', board: '♥ A Message From My Heart ♥' },
    Fr: { eyebrow: 'A surprise for my dear friend', songTitle: 'A song that reminds me of you', photosTitle: 'Our fun memories', voiceSub: 'Just a few words, in my own voice.', giftMsg: 'So glad you are in my life, {name}!', signoff: 'Your friend,', hint: 'Best friends forever ♥', board: '♥ A Message For My Friend ♥' },
    Fo: { eyebrow: 'A warm wish for you', songTitle: 'A song for you', photosTitle: 'Little moments', voiceSub: 'A few kind words, in my own voice.', giftMsg: 'Wishing you all the very best, {name}.', signoff: 'Warm regards,', hint: 'Warm wishes ✨', board: '✦ A Message For You ✦' }
  };

  /* occasion x group: message, bear text, enjoy line, reveal dodge lines + reply, kawaii finale text */
  var OCC = {
    birthday: {
      R:  { msg: 'Happy birthday, my love! Every day with you feels like a celebration, and today I want to celebrate you most of all.', bear: "I'm so lucky to have you!", enjoy: 'Enjoy Your Special Day, my love!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again, love 😜', 'Be serious...', 'Okay, last chance...'], after: 'I knew you would say yes! 🎉', kw: 'HAPPY BDAY' },
      F:  { msg: 'Happy birthday, {rel}! Thank you for all your love and care. May this year bring you endless health, joy and everything you wish for.', bear: 'You mean the world to me!', enjoy: 'Enjoy Your Birthday, {rel}!', lines: ['Wait... are you sure? 😊', 'Hmm, that is not the right answer...', 'Please try again 🙏', 'Come on, say yes!', 'Okay, last chance...'], after: 'Yay! The surprise is all yours! 🎉', kw: 'HAPPY BDAY' },
      Fr: { msg: 'Happy birthday, my friend! Thanks for every laugh and every memory. Here is to a year of fun, adventures and cake!', bear: 'Best friend ever!', enjoy: 'Party Time, Buddy!', lines: ['Wait... are you sure? 😏', 'Nah, that is not it...', 'Try again, buddy 😜', 'Be serious...', 'Okay, last chance...'], after: 'Knew you would say yes! 🎉', kw: 'HAPPY BDAY' },
      Fo: { msg: 'Wishing you a very happy birthday! May the year ahead bring you good health, success and many happy moments.', bear: 'Wishing you the best!', enjoy: 'Have a Wonderful Birthday!', lines: ['Are you sure? 🙂', 'That is not the answer...', 'Please try again 😊', 'One more time...', 'Last chance...'], after: 'Wonderful! Enjoy your surprise! 🎉', kw: 'HAPPY BDAY' }
    },
    anniversary: {
      R:  { msg: 'Every year with you is my favourite chapter. Thank you for being my home, my best friend and my forever.', bear: 'Forever with you', enjoy: 'Here is to us!', lines: ['Are you sure, my love? 😏', 'That does not sound like us...', 'Try again 😜', 'Be serious...', 'Last chance...'], after: 'I knew it! Forever and always ♥', kw: 'LOVE U' },
      F:  { msg: 'Happy anniversary! Your love has been an inspiration to all of us. Wishing you many more years of togetherness and joy.', bear: 'An example of true love', enjoy: 'Cheers to many more years!', lines: ['Are you sure? 😊', 'That is not right...', 'Please try again 🙏', 'One more time...', 'Last chance...'], after: 'Lovely! Enjoy the surprise! 🎉', kw: 'CHEERS' },
      Fr: { msg: 'Happy anniversary to the two of you! Your love story makes everyone around you smile. Here is to many more years!', bear: 'Cheers to you both!', enjoy: 'Cheers to you both!', lines: ['Sure about that? 😏', 'Nope, try again...', 'Come on 😜', 'Be serious...', 'Last chance...'], after: 'Yes! Let us celebrate! 🥂', kw: 'CHEERS' },
      Fo: { msg: 'Warmest wishes on your anniversary. May your journey together continue to be filled with happiness and success.', bear: 'Warm wishes to you', enjoy: 'Warm wishes on your day!', lines: ['Are you sure? 🙂', 'That is not the answer...', 'Please try again 😊', 'One more time...', 'Last chance...'], after: 'Wonderful! Enjoy your surprise! 🥂', kw: 'CHEERS' }
    },
    wedding: {
      R:  { msg: 'Today I marry my best friend. Thank you for choosing me - I promise to love you in every chapter of our life.', bear: 'My forever begins today', enjoy: 'Happily ever after!', lines: ['Are you sure? 😏', 'That is not what you promised...', 'Try again 😜', 'Be serious...', 'Last chance...'], after: 'I knew it! Forever starts now ♥', kw: 'FOREVER' },
      F:  { msg: 'Congratulations on your wedding! May your new life together be filled with love, laughter and blessings from all of us.', bear: 'Blessings and love', enjoy: 'Congratulations & blessings!', lines: ['Are you sure? 😊', 'That is not right...', 'Please try again 🙏', 'One more time...', 'Last chance...'], after: 'Wonderful! Congratulations! 🎉', kw: 'CONGRATS' },
      Fr: { msg: 'Congratulations, my friend! So happy to see you find your person. Wishing you a lifetime of love and laughter!', bear: 'So happy for you!', enjoy: 'Congrats, you two!', lines: ['Sure about that? 😏', 'Nope, try again...', 'Come on 😜', 'Be serious...', 'Last chance...'], after: 'Yes! Let us celebrate! 🥂', kw: 'CONGRATS' },
      Fo: { msg: 'Heartiest congratulations on your wedding. Wishing you both a lifetime of happiness and togetherness.', bear: 'Heartiest congratulations', enjoy: 'Congratulations!', lines: ['Are you sure? 🙂', 'That is not the answer...', 'Please try again 😊', 'One more time...', 'Last chance...'], after: 'Wonderful! Congratulations! 🥂', kw: 'CONGRATS' }
    },
    love: {
      R:  { msg: 'I just wanted to remind you how much you mean to me. You are my today, my tomorrow and my always.', bear: 'You are my everything', enjoy: 'I love you!', lines: ['Wait... really? 😏', 'That is not what your heart says...', 'Try again, love 😜', 'Be serious...', 'Last chance...'], after: 'I knew it! I love you too ♥', kw: 'I LOVE U' },
      F:  { msg: 'I do not say it often enough, but I love you. Thank you for everything you do for me, {rel}.', bear: 'I love you, {rel}', enjoy: 'Love you lots!', lines: ['Wait... really? 😊', 'That is not the right answer...', 'Please try again 🙏', 'One more time...', 'Last chance...'], after: 'Love you too! ♥', kw: 'LOVE U' },
      Fr: { msg: 'You are one of the best things in my life. Thank you for always being there - love you, my friend!', bear: 'Love you, friend!', enjoy: 'Friends forever!', lines: ['Wait... really? 😏', 'Nah, try again...', 'Come on 😜', 'Be serious...', 'Last chance...'], after: 'Aww, love you too! ♥', kw: 'LOVE U' },
      Fo: { msg: 'Thank you for your kindness and support. It means a lot, and I wanted you to know how much I appreciate you.', bear: 'Thank you!', enjoy: 'Thank you!', lines: ['Are you sure? 🙂', 'That is not the answer...', 'Please try again 😊', 'One more time...', 'Last chance...'], after: 'Great! Enjoy your surprise! ✨', kw: 'THANK YOU' }
    },
    miss: {
      R:  { msg: 'I miss you more than words can say. Every moment apart makes me love you more. Counting the days until I see you again.', bear: 'I miss you so much', enjoy: 'Missing you always!', lines: ['Wait... really? 🥺', 'That is not what your heart says...', 'Try again, love 😜', 'Be serious...', 'Last chance...'], after: 'I knew it! Come back soon ♥', kw: 'MISS U' },
      F:  { msg: 'I miss you so much, {rel}. The house feels quieter without you. Thinking of you every day and waiting to see you soon.', bear: 'Missing you, {rel}', enjoy: 'Missing you lots!', lines: ['Wait... really? 🥺', 'That is not the right answer...', 'Please try again 🙏', 'One more time...', 'Last chance...'], after: 'See you soon! ♥', kw: 'MISS U' },
      Fr: { msg: 'Miss you, my friend! Nothing is the same without our talks and laughs. Let us meet soon!', bear: 'Miss you, buddy!', enjoy: 'See you soon!', lines: ['Wait... really? 🥺', 'Nah, try again...', 'Come on 😜', 'Be serious...', 'Last chance...'], after: 'Yay! Meet soon! ♥', kw: 'MISS U' },
      Fo: { msg: 'You are missed here. Wishing you well and hoping to see you again soon.', bear: 'You are missed', enjoy: 'Hope to see you soon!', lines: ['Are you sure? 🙂', 'That is not the answer...', 'Please try again 😊', 'One more time...', 'Last chance...'], after: 'Wonderful! See you soon! ✨', kw: 'MISS U' }
    },
    christmas: {
      R : { msg: 'Merry Christmas, my love! You are the best gift I could ever ask for. Here is to cosy nights, warm hugs and a lifetime of Christmases together.', bear: 'You are my gift', enjoy: 'Merry Christmas, my love!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Ho ho ho! 🎄', kw: 'MERRY XMAS' },
      F : { msg: 'Merry Christmas, {rel}! Thank you for all the love and warmth you bring into our home. Wishing you a joyful, peaceful Christmas.', bear: 'Merry Christmas, {rel}!', enjoy: 'Merry Christmas, {rel}!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Ho ho ho! 🎄', kw: 'MERRY XMAS' },
      Fr: { msg: 'Merry Christmas, my friend! Thanks for all the laughs this year. Here is to good food, good company and a very merry season!', bear: 'Merry Christmas, buddy!', enjoy: 'Merry Christmas, friend!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Ho ho ho! 🎄', kw: 'MERRY XMAS' },
      Fo: { msg: 'Wishing you and your family a very Merry Christmas filled with warmth, peace and happiness.', bear: "Season's greetings", enjoy: 'Merry Christmas!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Merry Christmas! 🎄', kw: 'MERRY XMAS' }
    },
    newyear: {
      R : { msg: 'Happy New Year, my love! Thank you for every moment this year. I cannot wait to make a thousand more memories with you in the year ahead.', bear: 'Another year with you', enjoy: 'Happy New Year, my love!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Here is to us! 🎆', kw: 'HAPPY NEW YEAR' },
      F : { msg: 'Happy New Year, {rel}! May the year ahead bring you good health, happiness and everything your heart desires. Thank you for always being there.', bear: 'Happy New Year, {rel}!', enjoy: 'Happy New Year, {rel}!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Here is to a great year! 🎆', kw: 'HAPPY NEW YEAR' },
      Fr: { msg: 'Happy New Year, my friend! Thanks for being part of my year. Here is to more adventures, more laughs and an even better year ahead!', bear: 'Cheers, buddy!', enjoy: 'Happy New Year, friend!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Cheers to us! 🎆', kw: 'HAPPY NEW YEAR' },
      Fo: { msg: 'Wishing you a very happy and successful New Year. May the year ahead bring you good health, joy and prosperity.', bear: 'Best wishes for the year', enjoy: 'Happy New Year!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Happy New Year! 🎆', kw: 'HAPPY NEW YEAR' }
    },
    custom: {
      R:  { msg: 'Happy {occ}, my love! You make every special day brighter. Sending you all my love and best wishes today and always.', bear: 'You are my everything', enjoy: 'Happy {occ}, my love!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Last chance...'], after: 'I knew it! ♥', kw: 'WISHES' },
      F:  { msg: 'Happy {occ}, {rel}! Wishing you and the family joy, health and blessings today and always.', bear: 'Happy {occ}, {rel}!', enjoy: 'Happy {occ}, {rel}!', lines: ['Wait... are you sure? 😊', 'That is not right...', 'Please try again 🙏', 'One more time...', 'Last chance...'], after: 'Yay! Enjoy the surprise! 🎉', kw: 'WISHES' },
      Fr: { msg: 'Happy {occ}, my friend! Wishing you lots of joy, good food and great company. Let us celebrate together soon!', bear: 'Happy {occ}, buddy!', enjoy: 'Happy {occ}, friend!', lines: ['Wait... are you sure? 😏', 'Nah, try again...', 'Come on 😜', 'Be serious...', 'Last chance...'], after: 'Knew it! 🎉', kw: 'WISHES' },
      Fo: { msg: 'Warmest wishes on {occ}. May this day bring you and your family happiness, peace and prosperity.', bear: 'Warm wishes to you', enjoy: 'Warm wishes on {occ}!', lines: ['Are you sure? 🙂', 'That is not the answer...', 'Please try again 😊', 'One more time...', 'Last chance...'], after: 'Wonderful! Enjoy your surprise! 🎉', kw: 'WISHES' }
    },
    diwali: {
      R : { msg: 'Happy Diwali, my love! You light up my life more than a thousand diyas ever could. May our home be filled with light, love and sweet moments.', bear: 'You light up my life', enjoy: 'Shubh Diwali, my love!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Shubh Diwali! 🪔', kw: 'HAPPY DIWALI' },
      F : { msg: 'Happy Diwali, {rel}! May the festival of lights bring you happiness, health and prosperity. Thank you for the blessings and love you give us always.', bear: 'Shubh Diwali, {rel}!', enjoy: 'Shubh Diwali, {rel}!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Shubh Diwali! 🪔', kw: 'HAPPY DIWALI' },
      Fr: { msg: 'Happy Diwali, my friend! Lots of sweets, lights and laughter for you and your family. Let us celebrate together soon!', bear: 'Happy Diwali, buddy!', enjoy: 'Shubh Diwali, friend!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Shubh Diwali! 🪔', kw: 'HAPPY DIWALI' },
      Fo: { msg: 'Wishing you and your family a very happy and prosperous Diwali. May this festival of lights fill your life with joy and success.', bear: 'Warm Diwali wishes', enjoy: 'Shubh Diwali!', lines: ['Wait... are you sure? 😏', 'That does not sound right...', 'Try again 😜', 'Be serious...', 'Okay, last chance...'], after: 'Shubh Diwali! 🪔', kw: 'HAPPY DIWALI' }
    }
  };

  var DEFAULT_SIGNOFFS = ['', 'With all my love,', 'With love,'];

  function fill(s, d, rel) {
    return String(s == null ? '' : s).replace(/\{name\}/g, d.recipient || 'you').replace(/\{rel\}/g, rel).replace(/\{occ\}/g, d.occName || 'this special day');
  }

  /** Editable text keys (shown in the customise panel), in scene order. label = what the user sees. */
  var EDITABLE = [
    ['eyebrow', 'Opening: small line above the name', 'Opening'],
    ['openBtn', 'Opening: button text', 'Opening'],
    ['nowShowing', 'Curtain: heading', 'Curtain'],
    ['startShow', 'Curtain: button text', 'Curtain'],
    ['celebrateTitle', 'Celebration: big title', 'Celebration'],
    ['celebrateAction', 'Celebration: button text', 'Celebration'],
    ['revealQ', 'Surprise question', 'Question'],
    ['revealYes', 'Question: YES button', 'Question'],
    ['revealNo', 'Question: NO button', 'Question'],
    ['revealAfter', 'Question: reply after YES', 'Question'],
    ['giftsTitle', 'Gifts: title', 'Gifts'],
    ['songTitle', 'Gifts: song caption', 'Gifts'],
    ['photosTitle', 'Photos: title', 'Photos'],
    ['voiceTitle', 'Voice: title', 'Voice'],
    ['boardTitle', 'Final page: big title', 'Final page'],
    ['boardLabel', 'Final page: message heading', 'Final page'],
    ['enjoy', 'Final page: closing line', 'Final page'],
    ['giftMsg', 'Final page: gift popup text', 'Final page']
  ];

  /** T = all words for this wish. custom text overrides win. */
  function get(occId, data) {
    var d = data || {}, occ = W.catalog && W.catalog.occasion(occId) || {}, g = group(d.relation), rel = d.relation && d.relation !== 'Other' ? d.relation : 'friend';
    var relLow = /^(mom|dad|parents)$/i.test(rel) ? rel : rel.toLowerCase();
    var b = BASE[g], o = (OCC[occId] || OCC.birthday)[g];
    var R = function (s) { return fill(s, d, relLow); };
    var T = {
      group: g, rel: relLow,
      eyebrow: R(b.eyebrow), openBtn: 'Open the wish', nowShowing: 'NOW SHOWING', startShow: 'Start the show',
      celebrateTitle: occ.celebrateTitle || 'Happy Celebration, {name}!', celebrateAction: occ.celebrateAction || 'Celebrate',
      celebrateHint: 'Tap the button for a little magic',
      revealQ: occ.reveal ? occ.reveal.question : 'Ready for your surprise?', revealYes: occ.reveal ? occ.reveal.yes : 'YES!', revealNo: occ.reveal ? occ.reveal.no : 'No',
      revealLines: o.lines, revealAfter: o.after,
      giftsTitle: 'Choose a gift', songTitle: b.songTitle, photosTitle: b.photosTitle,
      voiceTitle: 'Listen closely', voiceSub: b.voiceSub,
      boardTitle: occ.boardTitle || occ.headline || 'Happy Wishes!', boardLabel: b.board, enjoy: R(o.enjoy), bear: R(o.bear), sample: R(o.msg), defaultMessage: R(o.msg),
      giftMsg: R(b.giftMsg), signoff: b.signoff, finalHint: b.hint, kawaiiFinale: o.kw, kawaiiLine: 'HERE'
    };
    if (occ.isCustom) {
      var on = (d.occName || '').trim() || 'Warm Wishes';
      T.celebrateTitle = on + ', {name}!'; T.boardTitle = on.slice(0, 40); T.celebrateAction = 'Celebrate';
      T.revealQ = 'Ready for your ' + on + ' surprise?';
    }
    if (d.lang === 'hi' && W.words && W.words.hinglish) W.words.hinglish(T, occId, d, g, relLow);
    var cu = d.custom && d.custom.text || {};
    EDITABLE.forEach(function (e) { var v = cu[e[0]]; if (typeof v === 'string' && v.trim()) T[e[0]] = v.trim().slice(0, 90); });
    if (cu.boardTitle) T.boardTitle = cu.boardTitle.slice(0, 40);
    return T;
  }

  W.words = { get: get, group: group, EDITABLE: EDITABLE, DEFAULT_SIGNOFFS: DEFAULT_SIGNOFFS, fill: fill };
})();
