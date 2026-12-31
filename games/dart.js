import { show, on, hero, closeBtn, face, comic, esc, choice, chosen, players, playersEditor, bindPlayers, keepAwake, onLeave, sfx, buzz } from '../core.js';
import { ThrowTracker, TUNE, scoreAt, land, newMatch, applyDart, advance } from './dart-logic.js';

const theme = 'dart';
const LIB = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const DEBUG = new URLSearchParams(location.search).has('debug');
let stop = () => {}, detector;

async function loadDetector() {
  if (detector) return detector;
  const { FilesetResolver, HandLandmarker } = await import(`${LIB}/vision_bundle.mjs`);
  const files = await FilesetResolver.forVisionTasks(`${LIB}/wasm`);
  const make = delegate => HandLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: 'VIDEO', numHands: 1,
    minHandDetectionConfidence: .5, minHandPresenceConfidence: .4, minTrackingConfidence: .4,
  });
  try { detector = await make('GPU'); } catch (e) { console.warn('Ohne Grafikbeschleunigung', e); detector = await make('CPU'); }
  return detector;
}

function setup(note = '') {
  stop();
  show(`${hero('dart', 'Luft-Dart')}
  ${note ? `<p><strong>${esc(note)}</strong></p>` : ''}
  <p class="rules">Handy hochkant aufstellen, etwa auf Brusthöhe, und 1 bis 1,5 Meter Abstand halten. Daumen und Zeigefinger zusammen: Du hältst den Pfeil und zielst. Nach vorn schnellen und Finger öffnen: Wurf.</p>
  ${playersEditor(1)}
  ${choice('dart.mode', 'Spiel', [['high', 'Punktejagd, 3 Runden'], ['301', '301 runter auf 0']], 'high')}
  ${choice('dart.real', 'Wurf', [['easy', 'Leicht: Finger öffnen reicht'], ['real', 'Echt: Tempo zählt']], 'easy')}
  ${choice('dart.in', 'Steuerung', [['cam', 'Kamera'], ['touch', 'Bildschirm']], 'cam')}
  <p class="hint">Das Kamerabild bleibt auf dem Handy. Helles Licht und ein ruhiger Hintergrund helfen sehr.</p>
  <div class="push"><button class="btn start">Spielen</button></div>`, { theme });
  bindPlayers();
  on('.start', () => play({ mode: chosen('dart.mode'), real: chosen('dart.real') === 'real', cam: chosen('dart.in') === 'cam' }));
}

// Gerenderte Scheibe und Pfeil; Radien stimmen mit R in dart-logic.js überein.
const load = src => { const i = new Image(); i.src = src; return i; };
let boardPic, dartPic;
const BOARD = 1.22;           // halbe Bildbreite in Scheibenradien
const TIP = .19;              // Pfeilspitze im Bild, von links und oben

function play(opt) {
  stop();
  boardPic ??= load('img/scheibe.webp'); dartPic ??= load('img/pfeil.webp');
  const match = newMatch(players.list, opt.mode), tracker = new ThrowTracker(opt.real);
  let phase = 'load', alive = true, raf, to, stream, darts = [], aim = null, holding = false, status = '', flashUntil = 0, W, H, cx, cy, rad, dpr;

  show(`<canvas class="board"></canvas><video playsinline muted></video>
  <div class="top"><div class="who"></div><div class="pts"></div>${closeBtn}</div>
  <div class="msg"><p role="status"></p><canvas class="cam" ${opt.cam ? '' : 'hidden'}></canvas></div>
  <div class="over"></div>${DEBUG ? '<div class="dbg"></div>' : ''}`, { theme, cls: 'dart' });
  const $ = s => document.querySelector(s);
  const cv = $('canvas.board'), g = cv.getContext('2d'), video = $('video'), cam = $('.cam'), cg = cam.getContext('2d'), over = $('.over'), msg = $('.msg p');

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    const full = Math.min(W * .96, (H - 230) * .98, 760); // Platz für Kopf- und Statuszeile
    rad = Math.max(full, 180) / 2 / BOARD; cx = W / 2; cy = 74 + (H - 230) / 2 + 8;
  };
  const say = (t, ms = 0) => { status = t; msg.textContent = t; flashUntil = ms ? performance.now() + ms : 0; };
  const hint = t => { if (performance.now() > flashUntil && t !== status) say(t); };
  const head = () => { $('.who').innerHTML = `${face(match.names[match.p])}<span>${esc(match.names[match.p])}</span>`; $('.pts').innerHTML = comic(match.scores[match.p]); };
  const overlay = html => { over.innerHTML = html; over.hidden = !html; };

  function intro() {
    phase = 'intro'; darts = []; tracker.reset(); aim = null; holding = false; head(); say('');
    let n = match.names.length > 1 ? 4 : 2;
    const step = () => {
      if (!n) { overlay(''); phase = 'aim'; return; }
      overlay(`<p class="sub">${match.mode === '301' ? `Noch ${match.scores[match.p]} Punkte` : `Runde ${match.round} von ${match.rounds}`}</p><div class="starter">${face(match.names[match.p])}</div><p class="name">${comic(match.names[match.p])}</p><p class="sub"><strong>Los in ${n}</strong></p>`);
      n--; to = setTimeout(step, 1000);
    };
    step();
  }

  function throwDart(th) {
    if (phase !== 'aim') return;
    phase = 'fly'; holding = false;
    const p = land(th, opt.real);
    darts.push({ ...p, t0: performance.now() });
    sfx.throw();
    to = setTimeout(() => {
      const s = scoreAt(p.x, p.y), res = applyDart(match, s.pts);
      s.pts ? sfx.thunk() : sfx.skip(); buzz(60);
      if (s.pts >= 40) sfx.good();
      head();
      say(res === 'bust' ? `${s.label}. Überworfen!` : s.label, 1300);
      if (res === 'next') { tracker.held = 0; to = setTimeout(() => { phase = 'aim'; }, 500); }
      else if (res === 'win') to = setTimeout(finish, 1500);
      else to = setTimeout(() => { const sum = match.darts.reduce((a, b) => a + b, 0); say(res === 'bust' ? 'Zählt nicht' : `${sum} Punkte`, 1500); to = setTimeout(() => { advance(match); intro(); }, 1500); }, 1300);
    }, 280);
  }

  function finish() {
    phase = 'over'; sfx.win(); buzz([200, 100, 200]);
    const order = match.names.map((n, i) => [n, match.scores[i], i]).sort((a, b) => match.mode === '301' ? a[1] - b[1] : b[1] - a[1]);
    overlay(`<p class="sub">${match.done.length > 1 ? 'Unentschieden' : 'Gewonnen'}</p><div class="caught">${match.done.map(i => `<figure>${face(match.names[i])}<figcaption>${comic(match.names[i])}</figcaption></figure>`).join('')}</div>
      <ul class="score" style="max-width:420px">${order.map(([n, s, i]) => `<li class="${match.done.includes(i) ? 'ok' : ''}">${face(n)}<span>${esc(n)}</span><b>${s}</b></li>`).join('')}</ul>
      <button class="btn again">Nochmal</button><button class="btn alt set">Einstellungen</button>`);
    on('.again', () => play(opt)); on('.set', () => setup());
  }

  function handle(lm, world, aspect, t) {
    const r = tracker.update(lm, world, aspect, t);
    aim = r.aim; holding = r.state === 'hold';
    if (DEBUG) $('.dbg').textContent = `Finger ${tracker.ratio.toFixed(2)} (zu<${TUNE.closed} auf>${TUNE.open})\nTempo ${tracker.power.toFixed(1)} max ${tracker.peak.toFixed(1)}\n${r.state} ${phase}`;
    if (phase !== 'aim') return;
    if (r.thrown) return throwDart(r.thrown);
    if (r.state === 'weak') say('Zu sanft! Schneller werfen.', 1200);
    else hint(r.state === 'none' ? 'Zeig deine Hand' : r.state === 'hold' ? 'Zielen und werfen' : 'Finger zusammen: Pfeil greifen');
  }

  function preview(lm) {
    const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return;
    const w = 208, h = Math.round(w * vh / vw);
    if (cam.width !== w || cam.height !== h) { cam.width = w; cam.height = h; }
    cg.save(); cg.translate(w, 0); cg.scale(-1, 1); cg.drawImage(video, 0, 0, w, h);
    if (lm) { cg.fillStyle = holding ? '#37d67a' : '#ffc935'; for (const p of lm) { cg.beginPath(); cg.arc(p.x * w, p.y * h, 4, 0, 7); cg.fill(); } }
    cg.restore();
  }

  function render(t) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    g.shadowColor = 'rgba(0,10,50,.45)'; g.shadowBlur = rad * .16 * dpr; g.shadowOffsetY = rad * .07 * dpr;
    if (boardPic.naturalWidth) g.drawImage(boardPic, cx - rad * BOARD, cy - rad * BOARD, rad * BOARD * 2, rad * BOARD * 2);
    g.shadowColor = 'transparent';
    for (const d of darts) {
      const k = Math.min(1, (t - d.t0) / 280), e = 1 - k, w = rad * .62 * (1 + e * 3.2);
      const x = cx + d.x * rad + e * rad * .5, y = cy + d.y * rad + e * rad * .9;
      if (k === 1) { g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x + w * .10, y + w * .17, w * .16, w * .035, .9, 0, 7); g.fill(); }
      if (dartPic.naturalWidth) g.drawImage(dartPic, x - w * TIP, y - w * TIP, w, w);
    }
    if (aim && phase === 'aim') {
      const x = cx + aim.x * rad, y = cy + aim.y * rad, q = rad * (holding ? .09 : .14);
      for (const [c, lw] of [['#1b1026', 9], [holding ? '#37d67a' : '#ffc935', 5]]) {
        g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.arc(x, y, q, 0, 7);
        if (holding) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(x + a * q, y + b * q); g.lineTo(x + a * q * 1.7, y + b * q * 1.7); }
        g.stroke();
      }
    }
  }

  let lastV = -1, lastT = 0;
  function loop() {
    if (!alive) return;
    const t = performance.now();
    if (detector && opt.cam && video.readyState >= 2 && video.currentTime !== lastV) {
      lastV = video.currentTime; lastT = Math.max(lastT + 1, t);
      const r = detector.detectForVideo(video, lastT), lm = r.landmarks[0];
      handle(lm, r.worldLandmarks[0], video.videoWidth / video.videoHeight, t); preview(lm);
    }
    if (!opt.cam && phase === 'aim') hint(holding ? 'Loslassen wirft' : 'Finger auflegen und zielen');
    render(t); raf = requestAnimationFrame(loop);
  }

  function touchControls() {
    // Ersatz ohne Kamera: Finger ziehen = zielen (mit Zittern), loslassen = werfen.
    let base, tm;
    const pos = e => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left - cx) / rad, y: (e.clientY - b.top - cy) / rad - .35 }; };
    const sway = () => { if (!base) return; const t = performance.now() / 1000; aim = { x: base.x + .13 * Math.sin(t * 2.7) + .05 * Math.sin(t * 6.1), y: base.y + .13 * Math.cos(t * 2.1) + .05 * Math.sin(t * 5.3) }; tm = requestAnimationFrame(sway); };
    cv.addEventListener('pointerdown', e => { if (phase !== 'aim') return; cancelAnimationFrame(tm); try { cv.setPointerCapture(e.pointerId); } catch { /* egal */ } base = pos(e); holding = true; sway(); });
    cv.addEventListener('pointermove', e => { if (base) base = pos(e); });
    cv.addEventListener('pointerup', () => { if (!base) return; cancelAnimationFrame(tm); base = null; const a = aim; aim = null; holding = false; throwDart({ ...a, power: TUNE.ideal }); });
    cv.addEventListener('pointercancel', () => { cancelAnimationFrame(tm); base = aim = null; holding = false; });
  }

  stop = () => {
    alive = false; clearTimeout(to); cancelAnimationFrame(raf); removeEventListener('resize', resize);
    stream?.getTracks().forEach(x => x.stop()); stop = () => {};
  };
  addEventListener('resize', resize); resize(); head(); loop();
  if (DEBUG) window.__dart = { handle, match, get phase() { return phase; } };

  if (!opt.cam) { touchControls(); intro(); return; }
  (async () => {
    try {
      overlay('<p class="big">Kamera startet</p><p class="sub">Bitte den Zugriff erlauben.</p>');
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('https'), { name: 'NoCam' });
      const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 60, min: 15 } } });
      if (!alive) return s.getTracks().forEach(x => x.stop());
      stream = s; video.srcObject = s; await video.play();
      overlay('<p class="big">Handerkennung lädt</p><p class="sub">Beim ersten Mal rund 20 MB, danach geht es schneller.</p>');
      await loadDetector();
      if (alive) intro();
    } catch (e) {
      console.error(e);
      if (!alive) return;
      setup({ NotAllowedError: 'Kein Kamerazugriff. Erlaube die Kamera im Browser oder spiel über den Bildschirm.', NotFoundError: 'Keine Kamera gefunden. Du kannst über den Bildschirm spielen.', NoCam: 'Die Kamera geht nur über eine https-Adresse. Du kannst über den Bildschirm spielen.' }[e.name]
        || 'Die Handerkennung konnte nicht laden. Prüfe die Internetverbindung oder spiel über den Bildschirm.');
    }
  })();
}

export default {
  title: 'Luft-Dart', count: '1 bis 8', desc: 'Pfeile werfen ohne Pfeile. Die Kamera erkennt deine Hand.',
  start() { keepAwake(); onLeave(() => stop()); setup(); },
};
