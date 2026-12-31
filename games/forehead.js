import { show, on, bar, hero, comic, esc, choice, chosen, bindMulti, chosenMulti, keepAwake, onLeave, sfx, buzz } from '../core.js';
import { catPicker, pickWord, ownLink } from '../own.js';

const theme = 'stirnraten', o = { theme };
let stop = () => {};

function setup() {
  stop();
  show(`${hero('stirnraten', 'Stirnraten')}
  <p class="rules">Halt das Handy quer an die Stirn, Bildschirm zu den anderen. Dein Team erklärt, du rätst. Dann kippst du das Handy:</p>
  <div class="flips"><figure class="down"><i>&#10003;</i><figcaption><b>Nach unten</b>Richtig</figcaption></figure><figure class="up"><i>&#10005;</i><figcaption><b>Nach oben</b>Falsch, nächstes Wort</figcaption></figure></div>
  ${choice('fh.how', 'So wird erklärt', [['talk', 'Mit Worten'], ['mime', 'Nur Pantomime']], 'talk')}
  ${choice('fh.time', 'Zeit', [['60', '60 Sek.'], ['90', '90 Sek.'], ['120', '2 Min.']], '60')}
  ${catPicker('fh.cats', 'Tippe eine Gruppe an und wähl aus. Ohne Auswahl kommt alles gemischt.')}
  ${ownLink('Eigene Wörter hinzufügen')}
  <div class="push"><button class="btn start">Los geht's</button></div>`, o);
  bindMulti();
  on('.start', async () => {
    const opt = { cats: chosenMulti('fh.cats'), how: chosen('fh.how'), time: +chosen('fh.time') };
    // iPhone verlangt eine Erlaubnis, und zwar direkt aus dem Antippen heraus.
    try { await window.DeviceOrientationEvent?.requestPermission?.(); } catch { /* dann eben per Knopf */ }
    if (location.hash === '#stirnraten') play(opt);
  });
}

function play(opt) {
  stop();
  const log = [];
  let state = 'wait', word, left = opt.time, armed = false, sensor = false, since = 0, iv, to, side = 90;

  show(`<div class="stage"><div class="time"></div><div class="word">Handy an die Stirn</div><p class="sub info">Nach unten kippen: richtig. Nach oben: falsch.</p>
  <div class="taps"><button class="n">&#9650; Falsch</button><button class="y">&#9660; Richtig</button></div></div>`, o);
  const stage = document.querySelector('.stage'), wd = stage.querySelector('.word'), time = stage.querySelector('.time'), info = stage.querySelector('.info'), taps = stage.querySelector('.taps');
  // Knöpfe gibt es nur ohne Bewegungssensor, etwa am PC.
  const showTaps = () => { taps.style.display = !sensor && state !== 'wait' && state !== 'count' ? '' : 'none'; };
  showTaps();
  const check = setTimeout(() => {
    if (sensor || state !== 'wait') return;
    info.textContent = isSecureContext ? 'Kein Bewegungssensor gefunden oder nicht erlaubt. Tippen zum Starten, dann Knöpfe oder Pfeiltasten.' : 'Kippen geht nur, wenn die App über https läuft. Tippen zum Starten.';
  }, 1500);

  const turn = () => {
    const portrait = innerHeight > innerWidth;
    stage.classList.toggle('turned', portrait);
    stage.style.setProperty('--rot', portrait ? side + 'deg' : '0deg');
    fit();
  };
  // So groß wie möglich, ohne Wörter zu trennen oder Uhr und Knöpfe zu verdecken.
  const fit = () => {
    let s = Math.min(Math.max(innerWidth, innerHeight) * .15, Math.min(innerWidth, innerHeight) * .27);
    do { wd.style.fontSize = s + 'px'; s *= .93; } while (s > 20 && (wd.offsetWidth > stage.clientWidth - 88 || wd.offsetHeight > stage.clientHeight - 150));
  };
  const put = t => { wd.textContent = t; fit(); };
  const next = () => { stage.classList.remove('yes', 'no'); info.textContent = ''; word = pickWord(opt.cats).word; put(word); state = 'play'; showTaps(); };

  function countdown() {
    if (state !== 'wait') return;
    state = 'count'; info.textContent = opt.how === 'mime' ? 'Nur Pantomime, keine Geräusche!' : '';
    let n = 3;
    const step = () => {
      if (n === 0) {
        time.textContent = left; armed = false; next();
        iv = setInterval(() => { left--; time.textContent = left; if (left <= 5 && left > 0) sfx.tick(left % 2); if (left <= 0) finish(); }, 1000);
        return;
      }
      sfx.tick(n % 2); put(String(n--)); to = setTimeout(step, 1000);
    };
    step();
  }
  function answer(ok) {
    if (state !== 'play') return;
    state = 'flash'; armed = false; log.push([word, ok]);
    ok ? sfx.good() : sfx.skip(); buzz(ok ? 80 : [40, 40, 40]);
    stage.classList.add(ok ? 'yes' : 'no'); put(ok ? 'Richtig!' : 'Falsch');
    // Das nächste Wort kommt erst, wenn das Handy wieder gerade an der Stirn ist.
    to = setTimeout(() => { if (!sensor || armed) next(); else { state = 'back'; info.textContent = 'Wieder gerade halten'; } }, 600);
  }
  function tilt(e) {
    if (e.beta == null) return;
    if (!sensor) { sensor = true; showTaps(); }
    const b = e.beta * Math.PI / 180, g = e.gamma * Math.PI / 180;
    const up = Math.cos(b) * Math.cos(g);      // 1 = Bildschirm zur Decke, -1 = zum Boden
    const right = -Math.cos(b) * Math.sin(g);  // >0 = rechte Handykante zeigt nach oben
    if (Math.abs(right) > .5) { const s = right > 0 ? 90 : -90; if (s !== side) { side = s; turn(); } }
    const upright = Math.abs(up) < .35;
    if (state === 'wait') { // kurz ruhig an der Stirn, dann geht es los
      if (!upright || Math.abs(right) < .7) since = 0;
      else if (!since) since = performance.now();
      else if (performance.now() - since > 600) countdown();
    } else if (upright) { armed = true; if (state === 'back') next(); }
    else if (armed && up < -.55) answer(true);
    else if (armed && up > .55) answer(false);
  }
  const key = e => { if (e.key === 'ArrowDown') answer(true); else if (e.key === 'ArrowUp') answer(false); else if (e.key === 'Enter' || e.key === ' ') countdown(); };
  function finish() { stop(); sfx.alarm(); buzz([200, 100, 200]); if (state === 'play') log.push([word, null]); result(opt, log); }

  stop = () => { clearInterval(iv); clearTimeout(to); clearTimeout(check); removeEventListener('keydown', key); removeEventListener('deviceorientation', tilt); removeEventListener('resize', turn); stop = () => {}; };
  addEventListener('deviceorientation', tilt); addEventListener('keydown', key); addEventListener('resize', turn);
  turn();
  stage.addEventListener('click', e => {
    if (e.target.closest('.y')) answer(true);
    else if (e.target.closest('.n')) answer(false);
    else countdown();
  });
}

function result(opt, log) {
  const n = log.filter(x => x[1]).length;
  show(`${bar('Zeit um')}
  <p class="name center">${comic(`${n} richtig`)}</p>
  <ul class="score">${log.map(([t, ok]) => `<li class="${ok ? 'ok' : ''}"><span>${esc(t)}</span><b>${ok ? 'Richtig' : ok === null ? 'Offen' : 'Falsch'}</b></li>`).join('')}</ul>
  <div class="push"><button class="btn again">Nächste Person</button><button class="btn alt set">Einstellungen</button></div>`, { theme, cls: 'full' });
  on('.again', () => play(opt)); on('.set', setup);
}

export default {
  title: 'Stirnraten', count: '2 bis 30', desc: 'Handy an die Stirn, die anderen erklären.',
  start() { keepAwake(); onLeave(() => stop()); setup(); },
};
