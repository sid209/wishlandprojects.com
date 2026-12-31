/* ===== engine.test.cjs - Template Engine: build, theme application, sanitisation ===== */
'use strict';

const DATA_OK = { recipient: 'Riya', sender: 'Aarav', message: 'Happy Birthday!', music: 'happy' };

function fakeNode() {
  const classes = new Set();
  return {
    style: new Proxy({}, {
      set: (t, k, v) => { t[k] = v; return true; },
      get: (t, k) => {
        if (k === 'setProperty') return (p, v) => { t[p] = v; };
        if (k === 'getPropertyValue') return (p) => t[p];
        return t[k];
      }
    }),
    classList: {
      add: c => classes.add(c), remove: c => classes.delete(c),
      toggle: (c, on) => { const want = on === undefined ? !classes.has(c) : on; want ? classes.add(c) : classes.delete(c); },
      has: c => classes.has(c)
    },
    _classes: classes
  };
}

module.exports = {
  name: 'engine & theme',
  async run(ctx) {
    const { loadApp } = require('../loader.cjs');
    const app = loadApp();
    const W = app.W;
    const B = (occ, theme, data) => W.engine.build({ occasionId: occ, themeId: theme, data: data });

    /* ---------- build basics ---------- */
    const b1 = B('birthday', 'pastel', DATA_OK);
    ctx.check('build returns occasion/theme/template', b1.occ.short === 'Birthday' && b1.themeId === 'pastel' && !!b1.tpl);
    ctx.check('pastel scene set, photos+voice gracefully skipped',
      JSON.stringify(b1.scenes) === JSON.stringify(['opening', 'match', 'celebration', 'song', 'scratch', 'board']),
      JSON.stringify(b1.scenes));
    ctx.check('unknown theme falls back to a theme of the occasion', (B('birthday', 'zzz-nope', DATA_OK).themeId) === W.catalog.occasions.birthday.themes[0]);
    ctx.check('unknown occasion falls back to birthday', B('no-occ', 'romantic', DATA_OK).occ.short === 'Birthday');

    /* ---------- theme-specific scene sets ---------- */
    ctx.check('cinematic theme -> countdown scene present',
      B('birthday', 'cinematic', DATA_OK).scenes.includes('countdown'));
    ctx.check('kawaii theme -> kawaii game scene present',
      B('birthday', 'kawaii', DATA_OK).scenes.includes('kawaii'));

    /* ---------- media gating ---------- */
    const withMedia = B('love', 'romantic', {
      recipient: 'Riya', music: 'none',
      photos: ['data:image/png;base64,AAAA', 'data:image/jpeg;base64,BBBB', 'javascript:alert(1)', null].filter(Boolean),
      voice: { dataUrl: 'data:audio/webm;codecs=opus;base64,AAA' }
    });
    ctx.check('valid photos kept, javascript: URL dropped', withMedia.data.photos.length === 2, withMedia.data.photos.join());
    ctx.check('photo scenes appear only when photos exist', withMedia.scenes.includes('photopuzzle'));
    ctx.check('voice scene appears only with a voice dataUrl', withMedia.scenes.includes('voice'));

    const noMedia = B('love', 'interactive', { recipient: 'Riya' });
    ctx.check('no photos -> no photos scene', !noMedia.scenes.includes('photos'));
    ctx.check('no voice -> no voice scene', !noMedia.scenes.includes('voice'));

    const manyPhotos = B('love', 'scrapbook', {
      recipient: 'Riya',
      photos: ['data:image/png;base64,', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((v, i) => i === 0 ? v : 'data:image/png;base64,' + v)
    });
    ctx.check('photos capped at 8', manyPhotos.data.photos.length === 8, manyPhotos.data.photos.length);
    ctx.check('scrapbook theme -> flipbook scene with photos', manyPhotos.scenes.includes('flipbook'));

    /* ---------- song + youtube sanitising ---------- */
    const songOk = B('anniversary', 'romantic', {
      recipient: 'Riya', song: { name: 'My' + 'x'.repeat(60), dataUrl: 'data:audio/mpeg;base64,AAA' }
    });
    ctx.check('own song accepted from data:audio URL', !!songOk.data.song);
    ctx.check('song name capped at 40 chars', songOk.data.song.name.length === 40);
    const songBad = B('anniversary', 'romantic', { recipient: 'Riya', song: { name: 'x', dataUrl: 'data:text/html,evil' } });
    ctx.check('non-audio song dropped', songBad.data.song === null);
    const yt = B('anniversary', 'romantic', { recipient: 'Riya', youtube: { id: 'dQw4w9WgXcQ' } });
    ctx.check('valid youtube id kept (11 chars)', yt.data.youtube && yt.data.youtube.id === 'dQw4w9WgXcQ');
    const ytBad = B('anniversary', 'romantic', { recipient: 'Riya', youtube: { id: '<script>!' } });
    ctx.check('invalid youtube id dropped', ytBad.data.youtube === null);
    const ytUrl = B('anniversary', 'romantic', { recipient: 'Riya', youtube: { id: W.youtube.parse('https://youtu.be/dQw4w9WgXcQ?t=1') } });
    ctx.check('youtube link parsed from youtu.be short link', ytUrl.data.youtube && ytUrl.data.youtube.id === 'dQw4w9WgXcQ');
    ctx.check('music "custom" without a song degrades to none',
      B('anniversary', 'romantic', { recipient: 'Riya', music: 'custom' }).data.music === 'none');

    /* ---------- customisation sanitisation (nothing here can inject markup) ---------- */
    const cust = W.engine.normCustom({
      pal: { bg1: '#ff00ff', bg2: 'javascript:alert(1)', accent: '#GGGGGG', paper: '#ffffff', ink: '#000000', glow: '#ff0000', btn: '#0000ff' },
      text: { headline: '<script>alert(1)</script>Happy', other: 'ok'.repeat(60) },
      photo: { style: 'carousel', frame: 'evil', captions: false, label: '<b>Lab</b>' },
      skip: ['photos', 'a', 'really-long-scene', 'voice'],
      letterStyle: 'xss'
    });
    ctx.check('valid hex palette kept', cust.pal.bg1 === '#ff00ff' && cust.pal.glow === '#ff0000');
    ctx.check('non-hex palette values rejected', !cust.pal.bg2 && !cust.pal.accent);
    ctx.check('text sanitised (< > stripped, capped 90)', cust.text.headline === 'scriptalert(1)/scriptHappy' && cust.text.other.length === 90);
    ctx.check('photo style whitelisted, frame falls back', cust.photo.style === 'carousel' && cust.photo.frame === 'none');
    ctx.check('photo label tags stripped', cust.photo.label === 'bLab/b');
    ctx.check('skip list filtered to a-z scene names', JSON.stringify(cust.skip) === JSON.stringify(['photos', 'voice']));
    ctx.check('unknown letterStyle falls back to auto', cust.letterStyle === 'auto');
    /* New Year theme customisation: PIN / year / show title sanitised, invalid values dropped */
    const nyc = W.engine.normCustom({ ny: { pin: '12ab', year: '2030', title: '<b>My</b>   Year', extra: 'x' } });
    ctx.check('ny custom: valid year + clean title kept, bad PIN dropped, no unknown keys',
      nyc.ny.year === '2030' && nyc.ny.title === 'bMy/b Year' && !nyc.ny.pin && !('extra' in nyc.ny));
    const nyc2 = W.engine.normCustom({ ny: { pin: '2468' } });
    ctx.check('ny custom: 4-digit PIN kept, empty when not set',
      nyc2.ny.pin === '2468' && Object.keys(W.engine.normCustom({}).ny).length === 0);
    ctx.check('fireworks theme builds its New Year page + board',
      JSON.stringify(B('newyear', 'fireworks', DATA_OK).scenes) === JSON.stringify(['nyfire', 'board']));
    /* New Year scene is a full-screen embedded theme; photo + ny settings are part of custom */
    const nyScene = W.scenes.nyfire({ data: Object.assign({}, DATA_OK, { custom: W.engine.normCustom({ photo: { style: 'carousel', frame: 'gold', label: 'Moments' }, ny: { pin: '2468' } }) }), theme: W.catalog.theme('fireworks') });
    ctx.check('nyfire scene builds a full-screen frame with destroy()', !!(nyScene && nyScene.el && typeof nyScene.destroy === 'function'));
    ctx.check('island theme builds its island game + board', JSON.stringify(B('newyear', 'island', DATA_OK).scenes) === JSON.stringify(['island', 'board']));
    const islScene = W.scenes.island({ data: Object.assign({}, DATA_OK, { photos: [] }) });
    ctx.check('island scene builds a full-screen frame with destroy()', !!(islScene && islScene.el && typeof islScene.destroy === 'function'));
    const nycp = W.engine.normCustom({ photo: { style: 'book', frame: 'rose', captions: false, label: 'Us' } });
    ctx.check('photo display style / frame / captions are kept for the New Year theme',
      nycp.photo.style === 'book' && nycp.photo.frame === 'rose' && nycp.photo.captions === false && nycp.photo.label === 'Us');
    const skipBuild = B('birthday', 'pastel', {
      recipient: 'Riya',
      custom: { skip: ['celebration'] }
    });
    ctx.check('build honours user-skipped scenes', !skipBuild.scenes.includes('celebration'));
    ctx.check('board scene can never be skipped away', B('birthday', 'pastel', { recipient: 'Riya', custom: { skip: ['board'] } }).scenes.includes('board'));

    /* ---------- theme engine (CSS variables + light-bg detection) ---------- */
    const node = fakeNode();
    W.engine.applyTheme(node, W.catalog.theme('romantic'), null);
    ctx.check('theme palette written to CSS variables',
      node.style['--bg1'] === '#a3123a' && node.style['--accent'] === '#ffd36e' && node.style['--btn'] === '#5a0a1c');
    const light = fakeNode();
    W.engine.applyTheme(light, W.catalog.theme('romantic'), { pal: { bg1: '#ffffff', bg2: '#fffff0' } });
    ctx.check('light custom background -> wp-pastel class (readable text)', light.classList.has('wp-pastel'));
    const dark = fakeNode();
    W.engine.applyTheme(dark, W.catalog.theme('romantic'), { pal: { bg1: '#000000', bg2: '#000000' } });
    ctx.check('dark custom background -> wp-custom-dark class', dark.classList.has('wp-custom-dark'));

    /* ---------- word engine integration ---------- */
    const b2 = B('anniversary', 'floral', { recipient: 'Riya', signoff: 'With all my love,' });
    ctx.check('placeholder sign-off replaced by occasion sign-off', b2.data.signoff !== 'With all my love,' && !!b2.T.signoff);
    const b3 = B('anniversary', 'floral', { recipient: 'Riya', signoff: 'Forever yours, Aarav' });
    ctx.check('custom sign-off preserved', b3.data.signoff === 'Forever yours, Aarav');
  }
};