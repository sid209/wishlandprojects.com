# Wishora v7.5 - bigger, richer 2D art inside the wish pages

## v7.40 - New Year and Island New Year playable themes (first two in the theme list)
- New themes: **New Year** (fireworks story: PIN -> match -> fuse -> rocket -> midnight show -> photos -> letter -> video) and **Island New Year** (3D island game). Both run in a full-screen embedded page.
- **Island New Year opens the game directly**: the island's start form is filled from the wish (names, letter, photos; placeholder photos when the wish has none) and submitted for the visitor - no start screen and no theme settings are asked for this theme.
- New Year works like every other theme: theme tile + icon, palette, colours from the Colours panel (applied inside the theme), "Edit this page" pencils, "New Year" tab in Advanced (show title, year, 4-digit PIN, letter message, sign-off, YouTube video, photo display style / frame / captions / caption word), Add page, final page.
- The app's photo settings now apply inside the New Year game too: display style (Polaroids / Slider / Photo book / 3D ring), frame (none / gold / white / rose), captions and the caption word (on the photo page; frames also on the rope photos).
- **Ask once on create:** when the user starts to create with the New Year theme (Create page, Use This Template, Use this theme, or the preview), the app asks the New Year theme settings once (PIN, show year, show title, photo style, frame, captions) and saves them to `custom.ny` / `custom.photo`; a "New Year theme" box on the Create page shows the current values and can reopen the sheet. "Use this theme" carries the chosen theme into Create.
- Files: `themes/newyear/*`, `island-newyear/*` (copies under the app), `js/wish-engine/newyear-scenes.js` (scenes `nyfire`, `island`), `css/newyear.css`. Registered in `catalog.js`, `engine.js` (`ALL_SCENES`, `custom.ny`), `inlineedit.js`, `index.html`, `service-worker.js`.
- Tests: 13 themes, 117 templates (9 occasions x 13 themes), service worker `wishora-v7-40`.

## v7.15 - Cinematic story (first theme of the "playable" rebuild)
- Cinematic flow: Tap to begin -> curtain "Now showing" -> countdown starts by itself (Birthday with an age counts 0 up to the age with floating balloons, other wishes count 3-2-1) -> celebration -> **Photo board** (polaroids drop in, drag them, tap to zoom) -> **Chat** (the message arrives bubble by bubble in a phone) -> voice (if recorded) -> final page.
- "Pages" tab removed from Advanced (each theme now has its own fixed story). Advanced = Colours (+ Game for Kawaii). Guide updated.
- New scene types: `polaroids`, `chat` (editable with the pencil; photos use the photo options).

## v7.13.2
- Pencil icons now sit inside the thing they edit (picture, each text, buttons, music, YouTube link, sign-off), so they scroll and move with it. Taken from the supplied v7.14 zip. Each pencil opens only its own small edit sheet; page-level pencils (photos, letter, game, voice) open only that page's options. Letter message is edited on the Create page only.

## v7.13.1
- Preview: pencil icons on each part of the page (picture, words, button) open that page's editor; the big Edit button, Undo and Reset to default are gone; Advanced (colours, pages) and Change Theme sit side by side. Themes page: Edit this theme removed.

## v7.13
- **3-tap Create**: pick occasion, type name + relation + your name, tap Create wish. Theme and message are filled in; extras (message, photos, voice, music, YouTube, PIN, sparkles) sit under "Add extras".
- **My Own Wish** (custom template): type any festival or occasion name; words follow it.
- Quick Create card and the occasion chips removed from the Create page (change occasion with the "Change" button, details are kept).
- Themes: 3 recommended per occasion, "More themes" for the rest. Names, message, photos and PIN are edited only on the Create page.
- One **Edit** button with Normal (This page, Texts, Photos) and Advanced (Colours, Pages, Game).
- Saved screen: green WhatsApp button first, then link, QR, other share options.
- No forced login (silent guest), 3-slide tour, no full-screen ad on the first 3 Back taps.

## v7.8.1
- File pickers (photos, song) are now a real file input laid invisibly over the Add button, so a tap goes straight to the system picker (fixes Add doing nothing in some Android WebViews / in-app viewers).

## v7.8
- **YouTube song link**: paste a YouTube link (watch / youtu.be / shorts / embed) in the details page or Edit > Music; the song gift then shows the video player inside the wish (youtube-nocookie embed). Only the 11-character video id is stored. Needs internet; the video owner must allow embedding; YouTube may refuse to play when the page is opened from a local file (file://) - host the site on http(s).
- Photo picker accepts any image the phone gives (also files with no MIME type) and explains HEIC/AVIF problems.

## v7.7
- **Download video** on the Saved screen: builds a ~20 s slideshow video in the browser (title, photos, message, sign-off, music). MP4 (H.264 + audio) where the browser supports it, otherwise WebM. It is a styled slideshow, not a recording of every interactive scene. Own songs are included only if the browser supports audio capture.
- **Photos in the edit sheet**: add / remove photos (max 4) from Edit > Photos, no need to go back to the form.
- Reference video scenes (photo book, QR > cat Yes/No > gifts/song/letter) were already built in earlier versions.

## v7.6.1
- Your own artwork is used directly (background removed, in `assets/art/`): wedding rings, couple, 3 bouquets (white/pink/red) and 2 letter frames.
- Kawaii game: bouquet picker (Edit > Game) for the flower shop.
- Letter styles: new "Red rose frame" and "Gold heart frame".

## v7.6
- Diwali: the diya starts unlit and lights up when the button is tapped.
- New Year: the dark card is gone; tapping "Launch the fireworks" fires canvas fireworks.
- Kawaii game: new pink wrapped rose bouquet, redesigned flower cart and cookie shop (all 2D).
- Wedding: redesigned couple (bride in lace gown + veil, groom in tuxedo, twig heart frame, roses, ribbons).
- Own song: add an MP3/M4A/WAV (up to 2.5 MB) on the details page or in the edit sheet (Music tab / Gifts, Opening, Voice, Final pages). Plays only after a tap. Stored in this browser only.
- Letter styles (Edit > Letter tab or the Letter / Gifts page editor): Theme default, Rose heart card, Floral blush, Classic gold, Starry night.

- Hero art in wish scenes (gift, cake, rings, couple, teddy, heart, tree, diya, fireworks) is now larger and fully 2D illustration (no live 3D).
- Diya scene = diya on a podium with lotus flowers; fireworks scene = night-sky burst card; heart has floating hearts and sparkles.

# Wishora v7.4 - 2D illustrations inside the wish pages
- The wish scenes (opening gift, celebration cake / rings / heart / tree / diya / fireworks, teddy bear reveal, final page) and the home slider no longer use the live 3D objects; they show the new high-quality 2D illustrations instead.
- New 2D art: gift box with gold bow and floating ornaments, interlocked gold rings with diamond and flowers, glossy heart. Cake, bear, tree, diya and fireworks come from v7.3.

# Wishora v7.3 - 2D illustrated icons (like the reference images)
- Home template cards are now all 2D illustrations: Birthday (pink drip cake with twisted candles + roses), Anniversary (couple with florals), Wedding (line-art rings with diamond + flower), I Miss You (cute bear holding a heart), I Love You (fluffy cat with an "I love You" sign), Christmas (glossy cartoon tree with garland), New Year (fireworks night sky), Diwali (diya on a podium with lotus flowers).
- All 11 theme icons are redrawn and now each theme has its own icon: Romantic heart, Elegant black gift, Luxury crown, Pastel cake, Cinematic clapperboard, Royal rings + rose, Floral bouquet, Interactive balloons, Emotional letter, Scrapbook polaroids, Kawaii bear.
- Featured template icons (storybook, polaroids, jar of hearts, play-heart) redrawn too.
- The wish pages still use the same scenes; flat fallbacks (cake, bear, tree, diya, fireworks) use the new artwork. New file: js/core/art2d.js.

# Wishora v7.2 - only what was asked
- Wedding couple page: cartoon couple like the reference (groom navy suit + bow tie, bride coral gown, wavy hair, bouquet). Flat illustration, not 3D.
- Royal theme icon: gold rings with a cream rose and leaves. Floral theme icon: mixed rose bouquet with eucalyptus, fern and ribbon.
- Kawaii game: back to the 2D game (dog is NOT 3D); flower cart has the reference-style bouquet and the cookie table has the open cookie box.
- All theme icons and the theme preview stage are no longer 3D (flat illustrations again).

# Wishora v7.1
- Wedding couple redesigned like the reference: groom in navy suit with black bow tie, bride in coral gown with wavy hair and rose bouquet.
- Rose bouquet (Floral theme icon and game gift) is richer: red, pink and cream roses, more leaves.
- Kawaii game: flower cart now holds real 3D roses; cookies are round chocolate-chip cookies.
- Fix: heading text (e.g. "Congratulations") was dark on dark in Royal and other dark wish themes under the pastel look.

# Wishora v7 - 3D themes, couple and Kawaii game world
- New 3D objects (Three.js, toon style): bride and groom (Wedding celebration + theme preview), crown (Luxury), clapperboard (Cinematic), balloons (Interactive), envelope (Emotional), polaroids (Scrapbook); every theme icon (Home > Themes, theme tiles, theme info) is now a live 3D object.
- Theme preview stage (dog/bear + occasion object) is 3D.
- Kawaii Walk game now has a real 3D world: 3D animal, road, hills, sun, clouds, trees, flower cart, cookie table, plush shelf, collected gifts and finale heart. The game logic, speech bubbles and hold-circle are unchanged. Falls back to the old 2D drawing if WebGL is off or Performance mode is on.
- Files: js/core/hero3d-more.js, js/wish-engine/kawaii3d.js

# Wishora v6.1 - illustrated occasion cards
- Home cards for Anniversary, Wedding, Christmas and New Year now use high-quality illustrated card art in the style of the reference images: faceless couple with florals (Anniversary), line-art rings with diamond and flowers (Wedding), glossy cartoon tree with garland and baubles (Christmas), colourful fireworks night sky (New Year).
- Other home cards, the Final-page bear and the wish scenes stay real 3D (Three.js).

# Wishora v5.1 - real 3D
- Real WebGL 3D hero objects using the bundled Three.js r128 (`js/vendor/three.r128.min.js`, works offline, no CDN): birthday cake with flickering flames, gift box, heart, wedding rings, teddy bear, Christmas tree, Diwali diya, fireworks. Drag to rotate; they float and spin on their own.
- Used on the Opening (gift), Celebration (the occasion's object) and Reveal (teddy) scenes. Falls back to the old SVG art if WebGL is missing or "Light / performance mode" is on.
- `three.module.min.js` was not needed (plain script tags are used so the site still opens from a folder).
- Still flat SVG: home screen cards, Final page bear, Kawaii game. Objects are built from code (no .glb models yet).

# Wishora v5 (part 1) - photo book
- New **Photo book** scene (page-turn, 7 pages: cover, round photo + note, numbered photo grid, striped frame page, black & white page, "things I love about you" page, sign-off). Used by the Scrapbook, Royal and Floral themes. Tap / swipe / arrows to turn. Edit it from "Edit this page" (Photo book).
- Real 3D (Three.js) is NOT in yet: the library is not available in the build sandbox, so it can not be tested here.

# Wishora v4.1 - fixes
- Details page: wish-type buttons (Birthday, Anniversary, Wedding, I Miss You, I Love You, Christmas, New Year, Diwali) so the occasion can be changed without going back; names, relationship and your own message are kept.
- New occasions: Christmas, New Year, Diwali (art, words, suggestions, all 11 themes each = 88 templates).
- Themes page: Preview button removed; "Use This Template" opens the Preview page; "Edit details" is now a big bold button.
- Preview page: main button goes page by page ("Next page"), last page says "Confirm & Save"; "Skip to Confirm & Save" is below it.
- English / Hinglish switches removed; the site is English only.

# Wishora v4 - what changed
- **Pastel look (default)**: new `css/pastel.css` (soft pink / lavender / mint / peach). The old red + gold look is still available as "Romantic" in Settings > Appearance. Wish themes (the playable wishes) keep their own palettes.
- **3-step wizard** with a progress bar: Kiske liye -> Message -> Theme (then Preview / Confirm).
- **Quick Create** (Home and wizard step 1): only name + relationship, the rest (sender, date, message) is auto-filled and stays editable.
- **Ready message suggestions**: tap a suggestion to fill the box; "Show other ideas" rotates them.
- **English / Hinglish**: new screens and wish texts (`js/core/i18n.js`, `js/wish-engine/words-hi.js`). Older screens and the Kawaii game labels are still English.
- **Welcome tour** (4 screens, first visit; reopen from Settings), clear pink EDIT hints, draft auto-save with a "Draft saved" indicator.
- **Share**: WhatsApp button + QR code (`js/core/qr.js`, own encoder, verified with an independent decoder).
- **Undo** and **Reset to default** next to the edit buttons on the preview page.
- **Bigger buttons / readable text** by default, plus "Large text" and "Light / performance mode" in Settings.

Honest limits: wishes and share links still live in this browser's localStorage (no server yet), so a QR/WhatsApp link opens only on the same browser; PIN check is client-side; "3D" is layered SVG/CSS, not WebGL.

# Wishora - Create / Share / Surprise (v3.0.0)

Mobile-first, plain HTML/CSS/JS (no build step, no installs). Works from a web host, or by opening
`index.html` directly (service worker is skipped on file://).

## v6.0 - 3D redesign
- Objects redrawn after the reference images: kawaii panda/rabbit/bear/cat/dog (toon + ink outline), cartoon Christmas tree with garland + ornaments, diamond + flower wedding rings, rose bouquet, layered cream cake with twisted candles.
- One shared WebGL renderer feeds every 3D view (no context limit). Home occasion cards, banner, theme cards and the Final-page bear/art are now 3D.
- Fallback to the SVG art when WebGL is missing or Performance mode is on.

## Run
- Easiest: upload the folder to any static host (or `python3 -m http.server`) and open `index.html`.
- Sign up with any email (stored on this device only) or tap "Continue as guest".

## Folder map
- `data/catalog.js`       ONE canonical catalog: occasions, themes, templates, scene sets, music. Validated at start-up.
- `js/core/`              util, store (persistence), art (original SVG art + icons), router, ui (header/nav), wishes, app.
- `js/wish-engine/`       kawaii-animals + kawaii (playable Kawaii Walk game scene), security (PIN hash), message, audio, fx (animations), media (photos+voice), share, scenes, engine (template + theme + scene manager).
- `js/screens/`           splash, auth, home (Templates/Themes tabs), create (details), themes (theme picker + Kawaii customise),  preview (+confirm +saved), play (demo + recipient + PIN gate), mywishes, settings (+more +legal).
- `css/`                  tokens, base, screens, wish.

## Flow (v2)
Splash -> Sign up / Sign in -> Home (banner, search, **Templates** / **Themes** buttons)
-> tap an occasion (or a featured template) -> **Details form** (/create)
-> **Themes + preview page** (/themes: all 11 themes for every occasion, Customise for Kawaii Walk)
-> Personalised preview -> Final confirmation -> Saved + share -> Recipient view (PIN gate) -> My Wishes -> Settings.
Old links `#/occasion/:id` and `#/template/:id` redirect into the details form.

## What changed in v3.1
- Preview page has an EDIT bar above Change Theme / Continue: "Edit Colours" (colours, texts, photos, scenes) and "Edit this page" (edits only the page currently shown: opening, curtain, celebration, question, gifts, photos, voice, letter, final page, game). The preview refreshes on the same page after editing.

## What changed in v3
- Home > Themes: tapping a theme opens a PREVIEW-ONLY page (`#/theme/:id`, sample data, occasion switch, play sample). Wishes can only be created from Home > Templates.
- All words follow the occasion AND the relationship chosen in the form (`js/wish-engine/words.js`): opening line, reveal question replies, sign-off, board texts, sample/placeholder message, Kawaii finale text.
- Full customise panel on the themes page (all themes): Colours (8 presets + 7 pickers), Texts (every line editable), Photos (style, frame, captions), Scenes (switch pages on/off), Game tab for Kawaii Walk (walking animal, plushie-shelf animal, scenery, stops, speech-bubble texts incl. the finale text).
- Scenes are no longer clipped at the top (cake flames are visible) and the preview player is taller.

## What changed in v2
- Everything is free: no Free/Premium/PRO labels or plan concept anywhere.
- All 11 themes (Romantic, Kawaii Walk, Pastel, Elegant, Cinematic, Luxury, Royal, Floral, Interactive, Emotional, Scrapbook) work with all 5 occasions (55 templates).
- New theme **Kawaii Walk**: playable canvas game (hold the dashed circle, walk with the animal, collect gifts). Customise: animal (5), scenery (Sunset/Day/Night/Candy), which stops appear, and all speech-bubble texts.
- "3D" look: gradient/specular-shaded SVG art, drop shadows and pointer-follow CSS 3D tilt with layered depth. This is a layered CSS/SVG 3D effect, NOT WebGL/Three.js.
- Cake candles are now centred on the cake.

## Add a new occasion or theme (no new screens needed)
1. Add the theme/occasion object in `data/catalog.js` (palette, fields, texts, which scene set).
2. Reload. The catalog validator reports any missing reference on the splash screen.
New scene types: add `W.scenes.yourScene = function (ctx) {...}` in `js/wish-engine/scenes.js` and list it in a scene set.

## Honest limits - NOT built yet (prototype)
- Backend / database / media storage: wishes live in this browser only (localStorage). Links open only on the same device.
- Real security: the PIN is salted+hashed but checked in the browser, so it is not real access control.
- Real accounts, social sign-in, email reset and payments (all plans are free in this version).
- QR code generation, localization, scheduled delivery, MP4 export, Android packaging (Capacitor/TWA).
- Playable scenes copied from your reference videos (next round).
- Fonts (Google Fonts) need internet; offline the app falls back to system script/serif fonts.
- Voice recording needs microphone permission and HTTPS (or localhost).

## v7.9
- Pages are fully editable in every theme: Edit colours & more > Pages tab. Move pages up/down, remove any page, add any page (opening, countdown, celebration, question, gifts, photos, photo book, voice, letter, Kawaii game) to any theme. Final page is always last.
- A YouTube link now adds the "Choose a gift" page automatically in every theme (until you set your own page order).
- Removed "Add Your Own Song" (file attach) from the create page and editor. YouTube link stays.
- Options live on their own page: sign-off + letter style on Letter / Choose a gift, final message on Final page, YouTube on Choose a gift. Create page "More Options" now only has Sparkle effects.

## v7.10 - Ads (demo now, Google AdSense later)
- `js/ads-config.js` is the only file to edit. `mode: 'demo'` shows grey "Advertisement / Demo ad space" boxes. To go live: set `mode: 'live'`, your `client` (ca-pub-...) and each ad unit's numeric slot id, host the site on https, and upload `ads.txt` to the domain root with your real publisher id.
- Ad places: Home (bottom), My Wishes (bottom, only when you have wishes), about.html. NO ads in the wish player, game, preview, create form, themes, settings, pop-ups, or next to buttons (Google placement policy).
- Live mode shows one notice (Accept / Non-personalised) before any Google script loads. For visitors in the EEA/UK/Switzerland Google also requires a certified consent tool (AdSense > Privacy & messaging) - turn that on when you go live.
- New public pages for AdSense review: about.html, privacy.html, terms.html (fill the [YOUR ...] placeholders).

## v7.11
- New "Theme editing guide (with pictures)": More > Theme editing guide. 10 steps with screenshots (assets/guide/).
- Full-screen demo ad: once when the app opens (after the first-run tour), then on in-app Back buttons, never more often than every 2-3 minutes (random 120-180 s). Close button always works (enabled after 3 s). Never during wish player, game, preview, create, saved/share or login. Settings are in js/ads-config.js > interstitial.
- NOTE: Google AdSense does not allow custom full-screen/pop-up ads. In 'live' mode with Google the interstitial is switched off automatically (demoOnly:true). Use AdSense Auto ads > Vignette instead (Google controls timing), or another network with its own code via interstitial.renderReal.

## v7.12
- Opening full-screen ad now appears 30 s after the app opens (js/ads-config.js > interstitial.openDelaySec). If the visitor is on the first-run tour or watching a wish at that moment, it waits until a calm screen. No Back-button ad before it.
- Cinematic curtain page ("Now showing / Start the show") is full-bleed: the curtain fills behind the top bar and bottom controls, and the content is centred.
- Opening gift page: the extra "Open the wish" button is removed. With music: one "Open with music" button (speaker button mutes). Without music: one "Open the wish" button.


## v7.16 - Scrapbook story
Scrapbook theme flow: opening, taped photo table (photos stick in one by one, draggable, notes and stickers), photo book, scratch card (rub to reveal the message), voice, final page. Photo table is skipped without photos.

## v7.17 - Interactive story + Playable themes list
Interactive flow: opening, surprise question (dodging No), balloon pop (each balloon hides a line of the wish), gifts, final page. Home > Themes now has a "Playable themes" section under All Themes (catalog `playable` list) - add a theme key there each time one is rebuilt.

## v7.18 - Romantic story + Add page (Kawaii Walk)
Romantic flow: opening, love meter (tap the heart to 100%), photos, voice, sealed letter (break the wax seal), final page. Advanced editor has a new "Add page" tab: tick "Kawaii Walk game" to put the game as the 2nd-last page in any theme (custom.addGame); a Game tab then appears to customise it. Scratch card canvas now uses willReadFrequently (removes the console warning).

## v7.19 - Luxury story + layout fixes
Luxury flow: opening, golden vault (turn the 3 dials to the heart, door opens on the message), celebration, photos, voice, letter, final page. Layout: Question (reveal) and scratch card are vertically centred, gifts page sits at the top (the old "auto margin" rule pushed them to the bottom when the last child was hidden).

## v7.20 - Pastel story
Pastel flow: opening, match game (flip soft cards, find 3 pairs, message appears), celebration, photos, voice, letter, final page.

## v7.21 - Floral story + playable photo pages
Floral: opening, garden (water 4 seeds, flowers grow and reveal wish lines), celebration, photo book, voice, letter, final page. Romantic photo page is now a photo puzzle (swap tiles, up to 3 photos); Pastel photo page is now a swipe-away photo stack.

## v7.22 - Royal story
Royal: opening, royal decree (pull the golden rod to unroll the scroll with the message), celebration, photo book, voice, letter, final page.

## v7.23 - Emotional story
Emotional: opening, hold the heart (press and hold, ring fills, phone vibrates), misty photos (rub the glass to uncover each photo), voice, letter, final page.

## v7.24 - Elegant story + centred mini-game pages
Elegant: opening, gift ribbon (pull the golden ribbon, lid lifts, card with the message rises), celebration, frame gallery (tap each golden frame to look closer), voice, letter, final page. Emotional misty photos and other mini-game pages are now centred (old auto-margin rule pushed them to the bottom).

## v7.25 - Kawaii Walk story, Playable list removed
Kawaii Walk theme flow: opening, the walking game, draggable polaroids, chat bubbles, voice, final page. The "Add page > Kawaii Walk game" option in Advanced is unchanged (it is for the other themes). The home "Playable themes" tracking list and the PLAY tags were removed.

## v7.26 - Full-page book style
Every wish page is now full-bleed (the stage fills the whole screen, top and bottom controls float over it) and pages change with a book page-turn animation (forward: the page turns away to the left; back: it turns back in). Reduced-motion users get the old fade. Continue buttons sit above the bottom controls.

## v7.26 - Full-page slide-style photo book + new Elegant design
Photo book (Floral, Royal, Scrapbook): every page now fills the whole screen and pages slide like a book (the page follows your finger, or use the page arrows / tap). Elegant redesigned: ivory + champagne background, deep emerald and antique gold, thin gold frame line, emerald gift box; Luxury keeps black and gold.

## v7.27 - Photo-book designed spreads, Elegant removed
Photo book (Floral, Royal, Scrapbook) now has designed spreads like the reference video: cover, note page, photo-booth strips, heart-shaped photo collage, photo grid, "10 things I love about you" (uses your message sentences first, then sweet defaults), taped scrapbook page, framed photos, black and white portrait, end page. Elegant theme removed (10 themes now); old wishes/drafts that used Elegant open as Luxury.

## v7.28 Fixes
- Edit pencil (corner) moved below the sound button so it is never hidden.
- Interactive "Choose a gift" panels (photos, letter, song) now fit above the controls and are no longer cut off.

## v7.29 Guide, buttons, full screen
- New "How to edit" guide with 11 steps and fresh screenshots (Create, pencils, Advanced, Colours, Add page, Game, photos, gifts + YouTube, Save, Share).
- Button audit on all 10 themes: Kawaii "Skip" moved below the Back button (it hid behind the sound button); the vault's hidden pencil no longer sits behind the dials.
- Friend's link: the wish plays full screen (phone: asks browser for full screen on first tap; desktop: full height, no frame margin).
- Theme edit screen unchanged.

## v7.30 Edit page, receiver, Scrapbook book
- Edit / preview page is back to the v25 look (framed card, simple page change). Full-screen look and page-turn are used only for the receiver (friend's link and "Open wish").
- Receiver: the Kawaii game fills the whole screen edge to edge (empty space is painted with the scene colour).
- Scrapbook theme is now one light photo book: cover, scratch card, photo table, note page, heart collage, 10 things, framed photo, black and white photo, end. Old pages 3, 5 and 7 of the book are removed for this theme. Colours are light like the book.

## v7.31 Compatibility
- Removed the browser Fullscreen API call and the regex look-behind syntax, which older Android WebViews (code-editor previews such as Acode / Trebedit) can choke on. Full-screen look is pure CSS now.

## v7.32 One page of each kind
- Photo book: the photo-booth, 8-photo grid and scrapbook spread pages are removed from every book (7 pages now; Scrapbook adds scratch card + photo table = 9).
- Every theme now has exactly one playable letter page, one playable image page and one Song / YouTube video page (new standalone "Song / video" page). The duplicate plain Letter page is gone. Choose-a-gift (Interactive) keeps its three gifts.
- Choose-a-gift photo is bigger; scratch letter card is bigger and no longer cuts the text.
- Settings: Privacy card removed (Terms & Privacy stays under More).

## v7.33
- Scrapbook book: page 2 is now the gift page (Open with music).
- More menu: Edit guide, How Wishora works, Install, Policy pages, AI Image Prompt (external link). Roadmap removed.
- Policy pages: Privacy, Terms, Contact, About open the promptlibrary99 blog pages.

## v7.34
- Kawaii game on the receiver now scales to cover the full screen (crops at most ~16% of the width) so no empty band shows above it.

## v7.35
- New theme: Christmas ("Santa Gift Drop"). Scenes: opening, xmas (playable game + letter), polaroids (photos), voice, song, board.
- Files: js/wish-engine/christmas.js, css/christmas.css, assets/christmas/*.webp (from the Christmas Part 8 assets, converted to webp). Registered in catalog.js, engine.js ALL_SCENES, themes.js, art2d.js icon, index.html and service-worker.js.
- Christmas is the first recommended theme for the Christmas occasion.

## v7.36
- Song page: demo previews now carry a sample YouTube video so the video screen shows in every theme demo; edit preview without a link shows a "Your YouTube video plays here" screen; "Open on YouTube" fallback link under every video.

## v7.37
- Fix: on the first visit the occasion cards on #/create did nothing (router.go replace to the same address fired no hashchange). Router now redraws when the address is the same.

## v7.38
- Scrapbook book: gift page removed. AI Image Prompt link = https://promptlibrary99.blogspot.com.
- Romantic photo puzzle now uses up to 4 photos (was 3). Seal letter page centred.
- Royal: photo book replaced by the Royal portrait hall (velvet curtains, gold frames, up to 6 photos); song page gets curtains + gold video frame.

## v7.39 - full QA pass
- Checked all 99 occasion x theme demos, 9 create-save-share flows, nav, settings, More/Policy links, create form, editor, My Wishes actions: no errors.
- Fixed: Kawaii game "Skip" button was covered by the full-screen canvas (z-index).
- Fixed: YouTube field hint now says "Song page" (old text said "Choose a gift page").
