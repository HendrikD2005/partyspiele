import { show, on, bar, hero, face, comic, esc, rnd, shuffle, draw, choice, chosen, bindMulti, chosenMulti, players, playersEditor, bindPlayers, keepAwake, sfx, buzz } from '../core.js';
import { pairs } from '../content.js';
import { catPicker, pickWord, ownLink } from '../own.js';

const theme = 'imposter', o = { theme }, full = { theme, cls: 'full' };

function setup() {
  show(`${hero('imposter', 'Imposter')}
  <p class="rules">Alle bekommen dasselbe geheime Wort, nur der Imposter nicht. Reihum sagt jeder einen Hinweis aus einem Wort. Danach stimmt ihr ab, wer geblufft hat.</p>
  ${playersEditor(3)}
  ${choice('imp.n', 'Wie viele Imposter?', [['auto', 'Automatisch'], ['1', '1'], ['2', '2'], ['3', '3']], 'auto')}
  ${choice('imp.hint', 'Hilfe für den Imposter', [['cat', 'Kennt die Kategorie'], ['none', 'Weiß gar nichts'], ['pair', 'Bekommt ein ähnliches Wort']], 'cat')}
  <p class="hint tight">Beim ähnlichen Wort weiß niemand, wer der Imposter ist, auch er selbst nicht. Kategorien gelten dann nicht.</p>
  ${catPicker('imp.cats', 'Ohne Auswahl kommt gemischt, was jeder kennt. Stars, Filme und anderes Fanwissen wählst du dazu.')}
  ${ownLink('Eigene Wörter hinzufügen')}
  <div class="push"><button class="btn start">Runde starten</button></div>`, o);
  bindPlayers(); bindMulti();
  on('.start', () => begin({ n: chosen('imp.n'), hint: chosen('imp.hint'), cats: chosenMulti('imp.cats') }));
}

function begin(opt) {
  const names = players.list;
  let cat, word, fake;
  if (opt.hint === 'pair') [word, fake] = shuffle(draw('pairs', pairs.map(p => p.join('/'))).split('/'));
  else ({ cat, word } = pickWord(opt.cats, true));
  const want = opt.n === 'auto' ? (names.length >= 13 ? 3 : names.length >= 7 ? 2 : 1) : +opt.n;
  const n = Math.min(want, Math.floor((names.length - 1) / 2)); // Imposter bleiben in der Minderheit
  const imps = new Set(shuffle(names).slice(0, n));
  deal({ opt, names, cat, word, fake, imps }, 0);
}

function deal(g, i) {
  const name = g.names[i], imp = g.imps.has(name), last = i === g.names.length - 1;
  show(`${bar('Imposter')}
  <div class="slot"><div class="under" aria-live="polite"></div>
    <div class="cover" role="button" tabindex="0" aria-label="${esc(name)}: Karte aufdecken. Leertaste gedrückt halten.">
      <p class="hint">Gib das Handy an</p><p class="name">${comic(name)}</p>${face(name)}
      <p class="pull"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 20V5M5 11l7-7 7 7" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>Karte hochziehen</p>
    </div></div>
  <div class="push"><button class="btn next" disabled>${last ? 'Alle wissen Bescheid' : 'Weitergeben'}</button></div>`, full);
  const cover = document.querySelector('.cover'), under = document.querySelector('.under'), next = document.querySelector('.next');
  let y0 = null, wipe;
  const max = () => cover.offsetHeight * .62;
  const lift = d => { cover.style.transform = `translateY(${-d}px) rotate(${-d / 90}deg)`; if (d > max() * .55) next.disabled = false; };
  const fill = () => {
    clearTimeout(wipe);
    under.innerHTML = imp && !g.fake
      ? `<span class="badge no">&times;</span><p class="role">Imposter</p><p>${g.opt.hint === 'cat' ? `Kategorie: <strong>${esc(g.cat)}</strong>` : 'Lass dir nichts anmerken.'}</p>`
      : `<span class="badge">&#10003;</span><p>Dein Wort ist</p><p class="role">${esc(imp ? g.fake : g.word)}</p>`;
  };
  const close = () => {
    if (y0 === null) return;
    y0 = null; cover.classList.remove('drag'); cover.style.transform = '';
    wipe = setTimeout(() => { under.innerHTML = ''; }, 350); // nichts bleibt lesbar liegen
  };
  cover.addEventListener('pointerdown', e => { y0 = e.clientY; cover.classList.add('drag'); try { cover.setPointerCapture(e.pointerId); } catch { /* egal */ } fill(); });
  cover.addEventListener('pointermove', e => { if (y0 !== null) lift(Math.max(0, Math.min(max(), (y0 - e.clientY) * 1.25))); });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(t => cover.addEventListener(t, close));
  cover.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (y0 === null) { y0 = 0; fill(); lift(max()); } } });
  cover.addEventListener('keyup', close);
  cover.addEventListener('contextmenu', e => e.preventDefault());
  on('.next', () => last ? talk(g) : deal(g, i + 1));
}

function talk(g) {
  const first = g.names[rnd(g.names.length)];
  show(`${bar('Imposter')}
  <div class="mid"><div class="starter">${face(first)}</div><p class="name">${comic(first)}</p><p class="sub"><strong>fängt an</strong></p>
  <p class="sub">Reihum ein Hinweis pro Person, zwei Runden lang. Dann zählt auf drei und zeigt alle auf euren Verdacht.</p>
  <p class="pill">${g.imps.size === 1 ? '1 Imposter' : `${g.imps.size} Imposter`} im Spiel</p>
  <p class="sub">${g.fake ? 'Ein Wort ist anders. Vielleicht deins? Bleib vage, bis du es weißt.' : 'Wer erwischt wird, darf das Wort noch raten und so doch gewinnen.'}</p></div>
  <div class="push"><button class="btn end">Auflösen</button></div>`, full);
  on('.end', () => { sfx.reveal(); buzz(200); reveal(g); });
}

function reveal(g) {
  show(`${bar('Auflösung')}
  <div class="mid"><p class="sub"><strong>${g.imps.size > 1 ? 'Die Imposter waren' : 'Der Imposter war'}</strong></p>
  <div class="caught">${[...g.imps].map(n => `<figure>${face(n, 'c')}<figcaption>${comic(n)}</figcaption></figure>`).join('')}</div>
  <div class="paper"><p>Das Wort war</p><p class="role">${esc(g.word)}</p>${g.fake ? `<p>Beim Imposter stand</p><p class="role">${esc(g.fake)}</p>` : ''}</div></div>
  <div class="push"><button class="btn again">Nächste Runde</button><button class="btn alt set">Einstellungen</button></div>`, full);
  on('.again', () => begin(g.opt)); on('.set', setup);
}

export default {
  title: 'Imposter', count: '3 bis 30', desc: 'Einer kennt das Wort nicht und muss bluffen.',
  start() { keepAwake(); setup(); },
};
