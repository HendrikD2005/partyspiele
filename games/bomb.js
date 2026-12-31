import { show, on, bar, hero, face, comic, esc, pick, draw, choice, chosen, players, keepAwake, onLeave, sfx, buzz } from '../core.js';
import { bombSvg, boomSvg } from '../art.js';
import { bombCategories, syllables } from '../content.js';
import { drawCard, ownLink } from '../own.js';

const theme = 'bombe', o = { theme }, full = { theme, cls: 'full live' };
const SLOW = 500, FAST = 150; // Millisekunden zwischen Tick und Tack
const RANGE = { kurz: [12, 30], mittel: [20, 55], lang: [35, 90] };
let timer, fuse, hits = {};
const quiet = () => { clearTimeout(timer); fuse?.stop(); };

function setup() {
  quiet();
  show(`${hero('bombe', 'Pass the Bomb')}
  <p class="rules">Sag etwas Passendes und gib das Handy schnell weiter. Nichts doppelt! Wer die Bombe hat, wenn sie hochgeht, kassiert einen Punkt. Wenige Punkte sind gut.</p>
  ${choice('bomb.mode', 'Aufgabe', [['cat', 'Kategorie'], ['syl', 'Silbe im Wort'], ['mix', 'Gemischt']], 'mix')}
  ${choice('bomb.len', 'Zündschnur', [['kurz', 'Kurz'], ['mittel', 'Mittel'], ['lang', 'Lang']], 'mittel')}
  <p class="hint">${players.list.length ? `Punkte werden für die ${players.list.length} eingetragenen Leute gezählt.` : 'Für eine Punkteliste vorher bei Imposter oder Dart Namen eintragen.'}</p>
  ${ownLink('Eigene Themen hinzufügen')}
  <div class="push"><button class="btn start">Bombe zünden</button></div>`, o);
  on('.start', () => begin({ mode: chosen('bomb.mode'), len: chosen('bomb.len') }));
}

function begin(opt) {
  const syl = opt.mode === 'syl' || (opt.mode === 'mix' && Math.random() < .4);
  const [a, b] = RANGE[opt.len], total = (a + Math.random() * (b - a)) * 1000, l = players.list, t0 = performance.now();
  show(`${bar('Pass the Bomb')}
  <div class="mid"><p class="name">${comic('Die Bombe tickt!')}</p>${l.length ? `<p class="sub"><strong>${esc(pick(l))}</strong> beginnt</p>` : ''}<div class="bombe">${bombSvg()}</div></div>
  <button class="taskbox" ${syl ? '' : 'disabled'}><span>${syl ? 'Ein Wort mit' : 'Nenne etwas zum Thema'}</span><strong class="task"></strong><span>${syl ? 'Gesagt? Hier tippen, dann weitergeben' : 'Gesagt? Weitergeben!'}</span></button>`, full);
  const task = document.querySelector('.task'), bombe = document.querySelector('.bombe');
  const next = () => { task.textContent = syl ? draw('syl', syllables) : drawCard('bomb', bombCategories); };
  next();
  if (syl) on('.taskbox', () => { next(); sfx.card(); buzz(20); });
  // Gleichmäßiges Ticktack, das vor dem Knall hektisch wird. Manchmal auch nur zum Schein, damit niemand den Knall vorausahnt.
  const panic = total - 1000 * (3 + Math.random() * 9);
  const bluff = Math.random() < .6 ? total * (.15 + Math.random() * .4) : Infinity, calm = bluff + 3000 + Math.random() * 3500;
  let hi = false, beat = SLOW, due = t0;
  quiet(); fuse = sfx.fuse();
  const tick = () => {
    const now = performance.now(), t = now - t0, hot = t > panic || (t > bluff && t < calm);
    if (t >= total) return boom(opt);
    beat += hot ? (FAST - beat) * .11 : (SLOW - beat) * .3;
    const heat = (SLOW - beat) / (SLOW - FAST);
    hi = !hi; sfx.tick(hi, .25 + .1 * heat); fuse.set(heat); bombe.classList.toggle('t', hi);
    if (hot) buzz(12);
    due = Math.max(due + beat, now); timer = setTimeout(tick, due - now);
  };
  tick();
}

function boom(opt) {
  quiet(); sfx.boom(); buzz([400, 80, 600]);
  const l = players.list;
  show(`${bar('Bumm!')}
  <div class="mid">${boomSvg()}${l.length ? `<p class="sub">Wer hatte die Bombe?</p><div class="names">${l.map((n, i) => `<button data-i="${i}">${face(n, 'b')}<span>${esc(n)}${hits[n] ? ` (${hits[n]})` : ''}</span></button>`).join('')}</div>` : '<p class="sub">Wer das Handy hält, hat verloren.</p>'}</div>
  <div class="push"><button class="btn again">Nächste Bombe</button><button class="btn alt set">Einstellungen</button></div>`, full);
  on('.names button', e => {
    const n = l[+e.currentTarget.dataset.i]; hits[n] = (hits[n] || 0) + 1; table(opt);
  });
  on('.again', () => begin(opt)); on('.set', setup);
}

function table(opt) {
  const l = [...players.list].sort((a, b) => (hits[a] || 0) - (hits[b] || 0));
  show(`${bar('Punkte')}<ul class="score">${l.map(n => `<li>${face(n)}<span>${esc(n)}</span><b>${hits[n] || 0}</b></li>`).join('')}</ul>
  <div class="push"><button class="btn again">Nächste Bombe</button><button class="btn alt reset">Punkte löschen</button></div>`, full);
  on('.again', () => begin(opt)); on('.reset', () => { hits = {}; table(opt); });
}

export default {
  title: 'Pass the Bomb', count: '2 bis 30', desc: 'Wort sagen, Handy weitergeben, nicht explodieren.',
  start() { keepAwake(); onLeave(quiet); setup(); },
};
