import { app, show, leave, store, onLeave } from './core.js';
import { poster, logo } from './art.js';
import imposter from './games/imposter.js';
import bomb from './games/bomb.js';
import forehead from './games/forehead.js';
import cards from './games/cards.js';
import dart from './games/dart.js';
import eigene from './own.js';

const games = { imposter, bombe: bomb, stirnraten: forehead, karten: cards, dart };
const ids = Object.keys(games);

function home() {
  show(`<header class="home"><h1>${logo([['PARTY', 150, 44, 'w'], ['SPIELE', 210, 58]], 'Partyspiele')}</h1><a class="back" href="#eigene" aria-label="Eigene Wörter und Karten"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg></a></header>
  <nav class="fan" aria-label="Spiele">${ids.map(id => `<a class="card" href="#${id}" aria-label="${games[id].title}, ${games[id].count} Leute">${poster(id)}</a>`).join('')}</nav>
  <div class="about"><p></p><a class="btn go">Spielen</a></div>
  <div class="minis" role="group" aria-label="Schnellauswahl">${ids.map((id, i) => `<button data-i="${i}" aria-label="${games[id].title} zeigen">${poster(id)}</button>`).join('')}</div>`, { theme: 'imposter', cls: 'is-home' });

  const fan = app.querySelector('.fan'), els = [...fan.children], minis = [...app.querySelectorAll('.minis button')];
  let cur = -1, raf;
  const center = i => els[i].offsetLeft + els[i].offsetWidth / 2 - fan.clientWidth / 2;
  const layout = () => {
    raf = 0;
    if (!fan.isConnected) return; // Spiel wurde inzwischen geöffnet
    let best = 0, min = 9;
    els.forEach((el, i) => {
      const d = (center(i) - fan.scrollLeft) / el.offsetWidth, a = Math.min(Math.abs(d), 1.5);
      if (Math.abs(d) < min) { min = Math.abs(d); best = i; }
      const s = Math.sign(d);
      el.style.transform = `translate(${-s * a * 13}%, ${a * a * 7}%) rotate(${s * a * 7}deg) scale(${1 - a * .13})`;
      el.style.zIndex = 10 - Math.round(a * 4);
    });
    if (best === cur) return;
    cur = best; store.set('last', cur);
    const g = games[ids[cur]];
    document.body.dataset.theme = ids[cur];
    app.querySelector('.about p').textContent = g.desc;
    app.querySelector('.go').href = '#' + ids[cur];
    minis.forEach((m, i) => m.setAttribute('aria-pressed', i === cur));
  };
  const go = (i, behavior = 'smooth') => fan.scrollTo({ left: center(i), behavior });
  const queue = () => { raf ||= requestAnimationFrame(layout); };
  fan.addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue); onLeave(() => { removeEventListener('resize', queue); cancelAnimationFrame(raf); });
  // Eine Karte am Rand holt man erst nach vorn, die vordere startet das Spiel.
  els.forEach((el, i) => el.addEventListener('click', e => { if (i !== cur) { e.preventDefault(); go(i); } }));
  minis.forEach((m, i) => m.addEventListener('click', () => go(i)));
  go(Math.min(store.get('last', 0), ids.length - 1), 'instant');
  layout();
}
function route() {
  leave();
  const id = location.hash.slice(1), g = id === 'eigene' ? eigene : games[id];
  g ? g.start() : home();
}
addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('Offline-Modus nicht verfügbar', e));
  navigator.serviceWorker.ready.then(r => r.active.postMessage('bilder'));
  navigator.serviceWorker.addEventListener('controllerchange', () => navigator.serviceWorker.controller?.postMessage('bilder')); // nach einem Update
}
