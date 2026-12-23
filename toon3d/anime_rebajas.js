// Corte a estilo anime del vídeo de rebajas: la tienda le infla el precio (la barriga) a Alex en su barco. Personaje, barco, bandera y gag propios.
// Uso: animeRebajas(t) dentro de overlay; t = segundos desde el inicio del corte. Dura ANIME.fin.
const W = 1080, H = 1920, INK = '#24121f', TAU = Math.PI * 2;
const SK = '#ffd2ab', SKs = '#e59a78', SKd = '#c9745c', HR = '#74432f', HRl = '#b87248', HRd = '#3d211c', TP = '#ff6f6b', TPs = '#cf3f55', TPd = '#992a49', TPl = '#ffa89a';
const T1 = .6, TPIN = 2.0, TPOP = 2.6, TFLY = 2.85, TEND = 3.6;
export const ANIME = { T1, TPIN, TPOP, TFLY, TEND, golpes: [.65, 1.0, 1.35, 1.7] };
const layer = document.createElement('canvas'); layer.width = W; layer.height = H; const L = layer.getContext('2d');
const sil = document.createElement('canvas'); sil.width = W; sil.height = H; const S2 = sil.getContext('2d');
let c = ctx;
const rnd = i => { const v = Math.sin(i * 91.7 + 3.1) * 4373.3; return v - Math.floor(v); };
const path = f => { c.beginPath(); f(); };
const fill = (f, col) => { path(f); c.fillStyle = col; c.fill(); };
const ink = (f, w = 8, col = INK) => { path(f); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
const clip = (f, inside) => { c.save(); path(f); c.clip(); inside(); c.restore(); };
const el = (x, y, rx, ry, col, r = 0) => fill(() => c.ellipse(x, y, rx, ry, r, 0, TAU), col);
const lin = (x0, y0, x1, y1, ...st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, v]) => g.addColorStop(k, v)); return g; };
const rad = (x, y, r0, r1, ...st) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([k, v]) => g.addColorStop(k, v)); return g; };
// trazo que se afina en las puntas, como una plumilla
function pen(p0, p1, p2, w, col = INK) { const A = [], B = []; for (let i = 0; i <= 14; i++) { const u = i / 14, v = 1 - u, x = v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0], y = v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1]; const dx = 2 * v * (p1[0] - p0[0]) + 2 * u * (p2[0] - p1[0]), dy = 2 * v * (p1[1] - p0[1]) + 2 * u * (p2[1] - p1[1]), n = Math.hypot(dx, dy) || 1, h = w / 2 * Math.pow(Math.sin(Math.PI * (.06 + .88 * u)), .7); A.push([x - dy / n * h, y + dx / n * h]); B.unshift([x + dy / n * h, y - dx / n * h]); } fill(() => A.concat(B).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)), col); }

// ---------- fondo ----------
function back(cx, cy, cols, t, { n = 80, r0 = 560, line = '#fff', dots = 'rgba(255,255,255,.22)' } = {}) {
  c.fillStyle = rad(cx, cy, 60, 1350, [0, cols[0]], [.45, cols[1]], [1, cols[2]]); c.fillRect(0, 0, W, H);
  c.fillStyle = dots; for (let y = 0; y < 56; y++) for (let x = 0; x < 32; x++) { const px = x * 36 + (y % 2) * 18, py = y * 36, d = Math.hypot(px - cx, py - cy), r = Math.min(12, Math.max(0, (d - 520) / 70)); if (r > .6) { c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill(); } }
  const f = Math.floor(t * 12); for (let i = 0; i < n; i++) { const a = (i + rnd(i + f * 7)) / n * TAU, w = .004 + .02 * rnd(i * 3 + f) ** 2, r = r0 * (.9 + .7 * rnd(i * 5 + f)); c.globalAlpha = .35 + .6 * rnd(i * 9 + f); fill(() => { c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.lineTo(cx + Math.cos(a - w) * 2000, cy + Math.sin(a - w) * 2000); c.lineTo(cx + Math.cos(a + w) * 2000, cy + Math.sin(a + w) * 2000); }, line); } c.globalAlpha = 1;
}
const vignette = () => { c.fillStyle = rad(540, 960, 620, 1250, [0, 'rgba(30,5,50,0)'], [1, 'rgba(30,5,50,.45)']); c.fillRect(0, 0, W, H); };

// ---------- barco de las rebajas (diseño propio) y mar ----------
function ship(t, { deck = 1500, zoom = 1, lines = .5 } = {}) {
  const HZ = 1010, roll = Math.sin(t * 1.5) * .014; c.save(); c.translate(540, 960); c.scale(zoom, zoom); c.translate(-540, -960);
  c.save(); c.translate(540, HZ); c.rotate(-roll * 1.6); c.translate(-540, -HZ);
  c.fillStyle = lin(0, -100, 0, HZ, [0, '#1769d2'], [.5, '#52b4f7'], [.85, '#bdeeff'], [1, '#fff3cf']); c.fillRect(-200, -200, 1480, HZ + 210);
  el(850, 560, 260, 260, rad(850, 560, 20, 260, [0, 'rgba(255,250,210,.95)'], [.35, 'rgba(255,240,170,.5)'], [1, 'rgba(255,240,170,0)'])); el(850, 560, 74, 74, '#fffbe3');
  const cloud = (x, y, s) => { const b = [[-150, 10, 80], [-70, -46, 104], [36, -76, 126], [136, -24, 92], [210, 18, 62]]; for (const [dy, col] of [[16, '#8cc7ee'], [0, '#ffffff']]) { for (const [a, d, r] of b) el(x + a * s, y + (d + dy) * s, r * s, r * s, col); } c.fillStyle = 'rgba(140,199,238,.55)'; c.fillRect(x - 220 * s, y + 66 * s, 480 * s, 24 * s); };
  cloud(170 + t * 9, 800, 1); cloud(900 + t * 6, 860, .8); cloud(560 + t * 14, 470, .55); cloud(60 + t * 5, 930, .6);
  // mar con olas que se mueven
  c.fillStyle = lin(0, HZ, 0, 1700, [0, '#5fd3e8'], [.12, '#1f9bd6'], [1, '#0a3f94']); c.fillRect(-200, HZ, 1480, 1000);
  for (let r = 0; r < 9; r++) { const y = HZ + 14 + r * r * 7.5, a = 3 + r * 3, L0 = 60 + r * 34, off = (t * (30 + r * 22) * (r % 2 ? 1 : -1)) % (L0 * 2); fill(() => { c.moveTo(-300, y + 60); for (let x = -300; x <= 1400; x += 14) c.lineTo(x, y + Math.sin((x + off) / L0 * Math.PI) * a - Math.abs(Math.sin((x + off) / L0 * Math.PI / 2)) * a); c.lineTo(1400, y + 60); }, r % 2 ? 'rgba(9,72,160,.28)' : 'rgba(120,225,245,.2)'); for (let i = 0; i < 7; i++) { const x = ((i * 233 + r * 97 + t * (20 + r * 14)) % 1500) - 200; pen([x, y + 4], [x + 24 + r * 7, y - 5 - r], [x + 52 + r * 15, y + 4], 4 + r * 1.1, 'rgba(255,255,255,.8)'); } }
  for (let i = 0; i < 14; i++) { const y = HZ + 8 + i * 13, w = 130 - i * 6, f = Math.sin(t * 5 + i * 2.1); el(850 + f * 14, y, w * (.5 + .4 * Math.abs(f)), 3.5, 'rgba(255,246,190,.75)'); }
  c.restore();
  // mástil, vela con «%» y cabos
  const wood = (x0, x1) => lin(x0, 0, x1, 0, [0, '#b9793f'], [.45, '#8a5228'], [1, '#54301a']);
  for (const [a, b] of [[[60, 640], [-150, 1400]], [[100, 640], [820, 1330]]]) { ink(() => { c.moveTo(...a); c.lineTo(...b); }, 11); ink(() => { c.moveTo(...a); c.lineTo(...b); }, 5, '#d8b077'); }
  const mast = () => c.rect(48, 385, 58, deck - 365); fill(mast, wood(48, 106)); ink(mast, 9); el(77, 382, 40, 22, INK); el(77, 380, 32, 15, '#ffd43b'); const bill = 46 + Math.sin(t * 2.2) * 16;
  const sail = () => { c.moveTo(-230, 668); c.lineTo(770, 668); c.bezierCurveTo(770 + bill, 820, 770 + bill, 1060, 730, 1240); c.quadraticCurveTo(270, 1160 + bill * .7, -230, 1250); c.closePath(); };
  fill(sail, '#ffffff'); clip(sail, () => {
    c.fillStyle = lin(-230, 0, 800, 0, [0, 'rgba(90,110,190,.35)'], [.3, 'rgba(255,255,255,0)'], [.72, 'rgba(255,255,255,0)'], [1, 'rgba(90,110,190,.42)']); c.fillRect(-240, 650, 1080, 620); c.fillStyle = lin(0, 668, 0, 760, [0, 'rgba(70,80,160,.32)'], [1, 'rgba(70,80,160,0)']); c.fillRect(-240, 660, 1080, 110);
    for (let i = 0; i < 5; i++) { const x = -60 + i * 190; ink(() => { c.moveTo(x, 668); c.quadraticCurveTo(x + bill * .9, 930, x - 6, 1240); }, 4, 'rgba(110,125,190,.5)'); } for (const y of [860, 1040]) ink(() => { c.moveTo(-230, y); c.quadraticCurveTo(270, y - 34 + bill * .5, 800, y); }, 4, 'rgba(110,125,190,.4)');
    for (let i = 0; i < 9; i++) pen([-170 + i * 112, 690], [-164 + i * 112 + bill * .2, 740], [-176 + i * 112, 790], 8, 'rgba(110,125,190,.55)');
  }); ink(sail, 11);
  const yard = () => c.roundRect(-250, 640, 1050, 42, 21); fill(yard, lin(0, 640, 0, 682, [0, '#b9793f'], [1, '#6b3d20'])); ink(yard, 9); for (let i = 0; i < 9; i++) { ink(() => { c.moveTo(-190 + i * 118, 636); c.lineTo(-184 + i * 118, 688); }, 14); ink(() => { c.moveTo(-190 + i * 118, 638); c.lineTo(-184 + i * 118, 686); }, 6, '#e8cf9d'); }
  // banderines con forma de etiqueta
  ink(() => { c.moveTo(790, 655); c.quadraticCurveTo(900, 600, 1150, 420); }, 6, '#6d4324'); for (let i = 0; i < 4; i++) { const u = .2 + i * .2, v = 1 - u, x = v * v * 790 + 2 * u * v * 900 + u * u * 1150, y = v * v * 655 + 2 * u * v * 600 + u * u * 420; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 4 + i) * .16); const f = () => { c.moveTo(0, 0); c.lineTo(26, 24); c.lineTo(26, 88); c.lineTo(-26, 88); c.lineTo(-26, 24); c.closePath(); }; fill(f, ['#ffd43b', '#ff6f6b', '#20c997'][i % 3]); ink(f, 6); el(0, 24, 6, 6, INK); c.restore(); }
  flag(t, 106, 408);
  // borda
  c.save(); c.translate(540, deck); c.rotate(roll); c.translate(-540, -deck); const top = deck - 190;
  for (let x = -20; x < 1130; x += 118) { const f = () => { c.moveTo(x - 17, top + 20); c.quadraticCurveTo(x - 34, top + 90, x - 15, deck + 6); c.lineTo(x + 15, deck + 6); c.quadraticCurveTo(x + 34, top + 90, x + 17, top + 20); c.closePath(); }; fill(f, wood(x - 26, x + 26)); ink(f, 8); }
  for (const [y, h] of [[top - 24, 50], [deck - 16, 40]]) { const f = () => c.rect(-60, y, 1200, h); fill(f, lin(0, y, 0, y + h, [0, '#d2935a'], [.4, '#9b5f31'], [1, '#61381d'])); ink(f, 9); }
  // cubierta de tablas en perspectiva
  c.fillStyle = lin(0, deck + 20, 0, 1980, [0, '#8b5329'], [.3, '#c0834a'], [1, '#dba566']); c.fillRect(-80, deck + 22, 1240, 700);
  for (let i = -9; i <= 9; i++) { ink(() => { c.moveTo(540 + i * 74, deck + 24); c.lineTo(540 + i * 190, 2060); }, 5, '#63391c'); const u = .25 + .6 * rnd(i + 40), y = deck + 24 + u * 470, x = k => 540 + (i + k) * lerp(74, 180, u); ink(() => { c.moveTo(x(0), y); c.lineTo(x(1), y); }, 4, '#63391c'); }
  c.fillStyle = lin(0, deck + 20, 0, deck + 110, [0, 'rgba(50,15,40,.45)'], [1, 'rgba(50,15,40,0)']); c.fillRect(-80, deck + 22, 1240, 90); c.restore(); c.restore();
  if (lines) rays(t, lines);
}
function rays(t, k, cx = 540, cy = 1080) {
  const f = Math.floor(t * 12); c.save(); c.fillStyle = rad(cx, cy, 420, 1250, [0, 'rgba(255,255,255,0)'], [.55, 'rgba(255,255,255,' + .22 * k + ')'], [1, 'rgba(255,255,255,' + .6 * k + ')']); c.fillRect(-300, -400, 1700, 2800);
  const ray = (i, n, sd, w0, w1, r0, col, al) => { const a = (i + .8 * rnd(i * 3 + sd + f * 7)) / n * TAU, w = w0 + w1 * rnd(i * 5 + sd + f) ** 2, r = r0 * (.86 + .5 * rnd(i * 11 + sd + f)); c.globalAlpha = al; fill(() => { c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.12); c.lineTo(cx + Math.cos(a - w) * 2100, cy + Math.sin(a - w) * 2100); c.lineTo(cx + Math.cos(a + w) * 2100, cy + Math.sin(a + w) * 2100); c.closePath(); }, col); };
  const r0 = lerp(760, 560, k); for (let i = 0; i < 44; i++) ray(i, 44, 1, .008, .03, r0, '#ffffff', .55 + .4 * k); for (let i = 0; i < 40; i++) ray(i, 40, 90, .002, .009, r0 * 1.06, '#101a4a', .35 + .55 * k); for (let i = 0; i < 16; i++) ray(i, 16, 200, .003, .012, r0 * 1.02, '#ffe066', .8 * k);
  c.restore();
}
// bandera propia: calavera con el pelo de Alex y dos etiquetas de precio cruzadas
let FLAG = null; const FW2 = 680, FH2 = 470;
function flagArt() {
  FLAG = document.createElement('canvas'); FLAG.width = FW2; FLAG.height = FH2; const main = c; c = FLAG.getContext('2d');
  c.fillStyle = lin(0, 0, FW2, FH2, [0, '#3a2466'], [1, '#1c1238']); c.fillRect(0, 0, FW2, FH2); c.strokeStyle = '#20c997'; c.lineWidth = 16; c.strokeRect(20, 20, FW2 - 40, FH2 - 40);
  c.translate(FW2 / 2, 262);
  for (const s of [-1, 1]) { c.save(); c.rotate(s * .62); const f = () => { c.moveTo(-250, -34); c.lineTo(200, -34); c.lineTo(254, 0); c.lineTo(200, 34); c.lineTo(-250, 34); c.closePath(); }; fill(f, s < 0 ? '#ffd43b' : '#ff6f6b'); ink(f, 11); el(206, 0, 11, 11, INK); c.font = '900 50px "Segoe UI Black"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('€', -206, 2); c.fillText('%', 156, 2); c.restore(); }
  c.scale(.74, .74); c.translate(0, -20); const h = [HR, HRl, HRd];
  SPK.forEach(k => { const f = lock(k, 0); fill(f, lin(0, -120, k[1][0], k[1][1], [0, h[2]], [.5, h[0]], [1, h[1]])); ink(f, 12); });
  const sk = () => { c.moveTo(-164, -90); c.bezierCurveTo(-190, 60, -150, 108, -100, 122); c.lineTo(-92, 188); c.quadraticCurveTo(0, 216, 92, 188); c.lineTo(100, 122); c.bezierCurveTo(150, 108, 190, 60, 164, -90); c.quadraticCurveTo(0, -250, -164, -90); };
  fill(sk, '#fffaf0'); clip(sk, () => fill(() => { c.moveTo(110, -160); c.quadraticCurveTo(150, 60, 60, 220); c.lineTo(240, 220); c.lineTo(240, -160); }, '#d9cfe6')); ink(sk, 13);
  for (const s of [-1, 1]) { el(s * 72, 32, 46, 54, INK); el(s * 72 - 12, 12, 12, 15, '#fff'); } fill(() => { c.moveTo(0, 82); c.lineTo(-18, 112); c.lineTo(18, 112); c.closePath(); }, INK);
  ink(() => { c.moveTo(-84, 146); c.quadraticCurveTo(0, 168, 84, 146); }, 9); for (const x of [-52, -18, 18, 52]) ink(() => { c.moveTo(x, 136); c.lineTo(x, 178); }, 7);
  const cap = () => { c.moveTo(-190, -70); c.bezierCurveTo(-206, -300, 206, -300, 190, -70); c.quadraticCurveTo(150, -170, 0, -176); c.quadraticCurveTo(-150, -170, -190, -70); }; fill(cap, h[0]);
  BNG.forEach(k => { const [a, tp, b] = k, q = [a, [tp[0], tp[1] - 26], b], f = lock(q, 0); fill(f, lin(0, -210, q[1][0], q[1][1], [0, h[0]], [1, h[2]])); pen(a, [(a[0] + tp[0]) / 2 + (a[0] - b[0]) * .18, (a[1] + tp[1]) / 2 - 12], q[1], 12); pen(b, [(b[0] + tp[0]) / 2 + (b[0] - a[0]) * .18, (b[1] + tp[1]) / 2 - 12], q[1], 12); }); for (const x of [-96, -40, 24, 86]) pen([x, -182], [x + 4, -146], [x + 10, -108], 20, HRl);
  c = main;
}
function flag(t, x, y, w = 330) { if (!FLAG) flagArt(); const k = w / FW2, N = 66, sw = FW2 / N, off = i => Math.sin(i / N * 7 - t * 6) * 16 * (i / N), h = FH2 * k, X = i => x + i * sw * k; const edge = () => { c.moveTo(X(0), y + off(0)); for (let i = 1; i <= N; i++) c.lineTo(X(i), y + off(i)); for (let i = N; i >= 0; i--) c.lineTo(X(i), y + h + off(i)); c.closePath(); }; ink(edge, 20); for (let i = 0; i < N; i++) { c.drawImage(FLAG, i * sw, 0, sw, FH2, X(i), y + off(i), sw * k + 1, h); const d = Math.cos(i / N * 7 - t * 6) * i / N; c.fillStyle = d > 0 ? 'rgba(10,0,40,' + d * .32 + ')' : 'rgba(255,255,255,' + -d * .16 + ')'; c.fillRect(X(i), y + off(i), sw * k + 1, h); } }
// etiqueta de descuento enganchada al pelo
function hairTag(t, s, sw) { c.save(); c.translate(236, -250); c.rotate(Math.sin(t * 7) * (.1 + sw * .16) + .12); ink(() => { c.moveTo(-26, -40); c.quadraticCurveTo(20, -30, 16, 26); }, 8); const f = () => { c.moveTo(16, 0); c.lineTo(66, 44); c.lineTo(176, 44); c.lineTo(176, 186); c.lineTo(-144, 186); c.lineTo(-144, 44); c.lineTo(-34, 44); c.closePath(); }; fill(f, '#ffd43b'); clip(f, () => { c.fillStyle = '#f59f00'; c.fillRect(-160, 158, 350, 40); }); ink(f, 11); el(16, 32, 11, 11, INK); c.font = 'italic 900 104px "Segoe UI Black"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.lineWidth = 16; c.strokeText(s, 16, 114); c.fillStyle = '#d6293e'; c.fillText(s, 16, 114); c.restore(); }

// ---------- cabeza ----------
const FACE = p => { c.moveTo(-170, -80); c.bezierCurveTo(-182, 30, -172 - p * 34, 96, -128 - p * 20, 150); c.quadraticCurveTo(-66, 214, 0, 222); c.quadraticCurveTo(66, 214, 128 + p * 20, 150); c.bezierCurveTo(172 + p * 34, 96, 182, 30, 170, -80); c.quadraticCurveTo(0, -260, -170, -80); };
const lock = ([a, tip, b], sw) => { const tx = tip[0] + sw, ty = tip[1], bl = .22, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; const q = (p, s) => [(p[0] + tx) / 2 + (p[0] - mx) * bl * 1.6 + s, (p[1] + ty) / 2 + (p[1] - my) * bl * 1.6]; const q1 = q(a, 6), q2 = q(b, 6); return () => { c.moveTo(...a); c.quadraticCurveTo(...q1, tx, ty); c.quadraticCurveTo(...q2, ...b); }; };
const SPK = [[[-178, 10], [-282, -60], [-186, -120]], [[178, 10], [286, -72], [186, -120]], [[-190, -70], [-306, -196], [-150, -190]], [[190, -70], [312, -206], [150, -190]], [[-172, -150], [-222, -346], [-70, -238]], [[172, -150], [246, -338], [80, -238]], [[-104, -210], [-66, -424], [30, -246]], [[-6, -238], [112, -410], [136, -200]]];
const BNG = [[[-186, -120], [-196, 62], [-140, -150]], [[186, -120], [198, 60], [140, -150]], [[-172, -168], [-134, 0], [-66, -200]], [[172, -168], [146, -8], [70, -200]], [[-104, -206], [-52, 22], [10, -208]], [[104, -206], [78, 8], [4, -206]], [[-26, -214], [22, -26], [56, -212]]];
function eye(s, m, t) {
  c.save(); c.translate(s * 84, 20); c.scale(s, 1);
  if (m === 'tight') { pen([58, -34], [10, -22], [-36, 2], 17); pen([-36, 2], [8, 14], [54, 34], 15); pen([64, -14], [74, -6], [78, 4], 6); }
  else if (m === 'dizzy') { ink(() => { for (let a = 0; a < 17; a += .15) c.lineTo(Math.cos(a - t * 6 * s) * a * 3, Math.sin(a - t * 6 * s) * a * 3); }, 8); }
  else {
    const sh = () => { c.moveTo(-46, 4); c.quadraticCurveTo(-34, -58, 14, -60); c.quadraticCurveTo(56, -56, 58, -8); c.quadraticCurveTo(54, 46, 12, 54); c.quadraticCurveTo(-34, 52, -46, 4); };
    fill(sh, '#fff'); clip(sh, () => { const r = m === 'shock' ? .62 : 1, ey = m === 'shock' ? 8 : 0; el(6, ey, 37 * r, 48 * r, INK); el(6, ey, 32 * r, 43 * r, lin(0, -44, 0, 48, [0, '#3b140f'], [.5, '#a14d23'], [1, '#ffb45e'])); el(6, ey, 15 * r, 23 * r, '#1d0a10'); el(6, ey + 26 * r, 21 * r, 12 * r, 'rgba(255,220,130,.55)'); c.fillStyle = 'rgba(70,25,70,.25)'; c.fillRect(-60, -70, 130, 34); });
    el(-6 * s + 2, -16, 12, 15, '#fff'); el(18 * s + 4, 20, 6, 8, 'rgba(255,255,255,.9)');
    fill(() => { c.moveTo(-54, 6); c.quadraticCurveTo(-40, -70, 14, -74); c.quadraticCurveTo(62, -72, 74, -24); c.lineTo(58, -26); c.quadraticCurveTo(46, -56, 12, -56); c.quadraticCurveTo(-30, -52, -54, 6); }, INK); pen([64, -30], [80, -34], [88, -46], 9); pen([-22, 52], [14, 62], [44, 42], 6); pen([-30, -78], [12, -94], [54, -80], 5, SKd);
  }
  c.restore();
}
function headA(m, t, { red = 0, puff = 0, wind = 0, tag = null } = {}) {
  const sw = i => Math.sin(t * 9 + i * 1.3) * 4 + wind * 20 * Math.sin(t * 34 + i), burnt = m === 'dizzy', h = burnt ? ['#4a4250', '#7d7386', '#241d2b'] : [HR, HRl, HRd];
  SPK.forEach((k, i) => { const f = lock(k, sw(i)); fill(f, lin(0, -120, k[1][0], k[1][1], [0, h[2]], [.45, h[0]], [1, burnt ? h[0] : '#8f5539'])); ink(f, 9); });
  for (const s of [-1, 1]) { const f = () => c.ellipse(s * 176, 32, 30, 46, s * -.12, 0, TAU); fill(f, s < 0 ? SK : SKs); ink(f, 8); pen([s * 182, 8], [s * 196, 28], [s * 178, 50], 6, SKd); }
  const F = () => FACE(puff); fill(F, SK);
  clip(F, () => {
    fill(() => { c.moveTo(200, -140); c.lineTo(240, 240); c.lineTo(20, 240); c.quadraticCurveTo(120, 190, 138, 90); c.quadraticCurveTo(150, 0, 128, -140); }, SKs);
    BNG.forEach((k, i) => { c.save(); c.translate(10, 20); fill(lock(k, sw(i) * .5), SKs); c.restore(); });
    if (red) { c.globalAlpha = red; c.fillStyle = lin(0, -140, 0, 230, [0, 'rgba(255,70,70,.12)'], [1, 'rgba(240,30,60,.55)']); c.fillRect(-260, -260, 520, 520); c.globalAlpha = 1; }
    for (const s of [-1, 1]) el(s * 118, 92, 58, 34, rad(s * 118, 92, 4, 58, [0, 'rgba(255,80,90,.55)'], [1, 'rgba(255,80,90,0)']));
  });
  ink(F, 10); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) pen([s * 122 + i * 16 - 8, 80], [s * 122 + i * 16 - 13, 92], [s * 122 + i * 16 - 20, 106], 6, '#d8414f');
  eye(-1, m, t); eye(1, m, t);
  pen([6, 74], [-6, 92], [2, 100], 7, SKd); el(-8, 70, 5, 8, 'rgba(255,255,255,.6)', .3);
  const mouth = f => { fill(f, '#7a1d30'); clip(f, () => { el(0, 188, 44, 26, '#ff7f87'); c.fillStyle = '#fff'; c.fillRect(-80, 100, 160, m === 'shock' ? 28 : 24); }); ink(f, 8); };
  if (m === 'shock') mouth(() => { c.moveTo(-50, 126); c.quadraticCurveTo(0, 104, 50, 126); c.quadraticCurveTo(62, 192, 0, 196); c.quadraticCurveTo(-62, 192, -50, 126); });
  else if (m === 'tight') { const f = () => { c.moveTo(-58, 140); c.quadraticCurveTo(-30, 122, 0, 134); c.quadraticCurveTo(30, 122, 58, 140); c.quadraticCurveTo(62, 176, 32, 172); c.quadraticCurveTo(0, 162, -32, 172); c.quadraticCurveTo(-62, 176, -58, 140); }; fill(f, '#fff'); clip(f, () => { for (let x = -40; x <= 40; x += 20) pen([x, 120], [x, 150], [x, 180], 4, '#8f6d79'); pen([-64, 153], [0, 145], [64, 153], 5, '#8f6d79'); }); ink(f, 8); }
  else { const f = () => { c.moveTo(-46, 150); for (let i = 1; i <= 6; i++) c.quadraticCurveTo(-46 + i * 15.4 - 8, 150 + (i % 2 ? -22 : 22), -46 + i * 15.4, 150); }; ink(f, 9); }
  // flequillo
  const cap = () => { c.moveTo(-190, -70); c.bezierCurveTo(-206, -300, 206, -300, 190, -70); c.quadraticCurveTo(150, -170, 0, -176); c.quadraticCurveTo(-150, -170, -190, -70); }; fill(cap, h[0]);
  BNG.forEach((k, i) => { const f = lock(k, sw(i) * .6); fill(f, lin(0, -210, k[1][0], k[1][1], [0, h[0]], [.6, h[0]], [1, h[2]])); const [a, tp, b] = k; pen(a, [(a[0] + tp[0]) / 2 + (a[0] - b[0]) * .18, (a[1] + tp[1]) / 2], [tp[0] + sw(i) * .6, tp[1]], 10); pen(b, [(b[0] + tp[0]) / 2 + (b[0] - a[0]) * .18, (b[1] + tp[1]) / 2], [tp[0] + sw(i) * .6, tp[1]], 10); });
  // brillo del pelo
  if (!burnt) [[-140, -146, -118, -96], [-104, -170, -84, -104], [-62, -184, -46, -112], [-14, -190, -2, -124], [40, -188, 42, -118], [88, -176, 80, -108], [128, -154, 116, -100]].forEach(([x, y, x2, y2], i) => pen([x, y], [(x + x2) / 2 - 5, (y + y2) / 2], [x2, y2], i % 2 ? 13 : 20, HRl));
  // cejas y sudor
  const by = m === 'tight' ? 16 : m === 'shock' ? -26 : -8, sl = m === 'tight' ? -22 : 18; for (const s of [-1, 1]) pen([s * 34, -46 + by], [s * 84, -70 + by + sl * .3], [s * 140, -48 + by + sl], 19, h[2]);
  if (m !== 'dizzy') [[-206, -20, 1], [212, 44, .8]].forEach(([x, y, k], i) => { const q = (t * 1.6 + i * .5) % 1; c.save(); c.translate(x, y + q * 46); c.scale(k, k); const f = () => { c.moveTo(0, -34); c.quadraticCurveTo(26, 6, 0, 18); c.quadraticCurveTo(-26, 6, 0, -34); }; fill(f, '#c5f0ff'); ink(f, 6); el(-5, 3, 4, 7, '#fff'); c.restore(); });
  if (tag) hairTag(t, tag, puff + wind);
}

// ---------- cuerpo con barriga (k: 0 normal, 1 inflado) ----------
const R = 478;
function handA(x, y, a, sc = 1) { c.save(); c.translate(x, y); c.rotate(a); c.scale(sc, sc); const F = [[-26, -.5], [-9, -.16], [10, .14], [26, .46]]; for (const [w, col] of [[34, INK], [19, SK]]) { c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = w; for (const [fx, fa] of F) { c.beginPath(); c.moveTo(fx * .7, 10); c.lineTo(fx + Math.sin(fa) * 62, 30 + Math.cos(fa) * 58); c.stroke(); } c.beginPath(); c.moveTo(-20, 0); c.lineTo(-62, 26); c.stroke(); el(0, 0, w === 34 ? 45 : 37, w === 34 ? 46 : 38, col); } pen([12, -14], [26, 2], [18, 20], 6, SKs); c.restore(); }
function tube(pts, w, a, b2, hi) { const f = () => { c.moveTo(...pts[0]); c.quadraticCurveTo(...pts[1], ...pts[2]); }; ink(f, w + 18); ink(f, w, b2); c.save(); c.translate(-w * .1, -w * .1); ink(f, w * .7, a); c.translate(-w * .12, -w * .14); ink(f, w * .14, hi); c.restore(); }
// miembro con articulación: dos tramos de grosor variable
function limb(p0, p1, p2, w, [a, b, hi], folds) {
  const A = [], B = [], M = [], N = 24; for (let i = 0; i <= N; i++) { const u = i / N, s = u < .5 ? 0 : 1, q = u < .5 ? u * 2 : u * 2 - 1, f = s ? [p1, p2] : [p0, p1]; M.push([lerp(f[0][0], f[1][0], q), lerp(f[0][1], f[1][1], q), s ? lerp(w[2], w[3], q) + Math.sin(q * Math.PI) * w[4] : lerp(w[0], w[1], q) + Math.sin(q * Math.PI) * w[4] * .6]); }
  for (let i = 0; i <= N; i++) { const m = M[Math.max(0, i - 2)], n = M[Math.min(N, i + 2)], dx = n[0] - m[0], dy = n[1] - m[1], l = Math.hypot(dx, dy) || 1, h = M[i][2] / 2; A.push([M[i][0] - dy / l * h, M[i][1] + dx / l * h]); B.push([M[i][0] + dy / l * h, M[i][1] - dx / l * h]); }
  const f = () => { A.concat([...B].reverse()).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  fill(f, b); clip(f, () => { c.save(); c.translate(-w[1] * .24, -6); fill(f, a); c.translate(-w[1] * .36, 0); c.globalAlpha = .55; pen(p0, p1, [lerp(p1[0], p2[0], .7), lerp(p1[1], p2[1], .7)], w[1] * .13, hi); c.restore(); }); ink(f, 9);
  if (folds) { const [x, y] = p1, h = w[1] / 2; for (const [dx, dy, d2, e2] of [[-h, -16, h * .1, 2], [h, 8, -h * .1, 16], [-h * .9, 22, 0, 30]]) pen([x + dx, y + dy], [x + (dx + d2) / 2, y + (dy + e2) / 2 + 8], [x + d2, y + e2], 7, b === TPs ? TPd : '#1c2247'); }
}
const HT = [[-58, -222], [-100, -214, -150, -204, -162, -150], [-158, -60, -126, 0, -122, 60], [-122, 110, -130, 140, -126, 176], [-70, 190, -30, 192, 0, 192]];
const HB = [[-58, -R - 14], [-120, -R + 2, -R * .62, -R * .88, -R * .8, -R * .62], [-R * .98, -R * .36, -R * 1.06, -R * .1, -R * 1.04, R * .16], [-R, R * .5, -R * .74, R * .84, -R * .44, R * .95], [-R * .28, R * 1.01, -R * .1, R * 1.01, 0, R * 1.01]];
const BODY = k => { const p = HT.map((r, i) => r.map((v, j) => lerp(v, HB[i][j], k))); c.moveTo(...p[0]); for (let i = 1; i < 5; i++) c.bezierCurveTo(...p[i]); for (let i = 4; i > 0; i--) { const q = p[i], z = p[i - 1].slice(-2); c.bezierCurveTo(-q[2], q[3], -q[0], q[1], -z[0], z[1]); } c.quadraticCurveTo(0, p[0][1] + 34, ...p[0]); };
const JEAN = ['#4c5a9e', '#2c3568', '#92a0dc'];
function shoe(x, y, s, r) { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, 1); const f = () => { c.moveTo(-34, -26); c.quadraticCurveTo(-46, 16, -42, 34); c.lineTo(84, 36); c.quadraticCurveTo(100, 10, 62, -4); c.quadraticCurveTo(36, -14, 30, -34); c.closePath(); }; fill(f, '#fff'); clip(f, () => { fill(() => { c.moveTo(-50, 8); c.lineTo(110, 14); c.lineTo(110, 50); c.lineTo(-50, 50); }, '#c3cae4'); c.fillStyle = TP; c.fillRect(-50, 22, 160, 20); }); ink(f, 9); pen([24, -20], [36, -16], [44, -24], 6); pen([36, -8], [48, -6], [56, -14], 6); c.restore(); }
function bodyA(m, t, k, price, o = {}) {
  const sy = lerp(-222, -R - 14, k), hb = lerp(180, R * .96, k), kick = Math.sin(t * 20) * 34 * k, fl = Math.sin(t * 24) * 30 * k, wob = o.wob || 0;
  for (const s of [-1, 1]) { // piernas largas con rodilla
    const hx = s * lerp(60, 120, k), kn = [s * (lerp(82, 158, k) - wob * 44), hb + lerp(232, 86, k) + s * kick * .4], an = [s * lerp(104, 150, k) + s * wob * 26, hb + lerp(474, 178, k) + s * kick];
    shoe(an[0], an[1] + 34, s, s * .35 * k); limb([hx, hb - 46], kn, an, [128, 88, 92, 66, 10], JEAN, true); limb([lerp(kn[0], an[0], .9), lerp(kn[1], an[1], .9)], [an[0], an[1] + 2], [an[0], an[1] + 12], [76, 76, 76, 74, 0], ['#6b7ac0', '#46528f', '#b3beee']);
  }
  const sh = [lerp(132, R * .72, k), lerp(-168, -R * .72, k)];
  for (const s of [-1, 1]) { // brazos con codo
    const e = [s * lerp(196, R * .72 + 84, k), lerp(-8, -R * .72 - 40, k) + s * fl * .4], w = [s * lerp(190, R * .72 + 104, k), lerp(150, -R * .72 - 130, k) + s * fl]; const an = Math.atan2(w[0] - e[0], w[1] - e[1]);
    handA(w[0] + Math.sin(an) * 34, w[1] + Math.cos(an) * 34, -an, s > 0 ? .68 : .68); limb([s * sh[0] * .74, sh[1] + 16 * (1 - k)], e, w, [92, 80, 84, 62, 8], [s < 0 ? TP : '#ee5a60', TPs, TPl], true); const d = [Math.sin(an), Math.cos(an)]; limb([w[0] - d[0] * 14, w[1] - d[1] * 14], [w[0], w[1]], [w[0] + d[0] * 12, w[1] + d[1] * 12], [66, 66, 66, 62, 0], [TPs, TPd, TPs]);
  }
  const f = () => BODY(k), rx = lerp(150, R * 1.04, k), ry = lerp(200, R, k); fill(f, TPs);
  clip(f, () => {
    el(-rx * .2, -ry * .12, rx * 1.0, ry * 1.06, TP); el(-rx * .32, -ry * .34, rx * .7, ry * .62, rad(-rx * .32, -ry * .36, 8, rx * .8, [0, 'rgba(255,195,175,.7)'], [1, 'rgba(255,150,140,0)']));
    el(8, sy + 22, 150, 58, 'rgba(120,20,70,.38)');
    ink(() => { c.moveTo(-rx * .62, hb - 26); c.lineTo(-rx * .46, hb - lerp(120, 170, k)); c.quadraticCurveTo(0, hb - lerp(128, 196, k), rx * .46, hb - lerp(120, 170, k)); c.lineTo(rx * .62, hb - 26); }, 7, TPd);
    ink(() => { c.moveTo(-rx, hb - lerp(28, 56, k)); c.quadraticCurveTo(0, hb + lerp(-10, 16, k) - 14, rx, hb - lerp(28, 56, k)); }, 7, TPd);
    if (k < .5) { c.globalAlpha = 1 - k * 2; for (const [a, b, d] of [[[-140, -120], [-110, -96], [-92, -56]], [[142, -120], [116, -90], [100, -40]], [[-122, 30], [-92, 44], [-70, 40]], [[122, 6], [90, 30], [60, 32]], [[120, 60], [96, 76], [76, 74]], [[-118, 92], [-96, 100], [-84, 96]]]) pen(a, b, d, 9, TPd); c.globalAlpha = 1; }
    if (k > .15) { c.globalAlpha = Math.min(1, k); for (const s of [-1, 1]) for (const [a, l] of [[-.6, .24], [-.34, .3], [-.06, .22], [.24, .28], [.5, .2]]) { const X = Math.cos(a) * s, Y = Math.sin(a); pen([X * rx * 1.02, Y * ry], [X * rx * (1 - l * .6), Y * ry * .96], [X * rx * (1 - l), Y * ry * .85], 9, TPd); } fill(() => c.ellipse(-rx * .54, -ry * .52, rx * .2, ry * .065, -.75, 0, TAU), 'rgba(255,255,255,.85)'); el(-rx * .76, -ry * .2, rx * .045, ry * .08, 'rgba(255,255,255,.8)', .2); c.globalAlpha = 1; }
  });
  ink(f, 12);
  if (price != null) { const fs = lerp(84, price > 99 ? 290 : 300, k); c.save(); c.translate(0, lerp(-44, -10, k)); c.rotate(-.05); c.font = `italic 900 ${fs}px "Segoe UI Black","Segoe UI",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = fs * .24; c.strokeText(price + ' €', 5, 7); c.strokeStyle = '#fff'; c.lineWidth = fs * .1; c.strokeText(price + ' €', 0, 0); c.fillStyle = lin(0, -fs * .4, 0, fs * .4, [0, '#fff3a0'], [.5, '#ffd43b'], [1, '#ff922b']); c.fillText(price + ' €', 0, 0); c.restore(); }
  // cuello, capucha, cordones y cabeza
  const nk = () => { c.moveTo(-38, sy - 60); c.quadraticCurveTo(-36, sy - 10, -56, sy + 16); c.lineTo(56, sy + 16); c.quadraticCurveTo(36, sy - 10, 38, sy - 60); }; fill(nk, SKs); ink(nk, 8); pen([-16, sy - 12], [-10, sy + 4], [-4, sy + 12], 5, SKd);
  const hood = () => { c.moveTo(-60, sy - 34); c.quadraticCurveTo(-128, sy - 26, -124, sy + 14); c.quadraticCurveTo(-60, sy + 66, 0, sy + 82); c.quadraticCurveTo(60, sy + 66, 124, sy + 14); c.quadraticCurveTo(128, sy - 26, 60, sy - 34); c.quadraticCurveTo(56, sy + 14, 0, sy + 40); c.quadraticCurveTo(-56, sy + 14, -60, sy - 34); }; fill(hood, TPs); clip(hood, () => el(-60, sy + 4, 74, 40, TP, .5)); ink(hood, 9);
  for (const s of [-1, 1]) { const g = () => { c.moveTo(s * 30, sy + 60); c.quadraticCurveTo(s * (38 + 24 * k), sy + 100, s * (32 + 46 * k), sy + 142 - 34 * k); }; ink(g, 14); ink(g, 6, '#fff'); }
  c.save(); c.translate(0, sy - 136 + Math.sin(t * 40) * 3 * k); c.rotate(o.tilt || 0); c.scale(.52, .52); headA(m, t, o); c.restore();
}
// luz de borde y contorno blanco sobre el personaje ya dibujado
function lit(draw, rim = '#fff0c2', cool = 'rgba(70,40,170,.30)') {
  L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'source-over'; L.clearRect(0, 0, W, H); const main = c, m = c.getTransform(); c = L; L.save(); L.setTransform(m); draw(); L.restore(); L.setTransform(1, 0, 0, 1, 0, 0);
  S2.globalCompositeOperation = 'source-over'; S2.clearRect(0, 0, W, H); S2.drawImage(layer, 0, 0); S2.globalCompositeOperation = 'destination-out'; S2.drawImage(layer, 12, 12); S2.globalCompositeOperation = 'source-in'; S2.fillStyle = rim; S2.fillRect(0, 0, W, H);
  L.globalCompositeOperation = 'source-atop'; const g = L.createLinearGradient(200, 400, 900, 1700); g.addColorStop(0, 'rgba(255,240,190,.12)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, cool); L.fillStyle = g; L.fillRect(0, 0, W, H); L.globalAlpha = .4; L.drawImage(sil, 0, 0); L.globalAlpha = 1; L.globalCompositeOperation = 'source-over';
  c = main; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); S2.globalCompositeOperation = 'source-over'; S2.clearRect(0, 0, W, H); S2.drawImage(layer, 0, 0); S2.globalCompositeOperation = 'source-in'; S2.fillStyle = '#12060f'; S2.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) c.drawImage(sil, 4 + Math.cos(i / 20 * TAU) * 9, 5 + Math.sin(i / 20 * TAU) * 9); c.drawImage(layer, 0, 0); c.restore();
}
// ---------- inflador de la tienda ----------
function pump(t, tx, ty) {
  const h = 70 * Math.abs(Math.sin(t * 9)), x = 948, y = 1560; const hose = () => { c.moveTo(x - 60, y + 150); c.bezierCurveTo(x - 280, y + 270, tx + 170, ty + 190, tx, ty); }; ink(hose, 44); ink(hose, 26, '#ffd43b'); ink(hose, 7, '#fff3bf');
  ink(() => { c.moveTo(x, y); c.lineTo(x, y - 130 - h); }, 30); ink(() => { c.moveTo(x, y); c.lineTo(x, y - 130 - h); }, 14, '#dfe5f5'); ink(() => { c.moveTo(x - 88, y - 140 - h); c.lineTo(x + 88, y - 140 - h); }, 52); ink(() => { c.moveTo(x - 88, y - 140 - h); c.lineTo(x + 88, y - 140 - h); }, 34, '#20c997');
  const f = () => { c.roundRect(x - 78, y - 20, 156, 220, 26); }; fill(f, lin(x - 78, 0, x + 78, 0, [0, '#ff8787'], [.4, '#e03131'], [1, '#8f1d2c'])); ink(f, 11); c.save(); c.translate(x, y + 90); c.rotate(-Math.PI / 2); c.font = '900 44px "Segoe UI Black"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('TIENDA', 0, 2); c.restore();
}
function pinHand(x, y) { // Lucía, jersey turquesa
  c.save(); c.translate(x, y); ink(() => { c.moveTo(-10, 0); c.lineTo(150, 0); }, 16); ink(() => { c.moveTo(-10, 0); c.lineTo(148, 0); }, 7, '#e9f0ff'); el(-6, 0, 24, 24, INK); el(-6, 0, 16, 16, '#ff6f6b');
  tube([[-520, 130], [-260, 90], [-110, 24]], 104, '#2fdcab', '#0f9b76', '#b2ffe6'); el(-70, 12, 60, 50, INK); el(-70, 12, 50, 41, SK); for (const [a, b] of [[-26, -18], [-20, 14], [-34, 40]]) { ink(() => { c.moveTo(-70, b * .8); c.lineTo(a, b); }, 34); ink(() => { c.moveTo(-72, b * .8); c.lineTo(a, b); }, 21, SK); } c.restore();
}
const star = (x, y, r1, r2, n, col, o, w = 12) => { const f = () => { for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI + o, r = i % 2 ? r2 : r1 * (.8 + .35 * rnd(i + n)); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); }; fill(f, col); if (w) ink(f, w); };
const puffs = (x, y, k, n = 8, r = 60) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + .3, d = 60 + 260 * eOut(k), q = r * (1 - k) * (.7 + .5 * rnd(i)); if (q < 2) continue; el(x + Math.cos(a) * d, y + Math.sin(a) * d, q + 7, q + 7, INK); el(x + Math.cos(a) * d, y + Math.sin(a) * d, q, q, '#fff'); el(x + Math.cos(a) * d + q * .2, y + Math.sin(a) * d + q * .25, q * .7, q * .65, '#d5dcf2'); } };

export function animeRebajas(t) {
    c = ctx; c.save();
    if (t < T1) { // primer plano: la manguera se engancha y Alex se asusta
      c.save(); c.translate(0, 70); ship(t, { deck: 1580, zoom: 1.1, lines: .7 }); c.restore(); const z = 1.62 + .12 * eOut(P(t, 0, .25)) + t * .06, sh = t < .35 ? (1 - t / .35) * 14 : 0; c.translate(540 + Math.sin(t * 90) * sh, 1560); c.scale(z, z); const B = .08 * Math.max(0, Math.sin(P(t, .2, .6) * Math.PI)); lit(() => bodyA('shock', t, B, 40, { tilt: .03, tag: '-70 %' }));
    } else if (t < TPOP) {
      const step = P(t, T1, 2.0) * 4, st = Math.floor(step), k = Math.min(1, (st + eBack(clamp((step - st) * 1.5))) / 4), Z = .86, B = k * (1 + .025 * Math.sin(t * 38)), up = 34 * eIO(Math.min(1, k)), rb = Z * lerp(130, R * 1.04, k), sq = 1 + .05 * Math.sin((step % 1) * Math.PI) * (st < 4 ? 1 : 0);
      ship(t, { deck: 1560, lines: .5 + .5 * Math.min(1, k) }); const j = k * 7, cy = 1772 - up - Z * (lerp(180, R * .96, k) + lerp(540, 250, k)); c.translate(Math.sin(t * 70) * j, Math.cos(t * 83) * j);
      el(540, 1790, 300 - up, 34, 'rgba(20,10,90,.35)'); lit(() => pump(t, 540 + rb * .9, cy + rb * .42), '#fff');
      c.save(); c.translate(540, cy); c.scale(Z * sq, Z * (2 - sq)); lit(() => bodyA(t > TPIN ? 'shock' : 'tight', t, B, Math.round(lerp(40, 100, Math.min(1, k)) / 5) * 5, { tag: '-70 %', red: t > TPIN ? .3 : k, puff: k * 1.7, wind: k * .4, tilt: Math.sin(t * 20) * .04 * k })); c.restore();
      if (t > TPIN - .3) { const q = (t < TPOP - .12 ? .86 * eOut(P(t, TPIN - .3, TPIN + .05)) : lerp(.86, 1, P(t, TPOP - .12, TPOP))); const px = 540 - rb * .6, py = cy + rb * .79; c.save(); c.translate(px, py); c.rotate(-.8); pinHand(lerp(-620, -128, q), 0); c.restore(); }
    } else {
      const k = P(t, TPOP, TFLY);
      if (t < TFLY) { back(540, 1200, ['#ffffff', '#fff3a0', '#ff6b00'], t, { r0: 300, line: '#fff' }); const s = .5 + .9 * eOut(k); star(540, 1200, 700 * s, 400 * s, 16, '#ff5a1f', .1 + k); star(540, 1200, 560 * s, 330 * s, 14, '#ffd43b', -k); star(540, 1200, 360 * s, 220 * s, 12, '#fff', k); }
      else if (t < TEND) { const u = P(t, TFLY, TEND), pos = q => [540 + Math.sin(q * 15) * 330 * (1 - q * .5), 1150 - Math.cos(q * 11) * 330 * (1 - q * .6)]; ship(t, { deck: 1560, lines: .8 }); for (let i = 14; i > 0; i--) { const q = u - i * .022; if (q < 0) continue; const [x, y] = pos(q), r = 44 * (1 - i / 17); el(x, y, r + 7, r + 7, INK); } for (let i = 14; i > 0; i--) { const q = u - i * .022; if (q < 0) continue; const [x, y] = pos(q), r = 44 * (1 - i / 17); el(x, y, r, r, '#fff'); } const [x, y] = pos(u); c.translate(x, y); c.rotate(u * 20); c.scale(.62, .62); lit(() => bodyA('dizzy', t, lerp(.5, 0, u), null, { wind: 1, tag: '-25 %' })); }
      else { const u = P(t, TEND, TEND + .3); ship(t, { deck: 1560, lines: .3 }); el(540, 1786, 250, 32, 'rgba(50,15,40,.4)'); c.save(); c.translate(540, 1772 - .9 * 720); const s = .9 * (1 + .12 * (1 - eBack(u))); c.scale(s * (1 + .12 * (1 - u)), s * (1 - .12 * (1 - u))); lit(() => bodyA('dizzy', t, 0, 40, { wob: 1, tag: '-25 %', tilt: .1 + Math.sin(t * 3) * .03 })); c.restore(); if (u < 1) puffs(540, 1700, u, 9, 80); }
    }
    c.restore(); vignette(); c = ctx;
    if (t >= TPOP) { const f = 1 - P(t, TPOP, TPOP + .12); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); } }
    if (t >= TEND) E.stamp(t, TEND + .1, 'COSTABA 40 €', 540, 325, { col: '#ffd43b', fg: '#1d2340', size: 80, rot: -.05 });
}
