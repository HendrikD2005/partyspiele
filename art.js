// Karten, Schriftzüge und Figuren. Die 3D-Bilder in img/ entstehen mit Blender, siehe tools/render/.
const INK = '#1a1020';
const FACES = 24;
const grad = (id, stops, radial) => {
  const s = stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('');
  return radial ? `<radialGradient id="${id}" cx=".38" cy=".28" r=".85">${s}</radialGradient>` : `<linearGradient id="${id}" x2="0" y2="1">${s}</linearGradient>`;
};
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${grad('gy', ['#fff27a', '#ffc21f', '#ff8a00'])}${grad('gw', ['#ffffff', '#ffffff', '#d9e4ff'])}${grad('gr', ['#ff8a4a', '#ff3b1c', '#d3120f'])}
  ${grad('foot', ['rgba(0,0,0,0)', 'rgba(10,0,14,.62)'])}
</defs></svg>`);

const star = (n, R, r, fill, x = 0, y = 0, rot = 0) => {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r : R; p.push(`${(Math.cos(a) * q).toFixed(1)},${(Math.sin(a) * q).toFixed(1)}`); }
  return `<polygon points="${p.join(' ')}" fill="${fill}" transform="translate(${x} ${y}) rotate(${rot})"/>`;
};
const sparkle = (x, y, s) => star(4, s, s * .28, '#fff', x, y);
// ---------- Schriftzug ----------
// lines: [Text, Breite, Schriftgröße, 'y' | 'w' | 'r']; die feste Breite hält das Layout auch ohne Webfont stabil.
function letters(lines, cx, bottom) {
  let y = bottom, out = '';
  for (const [t, w, s, f = 'y'] of [...lines].reverse()) {
    const at = `x="0" y="0" font-size="${s}" textLength="${w}" lengthAdjust="spacingAndGlyphs" text-anchor="middle" font-family="Lilita One, Arial Black, sans-serif" stroke-linejoin="round"`;
    out = `<g transform="translate(${cx} ${y}) rotate(-3) skewX(-7)"><text ${at} transform="translate(0 ${s * .09})" fill="${INK}" stroke="${INK}" stroke-width="${s * .3}">${t}</text>
      <text ${at} fill="${INK}" stroke="${INK}" stroke-width="${s * .24}">${t}</text><text ${at} fill="url(#g${f})">${t}</text></g>` + out;
    y -= s * .92;
  }
  return out;
}

// ---------- Figuren ----------
// Stimmung: a = fröhlich, b = erschrocken, c = mit Maske
export const faceCount = FACES;
export function avatar(seed, mood = 'a') {
  let h = 7;
  for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const n = Number.isInteger(seed) ? seed % FACES : h % FACES;
  return `<img class="avatar" src="img/f${n}${mood}.webp" alt="" draggable="false">`;
}
const spark = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="spark">${star(9, 30, 14, '#ff6a1c')}${star(9, 20, 9, '#ffd83d', 0, 0, 15)}<circle r="7" fill="#fff"/></g></g>`;
export const bombSvg = () => `<svg class="bombsvg" viewBox="0 0 720 800" aria-hidden="true"><image href="img/bombe_solo.webp" width="720" height="800"/>${spark(612, 122, 2.9)}</svg>`;

// ---------- Spielkarten ----------
const pic = id => `<image href="img/${id}.webp" width="300" height="420"/>`;
const GAMES = {
  imposter: {
    count: '3–30', bg: ['#ff6a3d', '#f0202f', '#8f0730'],
    title: [['WER IST DER', 150, 28, 'w'], ['IMPOSTER', 262, 62]],
    art: () => pic('imposter'),
  },
  bombe: {
    count: '2–30', bg: ['#a33a14', '#38201f', '#0f0a10'],
    title: [['PASS THE', 140, 32, 'w'], ['BOMB', 206, 78, 'r']],
    art: () => star(14, 150, 98, '#ff5a1c', 150, 186) + star(14, 126, 86, '#ffc21f', 150, 186, 12) + pic('bombe') + spark(227, 63, .9),
  },
  stirnraten: {
    count: '2–30', bg: ['#ff8a5c', '#f7379a', '#5a1ac0'],
    title: [['STIRN', 176, 60, 'w'], ['RATEN', 216, 66]],
    art: () => pic('stirnraten') + '<text x="151" y="136" text-anchor="middle" font-family="Lilita One, Arial Black, sans-serif" font-size="29" textLength="96" lengthAdjust="spacingAndGlyphs" fill="#f7379a">Pinguin</text>',
  },
  karten: {
    count: '3–30', bg: ['#4df0d8', '#0fb8bd', '#04616f'],
    title: [['WER WÜRDE', 206, 42, 'w'], ['EHER?', 214, 74]],
    art: () => pic('karten'),
  },
  dart: {
    count: '1–8', bg: ['#62c4ff', '#1f78f2', '#0b2f9c'],
    title: [['LUFT', 142, 50, 'w'], ['DART', 206, 78]],
    art: () => pic('dart'),
  },
};

const rays = (x, y) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = a + Math.PI / 16; d += `M${x} ${y}L${(x + Math.cos(a) * 480).toFixed()} ${(y + Math.sin(a) * 480).toFixed()}L${(x + Math.cos(b) * 480).toFixed()} ${(y + Math.sin(b) * 480).toFixed()}Z`; } return `<path d="${d}" fill="#fff" opacity=".13"/>`; };

let uid = 0;
export function poster(id) {
  const g = GAMES[id], k = 'p' + uid++;
  return `<svg viewBox="0 0 300 420" aria-hidden="true"><defs><radialGradient id="${k}" cx=".5" cy=".42" r=".78">${g.bg.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join('')}</radialGradient></defs>
    <rect width="300" height="420" fill="url(#${k})"/>${rays(150, 180)}${g.art()}<rect y="230" width="300" height="190" fill="url(#foot)"/>
    ${sparkle(30, 58, 12)}${sparkle(268, 92, 9)}${sparkle(24, 300, 8)}
    ${letters(g.title, 150, 392)}
    <g transform="translate(224 14)"><rect width="62" height="27" rx="13.500" fill="#fff"/><circle cx="15" cy="10" r="4" fill="${INK}"/><path d="M7.500 21a7.500 7 0 0 1 15 0Z" fill="${INK}"/><text x="42" y="18.500" text-anchor="middle" font-size="14" font-weight="800" font-family="system-ui, sans-serif" fill="${INK}">${g.count}</text></g>
    <rect x="5" y="5" width="290" height="410" rx="21" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.500"/></svg>`;
}
export const banner = id => `<svg class="bannerart" viewBox="0 58 300 215" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${GAMES[id].art()}</svg>`;
export function logo(lines, label) {
  const w = Math.max(...lines.map(l => l[1])) + 46, h = lines.reduce((s, l) => s + l[2] * .92, 0) + 34;
  return `<svg class="logo" viewBox="${-w / 2} 0 ${w} ${h}" role="img" aria-label="${label}">${letters(lines, 0, h - 22)}</svg>`;
}
export const gameLogo = (id, label) => logo(GAMES[id].title, label);
export const boomSvg = () => `<svg class="boom" viewBox="-160 -150 320 300" role="img" aria-label="Bumm!">${star(16, 150, 100, '#d3120f')}${star(16, 124, 84, '#ff7a1c', 0, 0, 10)}${star(16, 98, 66, '#ffd83d')}${letters([['BUMM!', 232, 88, 'w']], 0, 32)}</svg>`;
