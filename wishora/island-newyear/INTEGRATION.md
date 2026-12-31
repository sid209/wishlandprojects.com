# Island ko website me jodna

## Kaise chalta hai
Start screen par ek form hai: apna naam, doosre ka naam, letter aur photos (1–8).
`Enter the island` isi form ka submit button hai — naam, letter aur kam se kam ek photo bhare bina island nahi khulta.
Jo data visitor bharta hai wahi island par use hota hai.

## Tarika 1: backend config.js banaye (optional prefill)
    window.WISH = {
      from: "Aman", to: "Neha",
      letter: "Happy New Year...",
      wish: "Board par dikhne wali wish",
      photos: ["https://.../1.jpg", "https://.../2.jpg"]   // max 8
    };
Ye values form me pehle se bhar deti hain (aur photos island par lag jati hain), lekin visitor ko form submit karna phir bhi zaroori hai.
User ke text ko JSON.stringify se hi file me daalein.

## Tarika 2: data aane ke baad call karein
    Island.load({ from, to, letter, wish, photos });
`island.js` ke baad kabhi bhi call kar sakte hain. Ye island ka data (naam, letter, board wish, photos) update karta hai.

## Zaroori
- Sabhi files ek hi folder me rahen: index.html, island.js, sound.js, config.js
- Photos doosre domain se hon (jaise Firebase Storage) to us storage par CORS allow karna padega,
  warna frame me photo nahi aayegi.
- Page ko iframe ya WebView me chalayein to JavaScript aur WebGL chalu hona chahiye.

## Receiver ki wish save karna
Jab koi board par wish pin kare, page ye event bhejta hai:
    addEventListener("island:wish", e => { /* e.detail.wish ko backend me save karein */ });

## Licence
island.js me three.js aur canvas-confetti (unke licence ke saath) shamil hain.
Camping models aapke diye pack se hain; publish karne se pehle pack ka licence check karein.
