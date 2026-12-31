// Eigene Wörter und Karten, nur auf diesem Handy gespeichert. Dazu die Wortauswahl für Imposter und Stirnraten.
import { app, show, on, bar, esc, pick, draw, used, unused, multi, store, resetUsed } from './core.js';
import { words, groups, fanCats } from './content.js';

export const OWN = 'Eigene';
const KINDS = {
  words: ['Wörter für Imposter und Stirnraten', 'Unser Mathelehrer\nDer Urlaub in Kroatien'],
  bomb: ['Themen für die Bombe', 'Kneipen in unserer Stadt'],
  likely: ['Wer würde eher …', 'heute Abend auf dem Tisch tanzen'],
  never: ['Ich hab noch nie …', 'bei Tom auf dem Sofa geschlafen'],
};
export const own = kind => store.get('own.' + kind, []);

const catOptions = () => [...(own('words').length ? [OWN] : []), ...Object.keys(words)];
export const catPicker = (key, hint) => multi(key, 'Kategorien', hint, { ...(own('words').length ? { 'Eigene Wörter': [OWN] } : {}), ...groups });

// sel: gewählte Kategorien, leer = alle (easy: ohne Fanwissen). Eigene Wörter kommen bevorzugt dran, solange es neue gibt.
export function pickWord(sel, easy) {
  const all = catOptions(), cats = sel.filter(c => all.includes(c)), from = cats.length ? cats : easy ? all.filter(c => !fanCats.has(c)) : all;
  const list = c => c === OWN ? own('words') : words[c];
  const u = used('words'), fresh = from.filter(c => list(c).some(w => !u.has(w))), pool = fresh.length ? fresh : from;
  const cat = pool.includes(OWN) && Math.random() < .25 ? OWN : pick(pool);
  return { cat, word: draw('words', list(cat)) };
}
// Karte ziehen: etwa jede dritte ist eine eigene, solange neue da sind.
export function drawCard(kind, base) {
  const mine = unused(kind, own(kind));
  return draw(kind, mine.length && Math.random() < .35 ? mine : base);
}

export const ownLink = text => `<a class="ownlink" href="#eigene">${text}</a>`;

export default {
  start() {
    show(`${bar('Eigene Karten')}
    <p class="rules">Insider machen am meisten Spaß. Schreib pro Zeile einen Eintrag, er wird automatisch untergemischt und bleibt nur auf diesem Handy.</p>
    ${Object.entries(KINDS).map(([k, [label, ph]]) => `<label class="own"><span>${label}<b data-n="${k}"></b></span><textarea data-k="${k}" rows="4" placeholder="${esc(ph)}" autocomplete="off">${esc(own(k).join('\n'))}</textarea></label>`).join('')}
    <div><button class="btn alt reset">Alles neu mischen</button><p class="hint" role="status">Schon gespielte Wörter und Karten kommen erst wieder, wenn alle durch sind. Hiermit geht es von vorn los.</p></div>
    <div class="push"><button class="btn done">Fertig</button></div>`);
    const count = k => { const n = own(k).length; app.querySelector(`[data-n="${k}"]`).textContent = n ? ` (${n})` : ''; };
    app.querySelectorAll('textarea').forEach(t => {
      count(t.dataset.k);
      t.addEventListener('input', () => {
        const seen = new Set();
        store.set('own.' + t.dataset.k, t.value.split('\n').map(x => x.trim().slice(0, 90)).filter(x => x && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())).slice(0, 300));
        count(t.dataset.k);
      });
    });
    on('.reset', () => { resetUsed(); app.querySelector('[role=status]').textContent = 'Neu gemischt. Alles kann wieder drankommen.'; });
    on('.done', () => history.length > 1 ? history.back() : (location.hash = ''));
  },
};
