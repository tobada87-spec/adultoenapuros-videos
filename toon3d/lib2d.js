const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const W = 1080, H = 1920, FPS = 30;
const HANDLE = ''; // pon aquí tu @ para que salga como marca de agua, p. ej. '@tucuenta'
const FONT = '"Segoe UI","Segoe UI Emoji",system-ui,sans-serif';
const GOLD = ['#ffe08a', '#f0b429', '#c98a12'];

// ---------- utilidades ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const P = (t, a, b) => clamp((t - a) / (b - a));
const eOut = x => 1 - Math.pow(1 - x, 3);
const eIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eBack = x => { const c1 = 1.70158, c3 = c1 + 1; return x <= 0 ? 0 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

function text(s, x, y, size, color = '#fff', { weight = 800, align = 'center', alpha = 1, scale = 1, glow = 0, stroke = 0 } = {}) {
  if (alpha <= 0.001 || scale <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (stroke) { ctx.lineWidth = stroke; ctx.strokeStyle = '#000a'; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); }
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
}
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function pill(s, x, y, size, bg, fg, alpha = 1, scale = 1) {
  if (alpha <= 0 || scale <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.font = `900 ${size}px ${FONT}`;
  const w = ctx.measureText(s).width + size * 1.3, h = size * 1.75;
  ctx.shadowColor = '#0008'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  ctx.fillStyle = bg; rrect(-w / 2, -h / 2, w, h, 18); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 3);
  ctx.restore();
}

// ---------- pseudo 3D (isométrico) ----------
const CX = Math.cos(Math.PI / 6), SY = Math.sin(Math.PI / 6);
function iso(x, y, u, v, z) { return [x + (u - v) * CX, y + (u + v) * SY - z]; }
function poly(pts, fill) { ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
// caja / prisma con la parte de arriba más estrecha (inset). (x,y) = esquina trasera del suelo.
function prism(x, y, L, D, Hh, inset, [top, left, right], { shine = -1, edge = null } = {}) {
  const p = (u, v, z) => iso(x, y, u, v, z), i = inset;
  const tA = p(i, i, Hh), tB = p(L - i, i, Hh), tC = p(L - i, D - i, Hh), tD = p(i, D - i, Hh);
  const bB = p(L, 0, 0), bC = p(L, D, 0), bD = p(0, D, 0);
  poly([bD, bC, tC, tD], left);   // cara frontal-izquierda (v = D)
  poly([bC, bB, tB, tC], right);  // cara frontal-derecha (u = L)
  poly([tA, tB, tC, tD], top);
  if (shine >= 0) { // brillo que recorre la parte superior
    ctx.save(); ctx.beginPath(); [tA, tB, tC, tD].forEach(([a, b], k) => k ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.clip();
    const sx = lerp(tD[0] - 200, tB[0] + 200, shine);
    const g = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, '#fff0'); g.addColorStop(.5, '#fffc'); g.addColorStop(1, '#fff0');
    ctx.fillStyle = g; ctx.fillRect(sx - 80, tB[1] - 200, 160, 500); ctx.restore();
  }
  if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = 2; ctx.beginPath(); [tA, tB, tC, tD, tA].forEach(([a, b], k) => k ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); }
}
function shadow(x, y, rx, ry, a = 0.45) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// lingote centrado en (x,y) (centro del suelo)
function ingot(x, y, s, shine = -1) {
  const L = 230 * s, D = 115 * s, Hh = 62 * s;
  const ox = x - (L - D) * CX / 2, oy = y - (L + D) * SY / 2;
  prism(ox, oy, L, D, Hh, 18 * s, GOLD, { shine });
  ctx.save(); const [tx, ty] = iso(ox, oy, L / 2, D / 2, Hh); ctx.globalAlpha *= .55;
  text('999.9', tx, ty, 26 * s, '#a9740c', { weight: 900, scale: 1 }); ctx.restore();
}
function cube(x, y, s, col, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha;
  const L = s, ox = x - 0, oy = y - L * SY;
  prism(ox, oy, L, L, L, 0, [shade(col, 1.15), shade(col, .85), shade(col, .65)]);
  ctx.restore();
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  r = clamp(Math.round(r * k), 0, 255); g = clamp(Math.round(g * k), 0, 255); b = clamp(Math.round(b * k), 0, 255);
  return `rgb(${r},${g},${b})`;
}
// edificio (empresa)
function building(x, y, s, col, { grey = 0, tilt = 0, cracks = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.translate(-x, -y);
  const c = grey > 0 ? mix(col, '#555a66', grey) : col;
  const L = 200 * s, D = 200 * s, Hh = 430 * s;
  const ox = x - (L - D) * CX / 2, oy = y - (L + D) * SY / 2;
  prism(ox, oy, L, D, Hh, 0, [shade(c, 1.2), shade(c, .9), shade(c, .68)]);
  // ventanas
  for (let r = 0; r < 8; r++) for (let k = 0; k < 3; k++) {
    const lit = ((r * 7 + k * 3) % 5) !== 0 && grey < .5;
    const wc = lit ? '#ffe9a8' : '#1c2030';
    const z = 40 * s + r * 48 * s, u = 30 * s + k * 55 * s;
    poly([iso(ox, oy, u, D, z), iso(ox, oy, u + 32 * s, D, z), iso(ox, oy, u + 32 * s, D, z + 28 * s), iso(ox, oy, u, D, z + 28 * s)], wc);
    poly([iso(ox, oy, L, D - u, z), iso(ox, oy, L, D - u - 32 * s, z), iso(ox, oy, L, D - u - 32 * s, z + 28 * s), iso(ox, oy, L, D - u, z + 28 * s)], lit ? shade('#ffe9a8', .8) : '#151824');
  }
  if (cracks > 0) {
    ctx.strokeStyle = `rgba(20,20,25,${cracks})`; ctx.lineWidth = 6 * s; ctx.lineJoin = 'round';
    const [ax, ay] = iso(ox, oy, L * .5, D, Hh * .95);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + 20 * s, ay + 90 * s); ctx.lineTo(ax - 15 * s, ay + 170 * s); ctx.lineTo(ax + 25 * s, ay + 280 * s); ctx.stroke();
  }
  ctx.restore();
}
function mix(a, b, k) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (n, sh) => (n >> sh) & 255;
  const m = sh => Math.round(lerp(ch(pa, sh), ch(pb, sh), k));
  return '#' + [16, 8, 0].map(sh => m(sh).toString(16).padStart(2, '0')).join('');
}
// personaje low-poly
function person(x, y, s, { shirt = '#3d7bff', pants = '#2a2f45', skin = '#f1c7a3', hair = '#3a2618', t = 0, wave = 0 } = {}) {
  const b = Math.sin(t * 2.2) * 3 * s; y += 0;
  shadow(x, y, 75 * s, 18 * s);
  const leg = (dx, c) => { ctx.fillStyle = c; rrect(x + dx - 15 * s, y - 120 * s, 30 * s, 120 * s, 12 * s); ctx.fill(); };
  leg(-20 * s, shade(pants, 1.1)); leg(20 * s, shade(pants, .8));
  const g = ctx.createLinearGradient(x - 55 * s, 0, x + 55 * s, 0); g.addColorStop(0, shade(shirt, 1.2)); g.addColorStop(1, shade(shirt, .7));
  ctx.fillStyle = shade(shirt, .75); rrect(x - 72 * s, y - 245 * s + b, 26 * s, 120 * s, 13 * s); ctx.fill();
  ctx.save(); ctx.translate(x + 60 * s, y - 240 * s + b); ctx.rotate(-wave * 2.4);
  ctx.fillStyle = shade(shirt, .6); rrect(-13 * s, 0, 26 * s, 120 * s, 13 * s); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, 125 * s, 14 * s, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.fillStyle = g; rrect(x - 50 * s, y - 250 * s + b, 100 * s, 140 * s, 26 * s); ctx.fill();
  const hg = ctx.createRadialGradient(x - 14 * s, y - 310 * s + b, 5 * s, x, y - 295 * s + b, 52 * s);
  hg.addColorStop(0, shade(skin, 1.12)); hg.addColorStop(1, shade(skin, .78));
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(x, y - 298 * s + b, 46 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(x, y - 306 * s + b, 47 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill();
  const blink = (Math.floor(t * 10) % 37) === 0 ? .2 : 1;
  ctx.fillStyle = '#1b1b22';
  ctx.save(); ctx.translate(0, y - 295 * s + b); ctx.scale(1, blink);
  ctx.beginPath(); ctx.arc(x - 15 * s, 0, 5.5 * s, 0, Math.PI * 2); ctx.arc(x + 15 * s, 0, 5.5 * s, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function coinStack(x, y, n, s, k = 1) {
  for (let i = 0; i < n; i++) {
    const kk = clamp(k * n - i); if (kk <= 0) continue;
    const yy = y - i * 16 * s - (1 - eOut(kk)) * 140 * s;
    ctx.save(); ctx.globalAlpha *= kk;
    ctx.fillStyle = GOLD[2]; ctx.beginPath(); ctx.ellipse(x, yy + 8 * s, 52 * s, 22 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 52 * s, yy, 104 * s, 8 * s);
    ctx.fillStyle = GOLD[0]; ctx.beginPath(); ctx.ellipse(x, yy, 52 * s, 22 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = GOLD[1]; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.ellipse(x, yy, 38 * s, 15 * s, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
}
function pedestal(x, y, s, col) {
  const L = 230 * s, D = 230 * s, Hh = 70 * s;
  prism(x - (L - D) * CX / 2, y - (L + D) * SY / 2, L, D, Hh, 0, [shade(col, 1.15), shade(col, .8), shade(col, .6)]);
  return y - Hh;
}
function glassPanel(x, y, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = '#0009'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
  ctx.fillStyle = 'rgba(14,18,32,0.82)'; rrect(x, y, w, h, 28); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
// cesta (ETF): caja abierta
function crate(x, y, s, fillK, t, redIdx = -1, redK = 0) {
  const L = 330 * s, D = 330 * s, Hh = 150 * s;
  const ox = x - (L - D) * CX / 2, oy = y - (L + D) * SY / 2;
  const p = (u, v, z) => iso(ox, oy, u, v, z);
  // interior trasero
  poly([p(0, 0, 0), p(L, 0, 0), p(L, 0, Hh), p(0, 0, Hh)], '#5b3b1e');
  poly([p(0, 0, 0), p(0, D, 0), p(0, D, Hh), p(0, 0, Hh)], '#4a2f17');
  poly([p(0, 0, 0), p(L, 0, 0), p(L, D, 0), p(0, D, 0)], '#3a2512');
  // contenido: cubitos de colores
  const cols = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b', '#20c997', '#748ffc'];
  const N = 36, cs = 54 * s; let idx = 0;
  for (let layer = 0; layer < 2; layer++) for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) {
    if (idx >= N) break;
    const k = clamp(fillK * N - idx);
    if (k > 0) {
      const u = 14 * s + a * 62 * s, v = 14 * s + b * 62 * s, z = layer * 56 * s + (1 - eOut(k)) * 700 * s;
      let col = cols[(idx * 5 + layer) % cols.length], alpha = 1;
      if (idx === redIdx) { col = mix(col, '#e03131', clamp(redK * 3)); alpha = 1 - clamp((redK - .45) * 2); }
      if (alpha > 0) { const [cx2, cy2] = p(u, v, z); ctx.save(); ctx.globalAlpha *= alpha; prism(cx2, cy2, cs, cs, cs, 0, [shade(col, 1.15), shade(col, .85), shade(col, .62)]); ctx.restore(); }
    }
    idx++;
  }
  // caras frontales con listones
  poly([p(0, D, 0), p(L, D, 0), p(L, D, Hh), p(0, D, Hh)], '#a8692c');
  poly([p(L, D, 0), p(L, 0, 0), p(L, 0, Hh), p(L, D, Hh)], '#86521f');
  ctx.strokeStyle = '#6b3f15'; ctx.lineWidth = 4 * s;
  for (let k = 1; k < 3; k++) {
    const z = Hh * k / 3;
    ctx.beginPath(); ctx.moveTo(...p(0, D, z)); ctx.lineTo(...p(L, D, z)); ctx.lineTo(...p(L, 0, z)); ctx.stroke();
  }
  const [lx, ly] = p(L * .5, D, Hh * .5);
  text('ETF', lx, ly + 4 * s, 64 * s, '#ffe7c2', { weight: 900, alpha: .95 });
}


// ---------- mundo dibujado: fondos ----------
let THEMES = [
  ['#151a33', '#0b0d18', '#6b7cff'], // gancho
  ['#2a1d08', '#100b04', '#ffb02e'], // oro
  ['#0d1f33', '#060d18', '#4dabf7'], // acciones
  ['#0c2a22', '#05120e', '#20c997'], // ETF
  ['#25123a', '#0d0716', '#b07cff'], // riesgo
  ['#0f2630', '#060f14', '#3bc9db'], // seguridad
  ['#2a1a08', '#0f0904', '#ffb02e'], // cierre
];
let WALLS = [
  ['#33407a', '#161c3a'], // salón
  ['#6b4a26', '#2a1a0b'], // joyería
  ['#3f86b8', '#173a5c'], // calle (cielo)
  ['#2a6b58', '#0f3128'], // súper
  ['#4a2d7a', '#1c1033'], // riesgo
  ['#2a6474', '#102a33'], // seguridad
  ['#33407a', '#161c3a'], // salón
];
const FLOOR_Y = 1400;
let DECOR = { 0: 'sofa', 6: 'sofa', 4: 'plants', 5: 'plants' };
function classroom(t) { ctx.fillStyle = '#5a3a1a'; rrect(110, 560, 860, 470, 18); ctx.fill(); ctx.fillStyle = '#1f4d3a'; rrect(130, 580, 820, 430, 10); ctx.fill(); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(150, 1030, 780, 18); }
function office(t) { ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < 4; k++) { rrect(90 + k * 240, 600, 180, 240, 12); ctx.fill(); } }
function background(t, th, i = 0) {
  const [w1, w2] = WALLS[i] || WALLS[0];
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR_Y); g.addColorStop(0, w2); g.addColorStop(1, w1);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, FLOOR_Y);
  const fg = ctx.createLinearGradient(0, FLOOR_Y, 0, H); fg.addColorStop(0, shade(w1, .7)); fg.addColorStop(1, shade(w2, .55));
  ctx.fillStyle = fg; ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.fillStyle = shade(w1, .5); ctx.fillRect(0, FLOOR_Y - 12, W, 12);
  ctx.strokeStyle = 'rgba(0,0,0,0.13)'; ctx.lineWidth = 3;
  for (let k = 1; k < 7; k++) { const y = FLOOR_Y + k * k * 11; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const sg = ctx.createRadialGradient(540, 1050, 0, 540, 1050, 820); sg.addColorStop(0, 'rgba(255,255,255,0.12)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff';
  for (let k = 0; k < 30; k++) {
    const x = (k * 211.7 + Math.sin(t * .3 + k) * 30) % W, y = (FLOOR_Y - ((t * (10 + k % 7 * 4) + k * 263) % FLOOR_Y));
    ctx.globalAlpha = .04 + (k % 4) * .02; ctx.beginPath(); ctx.arc(x, y, 1.5 + k % 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // decorado fijo de cada escena
  const dec = DECOR[i];
  if (dec === 'sofa') { sofa(540, FLOOR_Y - 8, 860); lamp(990, FLOOR_Y); }
  if (dec === 'plants') { plant(110, FLOOR_Y + 10, 1.1, 1); plant(975, FLOOR_Y + 10, .9, 1); }
  if (dec === 'class') classroom(t);
  if (dec === 'office') office(t);
}
function vignette() {
  const g = ctx.createRadialGradient(540, 960, 520, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function sofa(x, y, w) {
  ctx.fillStyle = '#3c4a80'; rrect(x - w / 2, y - 300, w, 210, 50); ctx.fill();
  ctx.fillStyle = '#46559a'; rrect(x - w / 2 + 40, y - 150, w - 80, 110, 30); ctx.fill();
  ctx.fillStyle = '#35427a'; rrect(x - w / 2 - 20, y - 220, 90, 200, 40); ctx.fill(); rrect(x + w / 2 - 70, y - 220, 90, 200, 40); ctx.fill();
  ctx.fillStyle = '#ffb02e'; rrect(x - w / 2 + 90, y - 260, 130, 100, 30); ctx.fill();
}
function lamp(x, y) {
  ctx.strokeStyle = '#1c2036'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 520); ctx.stroke();
  poly([[x - 70, y - 520], [x + 70, y - 520], [x + 45, y - 630], [x - 45, y - 630]], '#ffe8a3');
  const gl = ctx.createRadialGradient(x, y - 560, 0, x, y - 560, 260); gl.addColorStop(0, 'rgba(255,220,140,.25)'); gl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gl; ctx.fillRect(x - 260, y - 820, 520, 520);
}
function plant(x, y, s, grow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (grow > 0) {
    ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(0, -90 - 200 * grow); ctx.stroke();
    [[-1, .35], [1, .55], [-1, .75], [1, .95]].forEach(([side, f]) => {
      const k = clamp((grow - f + .3) / .3); if (k <= 0) return;
      ctx.save(); ctx.translate(0, -90 - 200 * f * grow); ctx.rotate(side * .9); ctx.scale(k, k);
      ell(side * 0, -38, 24, 44, '#40c057'); ctx.restore();
    });
  }
  poly([[-60, -100], [60, -100], [45, 0], [-45, 0]], '#c2603a'); ctx.fillStyle = '#a84e2c'; ctx.fillRect(-66, -110, 132, 24);
  ctx.restore();
}

// ---------- personajes ----------
const CAST = {
  alex: { skin: '#f2b98f', hair: '#3a2618', style: 'spiky', top: '#ff6b6b', pants: '#34406b', shoes: '#f1f3f5', strings: true },
  lucia: { skin: '#e3a07a', hair: '#8a3b1b', style: 'long', top: '#20c997', pants: '#2b2f45', shoes: '#ff922b', glasses: true },
  joyero: { skin: '#f0c4a0', hair: '#cfd3da', style: 'bald', top: '#5c6a8a', pants: '#2b2f45', shoes: '#3a2a20', glasses: true, mustache: true, tie: '#e03131' },
  lola: { skin: '#c98a63', hair: '#2b1b14', style: 'chef', top: '#f8f9fa', pants: '#3d3d4d', shoes: '#333333', apron: '#ff8fab' },
  c1: { skin: '#f5c9a6', hair: '#e8b04a', style: 'short', top: '#748ffc', pants: '#2b2f45', shoes: '#fff' },
  c2: { skin: '#8d5a3b', hair: '#1f140f', style: 'bun', top: '#ffd43b', pants: '#3d3d4d', shoes: '#e03131' },
  c3: { skin: '#f0b48f', hair: '#c0532b', style: 'short', top: '#cc5de8', glasses: true, pants: '#34406b', shoes: '#333' },
};
const SPIKY = [[-88, -10], [-96, -55], [-118, -85], [-70, -110], [-80, -152], [-28, -130], [-8, -170], [24, -128], [64, -160], [68, -110], [114, -96], [88, -62], [94, -10], [74, -40], [52, -62], [36, -44], [14, -70], [-10, -46], [-34, -70], [-56, -46], [-74, -60]];
function ell(x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
const SH = { x: 82, y: -372, L1: 100, L2: 92 };
function armPts(side, a, b) {
  const sx = side * SH.x, sy = SH.y, ex = sx + side * Math.sin(a) * SH.L1, ey = sy + Math.cos(a) * SH.L1, a2 = a + b;
  return [sx, sy, ex, ey, ex + side * Math.sin(a2) * SH.L2, ey + Math.cos(a2) * SH.L2];
}
const charBob = (t, x, o) => (o.still ? 0 : Math.sin(t * 2.4 + x * .01) * 4) - (o.jump || 0) * 60;
function handPos(x, y, s, side, a, b, t = 0, o = {}) { const p = armPts(side, a, b); return [x + p[4] * s, y + (p[5] + charBob(t, x, o)) * s]; }
function drop(x, y, sz, col = '#4dabf7') {
  ctx.beginPath(); ctx.moveTo(x, y - sz * 1.7);
  ctx.bezierCurveTo(x + sz * .4, y - sz * .9, x + sz, y - sz * .3, x + sz, y + sz * .2);
  ctx.arc(x, y + sz * .2, sz, 0, Math.PI);
  ctx.bezierCurveTo(x - sz, y - sz * .3, x - sz * .4, y - sz * .9, x, y - sz * 1.7);
  ctx.fillStyle = col; ctx.fill();
  ell(x - sz * .35, y, sz * .22, sz * .32, 'rgba(255,255,255,.6)');
}
function arm(c, side, a, b, hold) {
  const [sx, sy, ex, ey, hx, hy] = armPts(side, a, b);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = shade(c.top, .72); ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = c.top; ctx.lineWidth = 37; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
  ell(hx, hy, 24, 24, c.skin);
  if (hold) { ctx.save(); ctx.translate(hx, hy); hold(); ctx.restore(); }
}
// cabeza centrada en (0,0): r ≈ 90×102
function head(c, o, t, seed = 0) {
  const f = o.face || 'smile';
  ell(-88, 8, 20, 28, c.skin); ell(88, 8, 20, 28, c.skin);
  const hg = ctx.createRadialGradient(-25, -30, 10, 0, 0, 125); hg.addColorStop(0, shade(c.skin, 1.08)); hg.addColorStop(1, shade(c.skin, .9));
  ell(0, 0, 90, 102, hg);
  ctx.fillStyle = c.hair;
  if (c.style === 'spiky') poly(SPIKY, c.hair);
  if (c.style === 'long') { ctx.beginPath(); ctx.ellipse(0, -35, 98, 78, 0, Math.PI, Math.PI * 2); ctx.fill(); ell(-28, -56, 72, 34, c.hair, -.35); ell(56, -44, 42, 30, c.hair, .4); }
  if (c.style === 'short') { ctx.beginPath(); ctx.ellipse(0, -38, 95, 72, 0, Math.PI, Math.PI * 2); ctx.fill(); ell(20, -60, 60, 28, c.hair, .2); }
  if (c.style === 'bun') { ctx.beginPath(); ctx.ellipse(0, -38, 95, 72, 0, Math.PI, Math.PI * 2); ctx.fill(); ell(0, -112, 38, 34, c.hair); }
  if (c.style === 'bald') { ell(-84, -6, 18, 40, c.hair); ell(84, -6, 18, 40, c.hair); ell(-30, -70, 28, 12, 'rgba(255,255,255,.35)', -.4); }
  if (c.style === 'chef') {
    ctx.beginPath(); ctx.ellipse(0, -40, 93, 66, 0, Math.PI, Math.PI * 2); ctx.fill();
    ell(-50, -130, 50, 46, '#fff'); ell(0, -155, 60, 56, '#fff'); ell(50, -130, 50, 46, '#fff');
    ctx.fillStyle = '#fff'; rrect(-80, -124, 160, 66, 16); ctx.fill();
    ctx.strokeStyle = '#dee2e6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-80, -72); ctx.lineTo(80, -72); ctx.stroke();
  }
  // cejas: [interior, exterior]
  const br = { smile: [-30, -30], grin: [-36, -34], worried: [-42, -26], shock: [-48, -44], sad: [-42, -28], neutral: [-30, -30] }[f] || [-30, -30];
  ctx.strokeStyle = c.style === 'bald' ? '#8a8f99' : '#2b1d1a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, br[0]); ctx.lineTo(-52, br[1]); ctx.moveTo(16, br[0]); ctx.lineTo(52, br[1]); ctx.stroke();
  // ojos
  const bl = ((t + seed * .37) % 3.7) < .12 ? .12 : 1, lk = (o.look || 0) * 7, lkY = (o.lookUp || 0) * -6;
  if (f === 'grin') {
    ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(-34, 16, 14, Math.PI * 1.15, Math.PI * 1.85); ctx.moveTo(34 + 14 * Math.cos(Math.PI * 1.15), 16 + 14 * Math.sin(Math.PI * 1.15)); ctx.arc(34, 16, 14, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  } else {
    const ey = f === 'shock' ? 1.25 : 1;
    ctx.save(); ctx.translate(0, 6); ctx.scale(1, bl);
    ell(-34 + lk, lkY, 12, 16 * ey, '#2b1d1a'); ell(34 + lk, lkY, 12, 16 * ey, '#2b1d1a');
    ell(-30 + lk, lkY - 5, 4.5, 5.5, '#fff'); ell(38 + lk, lkY - 5, 4.5, 5.5, '#fff');
    ctx.restore();
  }
  if (c.glasses) { ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-34, 6, 26, 0, Math.PI * 2); ctx.moveTo(60, 6); ctx.arc(34, 6, 26, 0, Math.PI * 2); ctx.moveTo(-8, 4); ctx.lineTo(8, 4); ctx.stroke(); }
  ell(-56, 42, 18, 10, 'rgba(255,110,110,.35)'); ell(56, 42, 18, 10, 'rgba(255,110,110,.35)');
  ctx.strokeStyle = shade(c.skin, .72); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 24, 9, .3, Math.PI - .3); ctx.stroke();
  if (c.mustache) { ell(-18, 44, 22, 10, c.hair, .2); ell(18, 44, 22, 10, c.hair, -.2); }
  // boca
  ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  const talk = o.talk ? Math.abs(Math.sin(t * 13 + seed)) * o.talk : 0;
  if (talk > .08) ell(0, 62, 15, 4 + 13 * talk, '#5a1f1f');
  else if (f === 'smile') { ctx.beginPath(); ctx.arc(0, 50, 20, .25 * Math.PI, .75 * Math.PI); ctx.stroke(); }
  else if (f === 'grin') { ctx.beginPath(); ctx.moveTo(-28, 54); ctx.quadraticCurveTo(0, 96, 28, 54); ctx.closePath(); ctx.fillStyle = '#5a1f1f'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-17, 54, 34, 8); }
  else if (f === 'worried') { ctx.beginPath(); ctx.moveTo(-22, 64); ctx.quadraticCurveTo(-11, 54, 0, 64); ctx.quadraticCurveTo(11, 74, 22, 64); ctx.stroke(); }
  else if (f === 'shock') ell(0, 66, 13, 19, '#5a1f1f');
  else if (f === 'sad') { ctx.beginPath(); ctx.arc(0, 82, 20, 1.25 * Math.PI, 1.75 * Math.PI); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-14, 62); ctx.lineTo(14, 62); ctx.stroke(); }
  if (o.sweat) drop(104, -46, 15);
  if (o.tear) { const k = (t * 1.4) % 1; ctx.save(); ctx.globalAlpha *= 1 - k; drop(-40, 34 + k * 70, 9); drop(40, 34 + ((k + .5) % 1) * 70, 9); ctx.restore(); }
}
// personaje de cuerpo entero: (x,y) = pies
function toon(who, x, y, s, o = {}) {
  const c = CAST[who], t = o.t || 0, alpha = o.alpha ?? 1;
  if (alpha <= 0.01) return;
  const bob = charBob(t, x, o);
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(s, s);
  shadow(0, 0, 115, 24, .35);
  const wk = o.walk ? Math.sin(o.walk) : 0, lL = Math.max(0, wk) * 24, lR = Math.max(0, -wk) * 24;
  ctx.fillStyle = c.pants; rrect(-60, -222 - lL, 48, 205, 22); ctx.fill(); rrect(12, -222 - lR, 48, 205, 22); ctx.fill();
  ell(-40, -18 - lL, 44, 21, c.shoes); ell(40, -18 - lR, 44, 21, c.shoes);
  ctx.translate(0, bob);
  if (c.style === 'long') { ctx.fillStyle = c.hair; rrect(-114, -640, 228, 300, 100); ctx.fill(); }
  const tg = ctx.createLinearGradient(-95, 0, 95, 0); tg.addColorStop(0, shade(c.top, 1.04)); tg.addColorStop(1, shade(c.top, .84));
  ctx.fillStyle = tg; rrect(-96, -410, 192, 222, 64); ctx.fill();
  if (c.apron) { ctx.fillStyle = c.apron; rrect(-62, -345, 124, 157, 26); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; rrect(-30, -300, 60, 40, 10); ctx.fill(); }
  if (c.tie) poly([[0, -395], [16, -370], [9, -300], [0, -286], [-9, -300], [-16, -370]], c.tie);
  ell(0, -403, 66, 24, shade(c.top, .78));
  if (c.strings) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, -392); ctx.lineTo(-26, -330); ctx.moveTo(22, -392); ctx.lineTo(26, -330); ctx.stroke(); }
  ctx.fillStyle = shade(c.skin, .85); ctx.fillRect(-22, -448, 44, 50);
  arm(c, -1, o.armL ?? .1, o.bendL ?? 0, o.holdL);
  arm(c, 1, o.armR ?? .1, o.bendR ?? 0, o.holdR);
  ctx.save(); ctx.translate(0, -530); ctx.rotate(o.tilt || 0); head(c, o, t, x); ctx.restore();
  if (o.front) o.front();
  ctx.restore();
}
// solo la cabeza (gente en un escaparate, etc.)
function toonHead(who, x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = CAST[who].top; rrect(-100, 90, 200, 160, 60); ctx.fill(); head(CAST[who], o, o.t || 0, x); ctx.restore(); }

// ---------- ayudas de animación ----------
const pop = (lt, t0) => eBack(P(lt, t0 - .12, t0 + .28));
function walkX(lt, t0, x0, x1, d) { const k = P(lt, t0, t0 + d); return [lerp(x0, x1, eOut(k)), k > 0 && k < .95 ? lt * 13 : 0]; }
// keys: [[t, a, b], ...] → postura del brazo con transiciones de 0,35 s
function pose(lt, keys) {
  let a = keys[0][1], b = keys[0][2];
  for (let i = 1; i < keys.length; i++) { const k = eIO(P(lt, keys[i][0], keys[i][0] + .35)); a = lerp(a, keys[i][1], k); b = lerp(b, keys[i][2], k); }
  return [a, b];
}
function pick(lt, list) { let v = list[0][1]; for (const [t0, x] of list) if (lt >= t0) v = x; return v; }
const HOLD = [.35, -1.9], DOWN = [.1, 0], REACH = [1.25, 0], WAVE = t => [2.7, .2 + .35 * Math.sin(t * 9)], SCRATCH = [2.5, 1.2], SHRUG = [1.05, 1.25], UP = [2.3, .45], POINT = [1.5, 0];

// ---------- objetos ----------
function goldBar(x, y, w) {
  const h = w * .42;
  ctx.save(); ctx.translate(x, y);
  poly([[-w / 2, h / 2], [w / 2, h / 2], [w / 2 - w * .12, -h * .05], [-w / 2 + w * .12, -h * .05]], '#e9a91c');
  poly([[-w / 2 + w * .12, -h * .05], [w / 2 - w * .12, -h * .05], [w / 2 - w * .22, -h / 2], [-w / 2 + w * .22, -h / 2]], '#ffe08a');
  ctx.strokeStyle = '#a86f08'; ctx.lineWidth = Math.max(2, w * .025); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(w / 2 - w * .12, -h * .05); ctx.lineTo(w / 2 - w * .22, -h / 2); ctx.lineTo(-w / 2 + w * .22, -h / 2); ctx.lineTo(-w / 2 + w * .12, -h * .05); ctx.closePath(); ctx.stroke();
  text('999', 0, h * .24, w * .16, '#a86f08', { weight: 900 });
  ctx.restore();
}
function coin(x, y, r) {
  ell(x, y + r * .12, r, r, '#c98a12'); ell(x, y, r, r, '#ffd43b');
  ctx.strokeStyle = '#e09b0b'; ctx.lineWidth = r * .12; ctx.beginPath(); ctx.arc(x, y, r * .72, 0, Math.PI * 2); ctx.stroke();
  text('€', x, y + r * .05, r * 1.0, '#b8790a', { weight: 900 });
}
function bills(x, y, w) {
  ctx.save(); ctx.translate(x, y);
  for (let i = 2; i >= 0; i--) {
    ctx.save(); ctx.rotate((i - 1) * .14);
    ctx.fillStyle = i ? '#5fae6b' : '#7bd389'; rrect(-w / 2, -w * .26, w, w * .52, 10); ctx.fill();
    ctx.strokeStyle = '#2f7a3b'; ctx.lineWidth = 4; rrect(-w / 2 + 8, -w * .26 + 8, w - 16, w * .52 - 16, 8); ctx.stroke(); ctx.restore();
  }
  text('€', 0, 3, w * .3, '#2f7a3b', { weight: 900 });
  ctx.restore();
}
function bubble(x, y, w, h, k, tx, ty, inner, kind = 'think') {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.shadowColor = '#0007'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; ctx.fillStyle = '#fff';
  rrect(-w / 2, -h / 2, w, h, Math.min(60, h * .35)); ctx.fill();
  if (kind === 'think') [[.45, 20], [.8, 12]].forEach(([f, r]) => { ctx.beginPath(); ctx.arc(lerp(0, tx, f), lerp(h / 2, ty, f), r, 0, Math.PI * 2); ctx.fill(); });
  else { ctx.beginPath(); ctx.moveTo(tx * .25 - 32, h / 2 - 4); ctx.lineTo(tx, ty); ctx.lineTo(tx * .25 + 32, h / 2 - 4); ctx.closePath(); ctx.fill(); }
  ctx.shadowColor = 'transparent';
  if (inner) inner();
  ctx.restore();
}
function miniShop(x, y, w) {
  const h = w * .8; ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#f3d9b1'; rrect(-w / 2, -h / 2, w, h, 10); ctx.fill();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#ff8fab'; ctx.fillRect(-w / 2 + i * w / 5, -h / 2, w / 5, h * .24); }
  ctx.fillStyle = '#9fd3e8'; ctx.fillRect(-w * .38, -h * .1, w * .34, h * .3);
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(w * .08, -h * .08, w * .28, h * .58);
  ctx.restore();
}
const PROD = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b', '#20c997', '#748ffc'];
function prodBox(px, py, sz, c) {
  ctx.fillStyle = c; rrect(px - sz / 2, py - sz / 2, sz, sz, sz * .15); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz * .24);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px - sz * .12, py, sz * .24, sz * .5);
}
function basket(x, y, w, fillK, greyIdx = -1, greyK = 0) {
  const h = w * .55;
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = w * .05; ctx.beginPath(); ctx.ellipse(0, -h * .45, w * .36, h * .8, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ell(0, -h * .45, w * .5, h * .16, '#5b3b1e');
  const N = 15;
  for (let i = 0; i < N; i++) {
    const k = clamp(fillK * N - i); if (k <= 0) continue;
    const col = i % 5, row = Math.floor(i / 5);
    const px = (col - 2) * w * .17 + (row % 2) * w * .05, py = -h * .5 - row * w * .085 - (1 - eOut(k)) * 520;
    let c = PROD[(i * 3) % PROD.length], a = 1;
    if (i === greyIdx) { c = mix(c, '#6c717d', clamp(greyK * 4)); a = 1 - clamp((greyK - .3) * 6); }
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha *= a; prodBox(px, py, w * .15, c); ctx.restore();
  }
  ctx.beginPath(); ctx.moveTo(-w / 2, -h * .45); ctx.lineTo(w / 2, -h * .45); ctx.lineTo(w * .4, h * .45); ctx.lineTo(-w * .4, h * .45); ctx.closePath();
  ctx.fillStyle = '#c98a3e'; ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = '#a86d2c'; ctx.lineWidth = w * .02;
  for (let k = -10; k < 10; k++) { ctx.beginPath(); ctx.moveTo(k * w * .09, -h); ctx.lineTo(k * w * .09 + h, h); ctx.moveTo(k * w * .09, -h); ctx.lineTo(k * w * .09 - h, h); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = '#8a5a2b'; rrect(-w * .53, -h * .52, w * 1.06, h * .13, h * .06); ctx.fill();
  ctx.fillStyle = '#fff'; rrect(-w * .19, -h * .06, w * .38, h * .34, 10); ctx.fill();
  text('ETF', 0, h * .11, w * .14, '#0e2c24', { weight: 900 });
  ctx.restore();
}
function phoneItem(w, tap = 0) {
  const h = w * 1.9;
  ctx.fillStyle = '#1b1e2b'; rrect(-w / 2, -h / 2, w, h, w * .16); ctx.fill();
  ctx.fillStyle = '#f1f3f5'; rrect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, w * .1); ctx.fill();
  ctx.strokeStyle = '#20c997'; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath();
  [[-.35, .02], [-.15, -.06], [.05, 0], [.2, -.14], [.35, -.2]].forEach(([a, b], i) => { const X = a * w, Y = -h * .2 + b * h; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  ctx.fillStyle = '#2f9e44'; rrect(-w * .38, h * .04, w * .76, h * .15, 10); ctx.fill(); text('COMPRAR', 0, h * .115, w * .15, '#fff', { weight: 900 });
  ctx.fillStyle = '#e03131'; rrect(-w * .38, h * .25, w * .76, h * .15, 10); ctx.fill(); text('VENDER', 0, h * .325, w * .15, '#fff', { weight: 900 });
  if (tap > 0 && tap < 1) { ctx.strokeStyle = `rgba(47,158,68,${1 - tap})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, h * .115, 20 + tap * 50, 0, Math.PI * 2); ctx.stroke(); }
}
function safeBox(x, y, s, label) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5f6b7a'; rrect(-90, -90, 180, 180, 16); ctx.fill();
  ctx.fillStyle = '#4a5563'; rrect(-72, -72, 144, 144, 10); ctx.fill();
  ell(0, 0, 36, 36, '#c5ccd6'); ctx.strokeStyle = '#4a5563'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, -22); ctx.stroke();
  if (label) text(label, 0, -125, 44, '#fff', { weight: 900, stroke: 9 });
  ctx.restore();
}
function cloudShape(x, y, s, c) { ctx.fillStyle = c; [[-70, 10, 60], [0, -22, 82], [78, 10, 62], [0, 32, 70]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill(); }); }
function stormBack(k, t) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
  ctx.fillStyle = 'rgba(8,12,28,.6)'; ctx.fillRect(0, 0, W, H);
  if ((t * 1.3) % 2.2 < .07) { ctx.fillStyle = 'rgba(220,230,255,.22)'; ctx.fillRect(0, 0, W, H); }
  [[260, 590, 1.1], [600, 545, 1.35], [880, 600, 1]].forEach(([x, y, s]) => cloudShape(x, y, s, '#4f5874'));
  ctx.restore();
}
function rain(k, t) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k * .8; ctx.strokeStyle = '#a5c8ff'; ctx.lineWidth = 4;
  for (let i = 0; i < 70; i++) { const x = (i * 157.3) % W, y = ((t * 950 + i * 263) % 1150) + 620; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); ctx.stroke(); }
  ctx.restore();
}
function umbrella() {
  ctx.strokeStyle = '#333'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -210); ctx.stroke();
  ctx.beginPath(); ctx.arc(-14, 30, 14, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = '#4dabf7'; ctx.beginPath(); ctx.moveTo(-180, -200); ctx.quadraticCurveTo(0, -380, 180, -200);
  for (let i = 3; i >= 0; i--) ctx.quadraticCurveTo(-180 + (i + .5) * 90, -230, -180 + i * 90, -200);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(-90, -205); ctx.quadraticCurveTo(-60, -330, 0, -345); ctx.quadraticCurveTo(-30, -300, -30, -205); ctx.fill();
}
function piggy(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [-55, -15, 25, 60].forEach(dx => { ctx.fillStyle = '#ff6b8f'; rrect(dx - 13, 40, 26, 40, 9); ctx.fill(); });
  ell(0, 0, 96, 72, '#ff8fab'); ell(90, -4, 26, 22, '#ff6b8f'); ell(83, -6, 4, 6, '#7a2b40'); ell(98, -6, 4, 6, '#7a2b40');
  ell(38, -26, 8, 10, '#2b1d1a'); poly([[-28, -60], [-6, -96], [8, -60]], '#ff6b8f');
  ctx.fillStyle = '#7a2b40'; rrect(-28, -74, 56, 10, 5); ctx.fill();
  ctx.strokeStyle = '#ff6b8f'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(-108, -10, 14, 0, Math.PI * 1.5); ctx.stroke();
  ctx.restore();
}
function doc(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#fff8e6'; rrect(-70, -90, 140, 180, 10); ctx.fill(); ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#c9b48a'; for (let i = 0; i < 4; i++) ctx.fillRect(-48, -60 + i * 26, 96 - (i % 2) * 30, 8);
  ell(30, 52, 24, 24, '#e03131'); text('★', 30, 53, 26, '#fff', { weight: 900 });
  ctx.restore();
}
function snail(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#c9a27a'; rrect(-70, -20, 150, 30, 15); ctx.fill();
  ctx.strokeStyle = '#c9a27a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(62, -16); ctx.lineTo(70, -50); ctx.moveTo(74, -16); ctx.lineTo(88, -46); ctx.stroke();
  ell(70, -52, 6, 6, '#2b1d1a'); ell(88, -48, 6, 6, '#2b1d1a');
  ell(-10, -46, 52, 48, '#e8875a'); ctx.strokeStyle = '#b85a33'; ctx.lineWidth = 6; ctx.beginPath();
  for (let a = 0; a < 12; a += .2) { const r = 44 - a * 3.4; const px = -10 + Math.cos(a) * r, py = -46 + Math.sin(a) * r; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
  ctx.restore();
}
function bakery(x, y, w, h, closedK, inWindow) {
  ctx.fillStyle = '#f3d9b1'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(160,110,60,.18)'; ctx.lineWidth = 3;
  for (let r = 0; r < h / 40; r++) { ctx.beginPath(); ctx.moveTo(x, y + r * 40); ctx.lineTo(x + w, y + r * 40); ctx.stroke(); }
  ctx.fillStyle = '#7a4a2a'; rrect(x + 26, y + 22, w - 52, 92, 16); ctx.fill();
  text('PANADERÍA LOLA', x + w / 2, y + 68, 44, '#ffe8cc', { weight: 900 });
  const aw = y + 135;
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#ff8fab'; const sx = x + i * w / 8; ctx.beginPath(); ctx.moveTo(sx, aw); ctx.lineTo(sx + w / 8, aw); ctx.lineTo(sx + w / 8, aw + 60); ctx.arc(sx + w / 16, aw + 60, w / 16, 0, Math.PI); ctx.closePath(); ctx.fill(); }
  const wx = x + 34, wy = aw + 120, ww = w - 68, wh = 250;
  ctx.fillStyle = '#7a4a2a'; rrect(wx - 12, wy - 12, ww + 24, wh + 24, 14); ctx.fill();
  ctx.fillStyle = '#bfe3f2'; ctx.fillRect(wx, wy, ww, wh);
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); if (inWindow) inWindow(wx, wy, ww, wh);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(wx + 40, wy); ctx.lineTo(wx + 110, wy); ctx.lineTo(wx + 30, wy + wh); ctx.lineTo(wx - 40, wy + wh); ctx.fill();
  ctx.restore();
  if (closedK > 0) {
    const sy = aw + 70, sh = (y + h - sy) * eOut(closedK);
    ctx.fillStyle = '#8d939e'; ctx.fillRect(x + 10, sy, w - 20, sh);
    ctx.strokeStyle = '#6c717d'; ctx.lineWidth = 4;
    for (let yy = sy + 22; yy < sy + sh; yy += 26) { ctx.beginPath(); ctx.moveTo(x + 10, yy); ctx.lineTo(x + w - 10, yy); ctx.stroke(); }
    const ck = P(closedK, .8, 1);
    if (ck > 0) { ctx.save(); ctx.translate(x + w / 2 - 90, sy + 70); ctx.rotate(-.06); ctx.scale(eBack(ck), eBack(ck)); ctx.fillStyle = '#e03131'; rrect(-140, -44, 280, 88, 12); ctx.fill(); text('CERRADO', 0, 3, 52, '#fff', { weight: 900 }); ctx.restore(); }
  }
}
function cake(cut = 0) { // centrada en (0,0); cut = 1 → falta un trozo a la derecha
  ell(0, 42, 150, 30, '#dee2e6');
  const r = cut > 0 ? 62 : 130;
  ctx.save(); ctx.beginPath(); ctx.rect(-200, -120, 200 + r, 240); ctx.clip();
  ctx.fillStyle = '#f7c59f'; rrect(-120, -40, 240, 80, 14); ctx.fill();
  ctx.fillStyle = '#ff8fab'; ctx.fillRect(-120, -4, 240, 14);
  ell(0, -40, 120, 28, '#fff0f5');
  [-70, -20, 30, 80].forEach(dx => ell(dx, -48, 12, 12, '#e03131'));
  ctx.restore();
  if (cut > 0) { ctx.fillStyle = '#e8a878'; ctx.fillRect(r - 4, -58, 12, 98); }
  text('EMPRESA', -20, 18, 30, '#7a4a2a', { weight: 900 });
}
function slice(w, grey = 0) {
  const c = k => grey > 0 ? mix(k, '#7b808c', grey) : k;
  poly([[-w / 2, w * .3], [w / 2, w * .3], [w / 2, -w * .12], [-w / 2, w * .02]], c('#f7c59f'));
  ctx.fillStyle = c('#ff8fab'); ctx.fillRect(-w / 2, w * .1, w, w * .07);
  poly([[-w / 2, w * .02], [w / 2, -w * .12], [w / 2, -w * .2], [-w / 2, -w * .04]], c('#fff0f5'));
  ell(w * .2, -w * .2, w * .1, w * .1, c('#e03131'));
}
function jewelryCounter(x, y, w, h, t) {
  ctx.fillStyle = 'rgba(190,235,255,.28)'; rrect(x + 16, y - 100, w - 32, 100, 10); ctx.fill();
  goldBar(x + 90, y - 34, 90); goldBar(x + 200, y - 34, 90);
  ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x + 300, y - 40, 20, 0, Math.PI * 2); ctx.stroke(); ell(x + 300, y - 62, 9, 9, '#99e9f2');
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 30, y - 90); ctx.lineTo(x + 70, y - 10); ctx.stroke();
  const sp = (t * 2) % 1; text('✦', x + 230, y - 80, 30 * (1 - sp), '#fff', { alpha: 1 - sp });
  ctx.fillStyle = '#6b4226'; rrect(x, y, w, h, 14); ctx.fill();
  ctx.fillStyle = '#8a5a36'; ctx.fillRect(x, y, w, 26);
  ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 4; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 4, y + 40); ctx.lineTo(x + i * w / 4, y + h - 10); ctx.stroke(); }
}
function wallSign(x, y, w, s, bg, fg, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = bg; ctx.shadowColor = '#0008'; ctx.shadowBlur = 20; rrect(x - w / 2, y - 55, w, 110, 18); ctx.fill(); ctx.shadowBlur = 0;
  text(s, x, y + 3, 56, fg, { weight: 900 }); ctx.restore();
}
function shelves(a) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let r = 0; r < 3; r++) {
    const y = 700 + r * 200;
    ctx.fillStyle = '#0b2620'; ctx.fillRect(50, y + 120, 980, 18);
    for (let i = 0; i < 14; i++) { const hh = 70 + (i * 37 % 40); prodBox(110 + i * 66, y + 120 - hh / 2, Math.min(56, hh), PROD[(i * 3 + r) % PROD.length]); }
  }
  ctx.restore();
}
function goldChart(X, Y, w, h, ck, lt, chartT) {
  glassPanel(X, Y, w, h, ck);
  ctx.save(); ctx.globalAlpha *= ck;
  text('Precio del oro (USD/onza, aprox.)', X + 36, Y + 42, 28, '#cfd4e6', { align: 'left', weight: 700 });
  const px = yr => X + 60 + (yr - 2005) / 15.6 * (w - 120), py = v => Y + h - 52 - (v - 300) / 1800 * (h - 120);
  const endYr = lerp(2005, 2020.6, P(lt, chartT, chartT + 3.2));
  ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (let k = 1; k < GOLDPX.length; k++) {
    const [y0, v0] = GOLDPX[k - 1], [y1, v1] = GOLDPX[k]; if (y0 > endYr) break;
    const f = clamp((endYr - y0) / (y1 - y0)), yE = lerp(y0, y1, f), vE = lerp(v0, v1, f);
    ctx.strokeStyle = y0 >= 2011.7 && y1 <= 2015.9 ? '#ff5c5c' : '#ffcf4a'; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(px(y0), py(v0)); ctx.lineTo(px(yE), py(vE)); ctx.stroke();
  }
  ctx.shadowBlur = 0;
  [2005, 2010, 2015, 2020].forEach(y => text(y + '', px(y), Y + h - 22, 26, '#8d93a8', { weight: 600 }));
  const rk = P(lt, chartT + 2.2, chartT + 2.6);
  if (rk > 0) { text('−45 %', px(2016.6), Y + 84, 64, '#ff5c5c', { scale: eBack(rk), glow: 22, weight: 900 }); text('2011 → 2015', px(2016.6), Y + 130, 28, '#ffb3b3', { alpha: rk, weight: 700 }); }
  ctx.restore();
}
const GOLDPX = [[2005, 430], [2006, 600], [2007, 680], [2008, 870], [2009, 950], [2010, 1200], [2011, 1380], [2011.7, 1890], [2012.5, 1620], [2013.5, 1270], [2014.5, 1300], [2015.9, 1060], [2016.5, 1330], [2017.5, 1250], [2018.5, 1240], [2019.5, 1420], [2020.6, 1960]];

// ---------- extras compartidos (vídeos 3+) ----------
CAST.hacienda = { skin: '#f0c4a0', hair: '#868e96', style: 'short', top: '#495057', pants: '#2b2f45', shoes: '#212529', glasses: true, tie: '#fab005' };
CAST.jefe = { skin: '#d9a27e', hair: '#343a40', style: 'short', top: '#1c7ed6', pants: '#2b2f45', shoes: '#212529', tie: '#e03131' };
CAST.sepe = { skin: '#f5c9a6', hair: '#5c3d2e', style: 'bun', top: '#f76707', pants: '#3d3d4d', shoes: '#333' };
const GROUND = 1420;
// centro de la cabeza de un toon (sin inclinación)
const headXY = (x, y, s, t, o = {}) => [x, y + (-530 + charBob(t, x, o)) * s];
function santaHat(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-95, -62], [95, -62], [40, -175], [110, -140]], '#e03131');
  ell(112, -138, 22, 22, '#fff'); ctx.fillStyle = '#fff'; rrect(-104, -82, 208, 40, 20); ctx.fill();
  ctx.restore();
}
function scarf(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#4dabf7'; rrect(-78, 92, 156, 40, 18); ctx.fill(); rrect(30, 110, 40, 110, 14); ctx.fill(); ctx.restore(); }
function payslip(w, rows, k = 1) { // nómina centrada en (0,0); rows: [[texto, color, tachado?]]
  const h = w * 1.3;
  ctx.fillStyle = '#fff'; ctx.shadowColor = '#0005'; ctx.shadowBlur = 12; rrect(-w / 2, -h / 2, w, h, 8); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#4dabf7'; ctx.fillRect(-w / 2, -h / 2, w, h * .16);
  text('NÓMINA', 0, -h / 2 + h * .085, w * .16, '#fff', { weight: 900 });
  rows = rows || [['Salario base', '#2b2f45'], ['IRPF', '#e03131'], ['S. Social', '#e03131'], ['Líquido', '#2f9e44']];
  rows.forEach(([s, c], i) => {
    const y = -h / 2 + h * (.28 + i * .14);
    text(s, -w / 2 + w * .08, y, w * .09, c, { align: 'left', weight: 800, alpha: k });
    ctx.fillStyle = '#dee2e6'; ctx.fillRect(w * .12, y - w * .025, w * .3, w * .05);
  });
}
function qmarks(x, y, t, k, n = 3) {
  for (let i = 0; i < n; i++) text('?', x + (i - (n - 1) / 2) * 70, y - Math.abs(Math.sin(t * 4 + i)) * 18 - (i % 2) * 30, 64 + (i % 2) * 18, '#ffd43b', { weight: 900, scale: eBack(clamp(k * 1.5 - i * .25)), stroke: 8 });
}
function snow(t, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.fillStyle = '#fff';
  for (let i = 0; i < 45; i++) { const x = (i * 131.7 + Math.sin(t + i) * 40) % W, y = ((t * (60 + i % 5 * 15) + i * 97) % 1500); ctx.globalAlpha = k * (.25 + (i % 3) * .15); ctx.beginPath(); ctx.arc(x, y, 3 + i % 4, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
function phoneCard(x, y, w, k, title, amount, col = '#2f9e44') { // notificación bancaria
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = '#fff'; ctx.shadowColor = '#0008'; ctx.shadowBlur = 30; rrect(-w / 2, -80, w, 160, 34); ctx.fill(); ctx.shadowBlur = 0;
  ell(-w / 2 + 75, 0, 44, 44, '#e7f5ff'); text('🏦', -w / 2 + 75, 2, 48, '#000', { weight: 400 });
  text(title, -w / 2 + 140, -26, 36, '#495057', { align: 'left', weight: 800 });
  text(amount, -w / 2 + 140, 28, 56, col, { align: 'left', weight: 900 });
  ctx.restore();
}
function badge(n, x, y, k, col = '#ffd43b') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.08);
  ell(0, 0, 70, 70, col); text(n, 0, 4, 84, '#1d2340', { weight: 900 }); ctx.restore();
}
function magnifier() { ctx.strokeStyle = '#5c3d2e'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-40, -60); ctx.stroke(); ell(-70, -105, 52, 52, 'rgba(165,216,255,.45)'); ctx.strokeStyle = '#343a40'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(-70, -105, 52, 0, Math.PI * 2); ctx.stroke(); }
function turron(w) { ctx.fillStyle = '#f3d9a4'; rrect(-w / 2, -w * .22, w, w * .44, 8); ctx.fill(); ctx.fillStyle = '#c9a26b'; for (let i = 0; i < 7; i++) ell(-w * .38 + i * w * .13, (i % 2 ? -1 : 1) * w * .08, w * .04, w * .03, '#b5884f'); ctx.strokeStyle = '#e0bc7c'; ctx.lineWidth = 3; ctx.strokeRect(-w / 2 + 4, -w * .22 + 4, w - 8, w * .44 - 8); }
function giftBox(x, y, s, open) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#e03131'; rrect(-110, -100, 220, 170, 12); ctx.fill(); ctx.fillStyle = '#ffd43b'; ctx.fillRect(-18, -100, 36, 170);
  ctx.save(); ctx.translate(-125, -100); ctx.rotate(-open * 1.1); ctx.fillStyle = '#c92a2a'; rrect(0, -44, 250, 48, 10); ctx.fill(); ctx.fillStyle = '#ffd43b'; ctx.fillRect(107, -44, 36, 48);
  ell(110, -60, 30, 20, '#ffd43b', -.5); ell(140, -60, 30, 20, '#ffd43b', .5); ctx.restore();
  ctx.restore();
}
function calendarCard(x, y, w, filled, k = 1) { // 12 meses, filled = desde qué mes (0..12) y cuántos
  if (k <= 0) return;
  const h = w * .78; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = '#fff'; ctx.shadowColor = '#0007'; ctx.shadowBlur = 24; rrect(-w / 2, -h / 2, w, h, 22); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#e03131'; rrect(-w / 2, -h / 2, w, h * .2, 22); ctx.fill(); ctx.fillRect(-w / 2, -h / 2 + h * .1, w, h * .1);
  text('2026', 0, -h / 2 + h * .105, h * .12, '#fff', { weight: 900 });
  const M = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  M.forEach((m, i) => {
    const cx = -w / 2 + w * (.125 + (i % 4) * .25), cy = -h / 2 + h * (.34 + Math.floor(i / 4) * .22);
    const on = filled(i);
    ctx.fillStyle = on > 0 ? `rgba(81,207,102,${.25 + on * .75})` : '#f1f3f5'; rrect(cx - w * .1, cy - h * .085, w * .2, h * .17, 12); ctx.fill();
    text(m, cx, cy + 2, h * .1, on > .5 ? '#fff' : '#adb5bd', { weight: 900 });
  });
  ctx.restore();
}
function glass(x, y, w, h, layers, level, label) { // vaso de batido: layers [[proporción, color, texto]], level 0..1 (lo que queda)
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w * .4, 0); ctx.lineTo(-w * .4, 0); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-w / 2, -h, w, h);
  ctx.beginPath(); ctx.rect(-w / 2, -h * .92 * level, w, h * .92 * level); ctx.clip();
  let acc = 0; const tot = layers.reduce((a, l) => a + l[0], 0) || 1;
  layers.forEach(([p, c]) => { const hh = h * .92 * p / tot; ctx.fillStyle = c; ctx.fillRect(-w / 2, -acc - hh, w, hh); acc += hh; });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w * .4, 0); ctx.lineTo(w * .4, 0); ctx.lineTo(w / 2, -h); ctx.stroke();
  if (label) text(label, 0, 46, 44, '#fff', { weight: 900, stroke: 8 });
  ctx.restore();
}
function straw(x1, y1, x2, y2, col, wd = 16) { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
function rubberHammer() { ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke(); ctx.fillStyle = '#e03131'; rrect(-60, -200, 120, 64, 24); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; rrect(-50, -192, 50, 14, 7); ctx.fill(); }
function calcItem(label) { ctx.fillStyle = '#343a40'; rrect(-55, -80, 110, 150, 14); ctx.fill(); ctx.fillStyle = '#c3fae8'; rrect(-44, -68, 88, 40, 6); ctx.fill(); text(label, 0, -47, 26, '#0b7285', { weight: 900 }); ctx.fillStyle = '#868e96'; for (let i = 0; i < 9; i++) { rrect(-40 + (i % 3) * 30, -16 + Math.floor(i / 3) * 28, 22, 20, 5); ctx.fill(); } }
// cierre común: guárdalo y sígueme + comentarios
function closingScene(i, lt, len, t) {
  const gu = wt(i, 'guardalo', 0, .2), si = wt(i, 'sigueme', 0, 1);
  text('🔖 GUÁRDALO', 540, 530, 92, '#ffd43b', { weight: 900, scale: pop(lt, gu), stroke: 14 });
  text('y sígueme 👆', 540, 640, 80, '#fff', { weight: 900, scale: pop(lt, si), stroke: 12 });
  const ck = eOut(P(lt, si + .9, si + 1.4));
  if (ck > 0) {
    glassPanel(130, 700, 820, 150, ck);
    text('💬 Dime en comentarios', 540, 750, 50, '#fff', { weight: 900, alpha: ck });
    text('qué quieres entender', 540, 810, 46, '#ffc145', { weight: 900, alpha: ck });
  }
  const wv = WAVE(t);
  toon('alex', 300, GROUND, .72, { t, face: 'grin', armL: wv[0], bendL: wv[1], look: 1 });
  toon('lucia', 780, GROUND, .72, { t, face: 'grin', talk: .4, armR: wv[0], bendR: -wv[1] + .4, look: -1 });
}
