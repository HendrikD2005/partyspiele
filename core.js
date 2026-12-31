// Gemeinsame Helfer: Anzeige, Speicher, Ton, Spielerliste.
import { avatar, faceCount, banner, gameLogo } from './art.js';

export const app = document.getElementById('app');

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('pg.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('pg.' + k, JSON.stringify(v)); } catch { /* privater Modus */ } },
};
export { store };

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const rnd = n => Math.floor(Math.random() * n);
export const pick = a => a[rnd(a.length)];
export function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Zieht ohne Wiederholung, auch über Neustarts hinweg. Ist ein Stapel durch, wird nur er neu gemischt.
export const used = key => new Set(store.get('used.' + key, []));
export const unused = (key, pool) => { const u = used(key); return pool.filter(x => !u.has(x)); };
export function draw(key, pool) {
  const u = used(key);
  let left = pool.filter(x => !u.has(x));
  if (!left.length) { pool.forEach(x => u.delete(x)); left = pool; }
  const x = pick(left);
  u.add(x);
  store.set('used.' + key, [...u]);
  return x;
}
export const resetUsed = () => Object.keys(localStorage).filter(k => k.startsWith('pg.used.')).forEach(k => localStorage.removeItem(k));

let cleanups = [];
export const onLeave = fn => cleanups.push(fn);
export function leave() { const c = cleanups; cleanups = []; c.forEach(f => { try { f(); } catch (e) { console.error(e); } }); }

// theme färbt alles ein (siehe style.css), cls 'full' = ganzer Bildschirm im Kartenlook
export function show(html, { theme = '', cls = '' } = {}) {
  app.className = cls;
  document.body.dataset.theme = theme;
  document.body.classList.toggle('full', cls.split(' ').includes('full'));
  app.innerHTML = html;
  window.scrollTo(0, 0);
  return app;
}
export const on = (sel, fn, ev = 'click') => app.querySelectorAll(sel).forEach(e => e.addEventListener(ev, fn));
const X = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>';
export const closeBtn = `<a href="#" class="back" aria-label="Zurück zur Übersicht">${X}</a>`;
export const bar = title => `<header class="bar"><h1>${esc(title)}</h1>${closeBtn}</header>`;
export const hero = (id, title) => `<header class="hero">${closeBtn}${banner(id)}<h1>${gameLogo(id, title)}</h1></header>`;

// Auswahlgruppe, merkt sich die letzte Wahl. options: [[wert, beschriftung], ...]
export function choice(key, label, options, def) {
  let v = store.get('opt.' + key, def);
  if (!options.some(o => o[0] === v)) v = def;
  return `<fieldset class="choice"><legend>${label}</legend><div>${options.map(([o, t]) =>
    `<label><input type="radio" name="${key}" value="${esc(o)}" ${o === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`;
}
export function chosen(key) {
  const v = app.querySelector(`input[name="${key}"]:checked`)?.value;
  store.set('opt.' + key, v);
  return v;
}

// Mehrfachauswahl in aufklappbaren Gruppen: { Gruppe: [Optionen] }
export function multi(key, label, hint, groups) {
  const v = store.get('opt.' + key, []);
  const chip = (o, attr, text = o) => `<label><input type="checkbox" ${attr}><span>${esc(text)}</span></label>`;
  return `<fieldset class="choice multi" data-key="${key}"><legend>${label}</legend><p class="hint">${hint}</p>${Object.entries(groups).map(([g, opts]) =>
    `<details><summary>${esc(g)}<b></b></summary><div>${opts.length > 1 ? chip(g, 'class="all"', 'Alle') : ''}${opts.map(o =>
      chip(o, `name="${key}" value="${esc(o)}" ${v.includes(o) ? 'checked' : ''}`)).join('')}</div></details>`).join('')}<button type="button" class="link clear">Auswahl löschen</button></fieldset>`;
}
export function bindMulti() {
  app.querySelectorAll('.multi').forEach(f => {
    const boxes = d => [...d.querySelectorAll('input[name]')];
    const sync = () => {
      f.querySelectorAll('details').forEach(d => {
        const b = boxes(d), n = b.filter(i => i.checked).length, all = d.querySelector('.all');
        d.querySelector('b').textContent = n ? `${n} gewählt` : '';
        if (all) all.checked = n === b.length;
      });
      f.querySelector('.clear').hidden = !boxes(f).some(i => i.checked);
      chosenMulti(f.dataset.key);
    };
    f.addEventListener('change', e => {
      if (e.target.classList.contains('all')) boxes(e.target.closest('details')).forEach(i => { i.checked = e.target.checked; });
      sync();
    });
    f.querySelector('.clear').addEventListener('click', () => { boxes(f).forEach(i => { i.checked = false; }); sync(); });
    sync();
  });
}
export function chosenMulti(key) {
  const v = [...app.querySelectorAll(`input[name="${key}"]:checked`)].map(i => i.value);
  store.set('opt.' + key, v);
  return v;
}

export const players = {
  get list() { return store.get('players', []); },
  set list(v) { store.set('players', v); },
};
// Figur pro Name; Antippen in der Liste würfelt eine neue.
const looks = () => store.get('looks', {});
export const face = (name, mood) => avatar(looks()[name] ?? name, mood);
// Solange es genug Figuren gibt, hat jeder eine eigene.
function freeLook(not) {
  const l = looks(), used = new Set(players.list.map(n => l[n]).concat(not)), all = [...Array(faceCount).keys()], free = all.filter(i => !used.has(i));
  return pick(free.length ? free : all);
}
function assignLooks() {
  for (const n of players.list) if (!Number.isInteger(looks()[n])) store.set('looks', { ...looks(), [n]: freeLook() });
}
export const comic = t => `<span class="comic">${esc(t)}</span>`;
export function playersEditor(min) {
  return `<section class="players" data-min="${min}"><h2>Wer spielt mit?</h2><ul class="chips"></ul>
  <form class="add"><input maxlength="16" placeholder="Name" aria-label="Name" autocomplete="off" enterkeyhint="done"><button>Dazu</button></form>
  <p class="hint need"></p></section>`;
}
export function bindPlayers(startSel = '.start') {
  const box = app.querySelector('.players'), min = +box.dataset.min, input = box.querySelector('input');
  const paint = () => {
    assignLooks();
    const l = players.list;
    box.querySelector('.chips').innerHTML = l.map((n, i) => `<li><button type="button" class="look" data-i="${i}" aria-label="Neue Figur für ${esc(n)}">${face(n)}</button><span>${esc(n)}</span><button type="button" class="del" data-i="${i}" aria-label="${esc(n)} entfernen">&times;</button></li>`).join('');
    const miss = min - l.length;
    box.querySelector('.need').textContent = miss > 0 ? `Es ${miss === 1 ? 'fehlt noch 1 Person' : `fehlen noch ${miss} Personen`}.` : `${l.length} dabei. Figur antippen für eine neue.`;
    app.querySelector(startSel).disabled = miss > 0;
  };
  box.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    const l = players.list, n = input.value.trim();
    if (!n) return;
    if (l.some(x => x.toLowerCase() === n.toLowerCase())) { input.select(); box.querySelector('.need').textContent = `${n} ist schon dabei.`; return; }
    if (l.length >= 30) { box.querySelector('.need').textContent = 'Mehr als 30 gehen nicht.'; return; }
    players.list = [...l, n];
    input.value = ''; input.focus(); paint();
  });
  box.querySelector('.chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('look')) store.set('looks', { ...looks(), [players.list[+b.dataset.i]]: freeLook() });
    else players.list = players.list.filter((_, i) => i !== +b.dataset.i);
    paint();
  });
  paint();
}

// Ton: fertige Geräusche aus snd/, gebaut mit tools/sound/make.py
const SOUNDS = ['tick', 'tock', 'fuse', 'boom', 'ding', 'nope', 'throw', 'card', 'thunk', 'alarm', 'reveal', 'applaus'];
const files = Object.fromEntries(SOUNDS.map(n => [n, fetch(`snd/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null)]));
const clips = {};
let ctx, master;
// Browser geben Ton erst nach dem ersten Antippen frei.
function unlockAudio() {
  try {
    if (!ctx) {
      // iPhone: auch bei stumm geschaltetem Klingelton spielen.
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      // Nur Spitzen abfangen. Die Standardwerte würden leise Töne anheben.
      master = new DynamicsCompressorNode(ctx, { threshold: -4, knee: 0, ratio: 20, attack: .002, release: .15 }); master.connect(ctx.destination);
      for (const n of SOUNDS) files[n].then(d => d && ctx.decodeAudioData(d)).then(c => { clips[n] = c; }).catch(() => {});
    }
    if (ctx.state !== 'running') ctx.resume();
  } catch { /* kein Ton */ }
}
document.addEventListener('pointerup', unlockAudio);
document.addEventListener('keyup', unlockAudio);
function sound(name, vol = 1, loop = false) {
  const c = clips[name];
  if (!ctx || !c) return null;
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = c; g.gain.value = vol; s.connect(g).connect(master);
  if (loop) { s.loop = true; s.loopStart = .08; s.loopEnd = c.duration - .08; } // MP3 hat Stille am Rand
  s.start();
  return { s, g };
}
export const sfx = {
  tick: (hi, vol = .3) => sound(hi ? 'tick' : 'tock', vol),
  boom: () => sound('boom', 1.2),
  good: () => sound('ding', .8),
  skip: () => sound('nope', .9),
  throw: () => sound('throw', .8),
  thunk: () => sound('thunk'),
  card: () => sound('card', .7),
  alarm: () => sound('alarm', .8),
  reveal: () => sound('reveal'),
  win: () => sound('applaus'),
  // Zischende Zündschnur; heat 0 bis 1 macht sie lauter und schneller.
  fuse() {
    let f, off = false, heat = 0;
    const set = h => {
      heat = h; if (off) return;
      f ??= sound('fuse', 0, true); if (!f) return;
      f.g.gain.setTargetAtTime(.1 + .16 * heat, ctx.currentTime, .15); f.s.playbackRate.setTargetAtTime(1 + .3 * heat, ctx.currentTime, .15);
    };
    set(0);
    return { set, stop() { off = true; try { f?.s.stop(); } catch { /* schon aus */ } } };
  },
};
export const buzz = p => navigator.vibrate?.(p);

// Bildschirm anlassen, solange ein Spiel läuft.
export function keepAwake() {
  let lock, active = true;
  const get = async () => {
    try { const l = await navigator.wakeLock?.request('screen'); if (active) lock = l; else l?.release(); } catch { /* nicht unterstützt */ }
  };
  const vis = () => { if (document.visibilityState === 'visible') get(); };
  get(); document.addEventListener('visibilitychange', vis);
  onLeave(() => { active = false; lock?.release(); document.removeEventListener('visibilitychange', vis); });
}
