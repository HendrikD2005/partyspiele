import { show, on, app, bar, hero, esc, choice, chosen, keepAwake, onLeave, sfx } from '../core.js';
import { logo } from '../art.js';
import { likely, never } from '../content.js';
import { drawCard, ownLink } from '../own.js';

let to;
const LOGO = {
  likely: logo([['WER WÜRDE', 206, 42, 'w'], ['EHER?', 190, 64]], 'Wer würde eher'),
  never: logo([['ICH HAB', 160, 42, 'w'], ['NOCH NIE', 236, 58]], 'Ich hab noch nie'),
};

function setup() {
  show(`${hero('karten', 'Wer würde eher?')}
  <p class="rules"><strong>Wer würde eher:</strong> Auf drei zeigen alle auf eine Person. Wer die meisten Finger abbekommt, kriegt einen Punkt.</p>
  <p class="rules"><strong>Ich hab noch nie:</strong> Wer es doch schon getan hat, meldet sich und nimmt den Punkt. Oder ihr spielt mit Schlucken statt Punkten.</p>
  ${choice('cards.mode', 'Karten', [['mix', 'Gemischt'], ['likely', 'Wer würde eher'], ['never', 'Ich hab noch nie']], 'mix')}
  ${ownLink('Eigene Karten hinzufügen')}
  <div class="push"><button class="btn start">Karten austeilen</button></div>`, { theme: 'karten' });
  on('.start', () => card(chosen('cards.mode')));
}

function card(mode) {
  const l = mode === 'mix' ? Math.random() < .5 : mode === 'likely';
  show(`${bar('')}
  <div class="deck"><i></i><i></i><i></i><article class="play">${LOGO[l ? 'likely' : 'never']}<p>${esc(l ? '… ' + drawCard('likely', likely) + '?' : '… ' + drawCard('never', never) + '.')}</p><small>Karte zur Seite wischen</small></article></div>
  <div class="push"><button class="btn next">Nächste Karte</button></div>`, { theme: l ? 'karten' : 'never', cls: 'full' });
  const c = app.querySelector('.play');
  let x0 = null, dx = 0, gone = false;
  const fling = dir => {
    if (gone) return;
    gone = true; sfx.card(); c.classList.remove('drag');
    c.style.transform = `translateX(${dir * 130}%) rotate(${dir * 24}deg)`; c.style.opacity = 0;
    to = setTimeout(() => card(mode), 230);
  };
  c.addEventListener('pointerdown', e => { if (gone) return; x0 = e.clientX; dx = 0; c.classList.add('drag'); try { c.setPointerCapture(e.pointerId); } catch { /* egal */ } });
  c.addEventListener('pointermove', e => { if (x0 === null || gone) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 16}deg)`; });
  const drop = () => { if (x0 === null) return; x0 = null; c.classList.remove('drag'); Math.abs(dx) > 80 ? fling(Math.sign(dx)) : (c.style.transform = ''); };
  ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, drop));
  on('.next', () => fling(-1));
}

export default {
  title: 'Wer würde eher?', count: '3 bis 30', desc: 'Dazu „Ich hab noch nie“. Gut für große Runden.',
  start() { keepAwake(); onLeave(() => clearTimeout(to)); setup(); },
};
