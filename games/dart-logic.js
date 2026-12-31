// Reine Logik ohne Browser: Punkte und Wurferkennung. Hier wird feinjustiert.
export const TUNE = {
  closed: .42,     // Daumen-Zeigefinger-Abstand / Handfläche: darunter = Pfeil gehalten
  open: .7,        // darüber = losgelassen
  openMs: 60,      // so lange müssen die Finger durchgehend offen sein (Wackler der Erkennung zählen nicht)
  holdMs: 300,     // so lange muss der Pfeil gehalten sein, bevor ein Wurf zählt
  smooth: .35,     // 0..1, höher = Zielkreuz reagiert schneller, zittert mehr
  gain: 2.6,       // Handweg im Kamerabild -> Weg auf der Scheibe
  calm: .9,        // unter diesem Tempo gilt die Hand als ruhig, Ziel wird gemerkt
  minThrow: 1.3,   // Mindesttempo für "Echt werfen"
  ideal: 3.5,      // Tempo ohne Höhenfehler
  lostMs: 500,     // so lange darf die Hand kurz verschwinden (Bewegungsunschärfe)
};

export const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
// Radien relativ zum Rand; Ringe sind etwas breiter als echt, das macht mehr Spaß.
export const R = { bull: .06, ring: .13, t0: .54, t1: .64, d0: .9, d1: 1 };

export function scoreAt(x, y) { // Mitte = 0,0, Rand = 1, y nach unten
  const r = Math.hypot(x, y);
  if (r > R.d1) return { pts: 0, label: 'Daneben' };
  if (r <= R.bull) return { pts: 50, label: 'Bullseye!' };
  if (r <= R.ring) return { pts: 25, label: '25' };
  const a = (Math.atan2(x, -y) * 180 / Math.PI + 369) % 360;
  const n = ORDER[Math.floor(a / 18)];
  if (r >= R.d0) return { pts: 2 * n, label: `Doppel ${n}` };
  if (r >= R.t0 && r <= R.t1) return { pts: 3 * n, label: `Triple ${n}!` };
  return { pts: n, label: String(n) };
}

const d3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

export class ThrowTracker {
  constructor(real) { this.real = real; this.reset(); }
  reset() { this.hist = []; this.rs = []; this.aim = null; this.anchor = null; this.held = 0; this.openN = 0; this.openT = 0; this.closedN = 0; this.peak = 0; this.peakT = 0; this.power = 0; this.ratio = 1; this.seen = 0; }

  // lm: Bildkoordinaten 0..1, world: Meter, aspect: Breite/Höhe. Liefert { state, aim, thrown? }
  update(lm, world, aspect, t) {
    if (!lm) {
      if (t - this.seen > TUNE.lostMs) this.reset();
      return { state: this.held ? 'hold' : 'none', aim: this.anchor || this.aim };
    }
    this.seen = t;
    const d2 = (a, b) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);
    const size = Math.max(d2(lm[0], lm[9]), d2(lm[5], lm[17]) * 1.3, .01);
    const px = 1 - (lm[4].x + lm[8].x) / 2, py = (lm[4].y + lm[8].y) / 2; // gespiegelt
    // Median der letzten drei Messungen: ein einzelner Ausreißer zählt nicht
    this.rs.push(d3(world[4], world[8]) / Math.max(d3(world[0], world[9]), .01));
    if (this.rs.length > 3) this.rs.shift();
    this.ratio = [...this.rs].sort((a, b) => a - b)[this.rs.length >> 1];
    const open = this.ratio > TUNE.open;

    const raw = { x: (px - .5) * TUNE.gain * Math.max(aspect, .75), y: (py - .5) * TUNE.gain };
    const cl = v => Math.max(-1.25, Math.min(1.25, v));
    const a = this.aim, k = TUNE.smooth;
    this.aim = a ? { x: a.x + (cl(raw.x) - a.x) * k, y: a.y + (cl(raw.y) - a.y) * k } : { x: cl(raw.x), y: cl(raw.y) };

    // Tempo: Hand wird größer (kommt näher) plus Bewegung im Bild, in Handlängen pro Sekunde
    this.hist.push({ t, x: px * aspect, y: py, size });
    while (this.hist.length > 2 && t - this.hist[0].t > 160) this.hist.shift();
    const h = this.hist[0], dt = (t - h.t) / 1000;
    this.power = dt > .03 ? Math.max(0, Math.log(size / h.size) / dt) + .3 * Math.hypot(px * aspect - h.x, py - h.y) / size / dt : 0;
    if (this.power > this.peak || t - this.peakT > 450) { this.peak = this.power; this.peakT = t; }
    // Während die Finger aufgehen, bleibt das gemerkte Ziel stehen (die Hand schwingt nach)
    if (!this.anchor || (this.power < TUNE.calm && !(this.held && open))) this.anchor = { ...this.aim };

    if (!open) this.openN = 0;
    if (this.ratio < TUNE.closed) {
      this.closedN++;
      if (!this.held && this.closedN >= 2) { this.held = t; this.peak = 0; this.peakT = t; }
    } else if (open) {
      this.closedN = 0;
      if (!this.openN++) this.openT = t;
      if (this.held && this.openN >= 2 && t - this.openT >= TUNE.openMs) {
        const long = this.openT - this.held >= TUNE.holdMs, peak = this.peak;
        this.held = 0;
        if (long && (!this.real || peak >= TUNE.minThrow)) return { state: 'open', aim: this.anchor, thrown: { ...this.anchor, power: peak } };
        if (long) return { state: 'weak', aim: this.aim };
      }
    }
    return { state: this.held ? 'hold' : 'open', aim: this.power < TUNE.calm ? this.aim : this.anchor };
  }
}

// Wo der Pfeil landet: Ziel + kleine Streuung, im echten Modus zusätzlich Höhenfehler durch das Tempo.
export function land(th, real, rand = Math.random) {
  const s = real ? .05 : .03, g = () => (rand() + rand() - 1) * s;
  const drop = real ? Math.max(-.25, Math.min(.35, (TUNE.ideal - th.power) / TUNE.ideal * .35)) : 0;
  return { x: th.x + g(), y: th.y + g() + drop };
}

export function newMatch(names, mode) {
  return { names, mode, scores: names.map(() => mode === '301' ? 301 : 0), p: 0, round: 1, rounds: 3, darts: [], start: mode === '301' ? 301 : 0, done: null };
}
// Verbucht einen Wurf. Liefert 'next' (gleiche Person), 'turn' (Aufnahme vorbei), 'bust' oder 'win'.
export function applyDart(m, pts) {
  if (!m.darts.length) m.start = m.scores[m.p];
  m.darts.push(pts);
  if (m.mode === '301') {
    const left = m.scores[m.p] - pts;
    if (left < 0) { m.scores[m.p] = m.start; return 'bust'; }
    m.scores[m.p] = left;
    if (left === 0) { m.done = [m.p]; return 'win'; }
  } else m.scores[m.p] += pts;
  if (m.darts.length < 3) return 'next';
  if (m.mode !== '301' && m.p === m.names.length - 1 && m.round === m.rounds) {
    const best = Math.max(...m.scores);
    m.done = m.scores.flatMap((s, i) => s === best ? [i] : []);
    return 'win';
  }
  return 'turn';
}
export function advance(m) {
  m.darts = []; m.p++;
  if (m.p >= m.names.length) { m.p = 0; m.round++; }
}
