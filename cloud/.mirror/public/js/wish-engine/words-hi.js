/* ===== words-hi.js - message SUGGESTIONS (English + Hinglish) and the Hinglish wish text pack =====
   Hinglish = Hindi written in Roman letters. Used when a wish's language is "Hinglish" (data.lang === 'hi').
   Loaded after words.js; words.get() calls W.words.hinglish(T, ...) when needed. Kawaii game label texts stay English. */
(function () {
  'use strict';
  var W = window.W = window.W || {};
  var WD = W.words;

  /* address word + tone line per relationship group */
  var EN_W = { R: ', my love', F: ', {rel}', Fr: ', my friend', Fo: '' };
  var EN_T = { R: ' I love you endlessly.', F: ' Thank you for always being there.', Fr: ' Let us party soon!', Fo: ' Wishing you good health and success.' };
  var HI_W = { R: ', meri jaan', F: ', {rel}', Fr: ', yaar', Fo: '' };
  var HI_T = { R: ' Tumse bahut pyaar hai.', F: ' Hamesha saath dene ke liye shukriya.', Fr: ' Party jaldi karte hain!', Fo: ' Aapko achhi sehat aur safalta mile.' };
  /* Hinglish pronouns: close (tum) vs respectful (aap) */
  var HI_Y = { tum: { y: 'tum', ke: 'tumhare', ki: 'tumhari', ko: 'tumhe', hai: 'ho' }, aap: { y: 'aap', ke: 'aapke', ki: 'aapki', ko: 'aapko', hai: 'hain' } };
  function pron(g) { return g === 'R' || g === 'Fr' ? HI_Y.tum : HI_Y.aap; }

  var EN = {
    birthday: ['Happy birthday{w}! Wishing you a day full of joy, laughter and your favourite things.{t}', 'Another year older, another year more wonderful. Happy birthday{w}!', 'Thank you for being in my life. May this birthday bring you everything your heart wishes for.{t}', 'Cake, candles and a big smile - you deserve it all today. Happy birthday{w}!', 'Make a wish, blow out the candles and know that I am wishing the very best for you. Happy birthday{w}!'],
    anniversary: ['Happy anniversary{w}! Here is to every memory we have made and all the ones still to come.{t}', 'Another year, another reason to celebrate. Happy anniversary{w}!', 'Thank you for the love, the laughter and the little moments. Happy anniversary{w}!', 'Cheers to a love story that only gets better with time. Happy anniversary{w}!', 'Wishing you a day as special as the bond you share. Happy anniversary{w}!'],
    wedding: ['Congratulations on your wedding{w}! May your life together be full of love and laughter.{t}', 'Two hearts, one beautiful journey begins today. Congratulations{w}!', 'Wishing you a lifetime of happiness, togetherness and blessings.{t}', 'Today starts your favourite chapter yet. Congratulations{w}!', 'May every day of your marriage feel as magical as today. Congratulations{w}!'],
    love: ['I just wanted to say I love you{w}. You make every day brighter.{t}', 'Thank you for being you. I am so grateful to have you in my life{w}.', 'No special reason - you are simply loved, and I wanted you to know it{w}.', 'Distance, time, busy days - nothing changes how much you mean to me{w}.', 'If I could, I would send you a thousand hugs today. Love you{w}!'],
    christmas: ['Merry Christmas{w}! Wishing you a season full of warmth, joy and cosy moments.{t}', 'May your Christmas be filled with laughter, good food and the people you love. Merry Christmas{w}!', 'Thank you for being part of my year. Wishing you a magical Christmas{w}.{t}', 'Snow, lights and a little bit of magic - Merry Christmas{w}!', 'Sending you a big Christmas hug and all my best wishes{w}.'],
    newyear: ['Happy New Year{w}! May the year ahead bring you health, happiness and every dream you are chasing.{t}', 'Cheers to new beginnings and brighter days. Happy New Year{w}!', 'Thank you for being part of my year. Here is to an even better one{w}.{t}', 'Leave the worries behind and step into the new year with a smile. Happy New Year{w}!', 'New year, new hopes, same wonderful you. Happy New Year{w}!'],
    diwali: ['Happy Diwali{w}! May the festival of lights fill your life with happiness and prosperity.{t}', 'Wishing you a Diwali full of diyas, sweets and laughter. Shubh Deepavali{w}!', 'May your home glow with love and light this Diwali{w}.{t}', 'Light a diya, share a sweet, spread a smile. Happy Diwali{w}!', 'Sending you light, love and blessings this Diwali{w}.'],
    custom: ['Happy {occ}{w}! Wishing you a day full of joy, warmth and happiness.{t}', 'May this {occ} bring you peace, love and every good thing{w}.', 'Thinking of you on {occ}. Sending you my warmest wishes{w}!', 'Wishing you and your family a wonderful {occ}{w}.{t}', 'May the blessings of {occ} stay with you all year{w}.'],
    miss: ['I miss you so much{w}. Counting the days until we meet again.{t}', 'Wherever you are, you are in my thoughts today. Missing you lots{w}.', 'Things are just not the same without you. See you soon{w}!', 'Sending you a big virtual hug because I miss you{w}.', 'Every little thing reminds me of you. Cannot wait to see you{w}.']
  };
  var HI = {
    birthday: ['Janamdin mubarak ho{w}! Aaj ka din khushiyon, hansi aur {ki} pasandida cheezon se bhara ho.{t}', 'Ek saal aur bade, ek saal aur pyaare. Happy birthday{w}!', 'Meri zindagi mein hone ke liye shukriya. Ye birthday {ko} wo sab de jo dil chahta hai.{t}', 'Cake, candles aur badi si smile - aaj {ko} sab kuch milna chahiye. Happy birthday{w}!', 'Wish maango, candles bujhao - {ke} liye meri dil se sirf achhi duayein hain. Happy birthday{w}!'],
    anniversary: ['Happy anniversary{w}! Har yaadgar pal ke naam, aur un sabke naam jo abhi baaki hain.{t}', 'Ek saal aur, jashn manane ki ek wajah aur. Happy anniversary{w}!', 'Pyaar, hansi aur chhote-chhote palon ke liye shukriya. Happy anniversary{w}!', 'Aisi love story ke naam jo har saal aur khoobsurat hoti hai. Happy anniversary{w}!', 'Aaj ka din utna hi khaas ho jitna {ke} rishte ka bandhan hai. Happy anniversary{w}!'],
    wedding: ['Shaadi ki bahut bahut badhai{w}! {ke} saath ka safar pyaar aur hansi se bhara rahe.{t}', 'Do dil, ek khoobsurat safar - aaj se shuru. Badhai ho{w}!', 'Zindagi bhar ki khushiyan, saath aur aashirvaad mile.{t}', 'Aaj se {ke} sabse pyaare chapter ki shuruaat hai. Badhai ho{w}!', 'Shaadi ka har din aaj jitna hi jaadui ho. Badhai ho{w}!'],
    love: ['Bas ye kehna tha - bahut pyaar hai{w}. {ke} hone se har din khoobsurat lagta hai.{t}', '{ko} apni life mein paake main bahut shukrguzaar hoon. Shukriya{w}!', 'Koi khaas wajah nahi - bas ye batana tha ki {y} mere liye bahut khaas {hai}{w}.', 'Doori ho ya busy din - kuch nahi badalta ki {y} mere liye kitne zaroori {hai}{w}.', 'Aaj ke liye hazaar hugs aur dher saara pyaar bhej diya{w}!'],
    miss: ['Bahut yaad aa rahi hai{w}. Milne tak ek ek din gin gin ke guzar raha hai.{t}', 'Aaj poora din {ki} yaad aati rahi{w}.', '{ke} bina sab kuch adhura lagta hai. Jaldi milte hain{w}!', 'Ek bada sa virtual hug, kyunki {ki} bahut yaad aa rahi hai{w}.', 'Har chhoti cheez {ki} yaad dilati hai. Milne ka intezaar hai{w}.']
  };

  function clean(s) { return s.replace(/\s+,/g, ',').replace(/\{rel\}/g, '{rel}').replace(/ {2,}/g, ' ').replace(/^\s*,\s*/, ''); }
  function render(tpl, g, d, rel, hi) {
    var p = pron(g), s = tpl.replace(/\{w\}/g, (hi ? HI_W : EN_W)[g]).replace(/\{t\}/g, (hi ? HI_T : EN_T)[g]);
    if (hi) s = s.replace(/\{(y|ke|ki|ko|hai)\}/g, function (m, k) { return p[k]; });
    return clean(s).replace(/\{rel\}/g, rel).replace(/\{name\}/g, d.recipient || 'you').replace(/\{occ\}/g, d.occName || 'this special day');
  }

  /** 3 tap-to-fill suggestions for this occasion + relationship + language. page rotates the set. */
  WD.suggest = function (occId, data, page) {
    var d = data || {}, g = WD.group(d.relation), hi = d.lang === 'hi', lib = (hi ? HI : EN)[occId] || (hi ? HI : EN).birthday;
    var rel = d.relation && d.relation !== 'Other' ? (/^(mom|dad|parents)$/i.test(d.relation) ? d.relation : String(d.relation).toLowerCase()) : 'friend';
    var out = [], n = lib.length, start = ((page || 0) * 3) % n;
    for (var i = 0; i < 3; i++) out.push(render(lib[(start + i) % n], g, d, rel, hi));
    return out;
  };

  var COMMON = {
    birthday: { celebrateTitle: 'Janamdin mubarak, {name}!', celebrateAction: 'Candles bujhao', revealQ: 'Birthday surprise ke liye ready ho?', after: 'Mujhe pata tha tum haan bologe! 🎉', bear: 'Dil se dher saari duayein!', enjoy: 'Aaj ka din enjoy karo!' },
    anniversary: { celebrateTitle: 'Happy Anniversary, {name}!', celebrateAction: 'Cheers karo', revealQ: 'Anniversary surprise ke liye ready ho?', after: 'Mujhe pata tha tum haan bologe! 💍', bear: 'Hamesha saath', enjoy: 'Humare naam ek cheers!' },
    wedding: { celebrateTitle: 'Badhai ho, {name}!', celebrateAction: 'Phool barsao', revealQ: 'Shaadi ke surprise ke liye ready ho?', after: 'Bahut bahut badhai! 💐', bear: 'Pyaar aur aashirvaad', enjoy: 'Bahut bahut badhai!' },
    love: { celebrateTitle: '{name}, tum meri sab kuch ho', celebrateAction: 'Pyaar bhejo', revealQ: 'Kya tum mujhse pyaar karte ho?', revealYes: 'HAAN', revealNo: 'NAHI', after: 'Mujhe pata tha tum haan bologe ♥', bear: 'Tum meri duniya ho', enjoy: 'Bahut pyaar!' },
    miss: { celebrateTitle: '{name}, mujhe tumhari yaad aati hai', celebrateAction: 'Hug bhejo', revealQ: 'Kya tumhe bhi meri yaad aayi?', revealYes: 'HAAN', revealNo: 'NAHI', after: 'Mujhe pata tha ♥', bear: 'Bahut yaad aati hai', enjoy: 'Jaldi milte hain!' }
  };
  var HI_LINES = ['Ruko... pakka? 😏', 'Nahi, ye sahi nahi hai...', 'Phir se try karo 😜', 'Serious ho jao...', 'Chalo, last chance...'];
  var HI_BASE = {
    R: { eyebrow: 'Meri jaan ke liye ek surprise', songTitle: 'Ek gaana jo humari yaad dilata hai', photosTitle: 'Humari yaadein', voiceSub: 'Meri awaaz mein ek chhoti si baat.', giftMsg: 'Tumse bahut bahut pyaar hai, {name}.', signoff: 'Dher saara pyaar,', hint: 'Tum meri duniya ho ✨', board: '✦ Tumhare liye ek paigaam ✦' },
    F: { eyebrow: 'Mere pyaare {rel} ke liye ek surprise', songTitle: 'Ek gaana jo maine aapke liye chuna', photosTitle: 'Humari family ki yaadein', voiceSub: 'Dil se kuch shabd, meri apni awaaz mein.', giftMsg: 'Aap mere liye poori duniya ho, {name}.', signoff: 'Dher saare pyaar ke saath,', hint: 'Aap sabse khaas hain ✨', board: '✦ Aapke liye ek paigaam ✦' },
    Fr: { eyebrow: 'Mere pyaare dost ke liye surprise', songTitle: 'Ek gaana jo tujhe dekh ke yaad aaya', photosTitle: 'Humari masti ki yaadein', voiceSub: 'Bas kuch baatein, meri awaaz mein.', giftMsg: 'Shukr hai tu meri life mein hai, {name}!', signoff: 'Tera dost,', hint: 'Best dost ever ✨', board: '✦ Tere liye ek paigaam ✦' },
    Fo: { eyebrow: 'Aapke liye ek khaas shubhkamna', songTitle: 'Aapke liye ek gaana', photosTitle: 'Kuch khoobsurat pal', voiceSub: 'Meri awaaz mein kuch achhe shabd.', giftMsg: 'Aapko dher saari shubhkamnayein, {name}.', signoff: 'Shubhkamnaon ke saath,', hint: 'Dher saari shubhkamnayein ✨', board: '✦ Aapke liye ek sandesh ✦' }
  };

  /** Overwrite T text with Hinglish. Custom edits are applied afterwards by words.get(), so they still win. */
  WD.hinglish = function (T, occId, d, g, rel) {
    var c = COMMON[occId] || COMMON.birthday, b = HI_BASE[g], R = function (s) { return WD.fill(s, d, rel); };
    T.eyebrow = R(b.eyebrow); T.songTitle = b.songTitle; T.photosTitle = b.photosTitle; T.voiceSub = b.voiceSub; T.giftMsg = R(b.giftMsg);
    T.signoff = b.signoff; T.finalHint = b.hint; T.boardLabel = b.board;
    T.openBtn = 'Wish kholo'; T.nowShowing = 'AB DEKHO'; T.startShow = 'Show shuru karo'; T.celebrateHint = 'Thoda magic dekhne ke liye button dabao';
    T.giftsTitle = 'Ek gift chuno'; T.voiceTitle = 'Dhyan se suno'; T.revealYes = c.revealYes || 'HAAN!'; T.revealNo = c.revealNo || 'Nahi';
    T.celebrateTitle = c.celebrateTitle; T.celebrateAction = c.celebrateAction; T.revealQ = c.revealQ; T.revealAfter = c.after; T.revealLines = HI_LINES;
    T.bear = c.bear; T.enjoy = c.enjoy;
    var m = WD.suggest(occId, d, 0)[0]; T.sample = m; T.defaultMessage = m;
    return T;
  };
})();
