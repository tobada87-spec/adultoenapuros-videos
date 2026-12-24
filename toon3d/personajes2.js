// Personajes mejorados (por defecto; los de antes con ?personajes=viejo): mismo diseño; boca que sigue la voz, dedos, luz y sombras pintadas y gestos suaves.
// Sustituye las funciones globales arm, head y toon de lib2d.js.
const st = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };

// ---------- voz: volumen del audio y forma de la boca según la letra que suena ----------
const vid = (location.pathname.match(/(\w+)\.html/) || [])[1];
let ENV = null; const EF = 100;
async function loadVoice() { try {
  const ab = await (await fetch(`audio/${vid}.wav`)).arrayBuffer(), au = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(ab), d = au.getChannelData(0), h = Math.round(au.sampleRate / EF);
  const e = new Float32Array(Math.ceil(d.length / h)); for (let i = 0; i < e.length; i++) { let s = 0, n = 0; for (let j = i * h; j < Math.min(d.length, (i + 1) * h); j++) { s += d[j] * d[j]; n++; } e[i] = Math.sqrt(s / n); }
  const top = [...e].sort((a, b) => a - b)[Math.floor(e.length * .93)] || 1; ENV = e.map(v => Math.min(1, v / top));
} catch (err) { console.warn('sin audio para la boca', err); } }
const env = t => { if (!ENV) return .8; const k = t * EF, i = Math.floor(k); return lerp(ENV[i] || 0, ENV[i + 1] || 0, k - i); };
// [apertura, anchura]
const VIS = { a: [1, 1], e: [.68, 1.12], i: [.36, 1.22], o: [.86, .66], u: [.5, .46], m: [0, .9], b: [0, .9], p: [0, .9], f: [.16, 1], v: [.16, 1], l: [.45, 1], r: [.4, .95], s: [.22, 1.12], c: [.3, 1], t: [.3, 1], d: [.32, 1], n: [.3, 1], g: [.4, .9], j: [.4, .9], q: [.35, .7] };
// la boca va por golpes de sílaba (mínimo BEAT segundos), no letra a letra: si no, tiembla cuando la voz va rápida
const BEAT = .2, NUM = { 0: 'cero', 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez', 12: 'doce', 14: 'catorce', 20: 'veinte', 25: 'veinticinco', 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien' };
const SYL = (typeof WORDS === 'undefined' ? [] : WORDS).flatMap(([t0, w], i, W) => {
  let s = w.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); s = NUM[s] || s.replace(/\d/g, d => NUM[d]); s = s.replace(/qu(?=[ei])/g, 'q');
  const v = s.match(/[aeiouy]+/g) || ['e'], end = Math.min(W[i + 1] ? W[i + 1][0] : 1e9, t0 + .1 + s.length * .085), d = (end - t0) / v.length;
  return v.map((g, k) => [t0 + d * k, t0 + d * (k + 1), [...g].map(c => VIS[c] || VIS.i).sort((a, b) => b[0] - a[0])[0]]);
});
const BEATS = []; for (const [a, b, v] of SYL) { const p = BEATS[BEATS.length - 1]; if (p && a - p[1] < .06 && (p[1] - p[0] < BEAT || b - a < BEAT * .5)) { p[1] = b; if (v[0] > p[2][0]) p[2] = v; } else BEATS.push([a, b, v]); }
const envS = t => { let s = 0; for (let k = -4; k <= 4; k++) s += env(t + k * .02); return s / 9; }; // volumen suavizado
function speech(t) {
  let o = 0, w = 0, n = 0; for (const [a, b, v] of BEATS) { if (a > t + .1) break; if (b < t - .1) continue; const m = (a + b) / 2, h = Math.max(.1, (b - a) / 2) + .035, k = clamp(1 - Math.abs(t + .02 - m) / h), q = k * k * (3 - 2 * k); o = Math.max(o, v[0] * q); w += v[1] * (q + .001); n += q + .001; }
  const e = envS(t); return { open: o * (.45 + .55 * e) * st(.04, .2, e), w: n ? w / n : 1, e };
}

// ---------- brazo y mano ----------
const FW = 11.5;
function hand(c, side, a, b, holding) {
  const a2 = a + b, up = st(1.7, 2.25, a) * (1 - st(.75, 1.15, b)), shrug = st(.8, 1.15, b) * (1 - st(1.5, 2.0, a)) * st(.6, .95, a), spread = Math.max(up, shrug, holding ? .35 : 0);
  const point = holding ? 0 : st(.95, 1.25, a) * (1 - st(1.75, 2.05, a)) * (1 - st(.25, .6, Math.abs(b)));
  const curl = holding ? 0 : 1 - Math.max(spread, .25), th = side * clamp((.5 - Math.cos(a2)) * 3, -1, 1), dk = shade(c.skin, .74), md = shade(c.skin, .9);
  ctx.save(); ctx.rotate(-side * a2); ctx.lineCap = 'round';
  const seg = (x0, y0, x1, y1, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
  const F = [-1.5, -.5, .5, 1.5].map(i => { const isIdx = i * (th < 0 ? -1 : 1) === 1.5; const len = lerp(lerp([19, 24, 24, 19][i + 1.5], [15, 20, 20, 15][i + 1.5], curl), isIdx ? 34 : 6, point), an = i * lerp(.05, .24, spread); const x0 = i * lerp(9.6, 7.6, curl), y0 = 13 - Math.abs(i) * 1.5; return [x0, y0, x0 + Math.sin(an) * len, y0 + Math.cos(an) * len]; });
  const T = [th * 13, 3, th * lerp(22, 33, spread), lerp(17, 12, spread)];
  for (const f of F) seg(...f, FW + 4, dk); seg(...T, FW + 4.5, dk);
  ell(0, 4, 23, 21, dk); 
  for (const f of F) { seg(...f, FW + 1.5, md); seg(...f, FW - .8, c.skin); } ell(0, 4, 21, 19, c.skin); seg(...T, FW + 2.5, md); seg(...T, FW, c.skin);
  ctx.restore();
}
function arm(c, side, a, b, hold) {
  const [sx, sy, ex, ey, hx, hy] = armPts(side, a, b), a2 = a + b; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.save(); ctx.translate(hx, hy); hand(c, side, a, b, !!hold); ctx.restore();
  // la manga termina un poco antes de la muñeca
  const dx = side * Math.sin(a2), dy = Math.cos(a2), wx = hx - dx * 21, wy = hy - dy * 21;
  const path = (ox = 0, oy = 0) => { ctx.beginPath(); ctx.moveTo(sx + ox, sy + oy); ctx.lineTo(ex + ox, ey + oy); ctx.lineTo(wx + ox, wy + oy); };
  ctx.strokeStyle = shade(c.top, .68); ctx.lineWidth = 46; path(); ctx.stroke(); ctx.strokeStyle = shade(c.top, .86); ctx.lineWidth = 38; path(); ctx.stroke();
  ctx.strokeStyle = c.top; ctx.lineWidth = 28; path(-3.5, -4); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.13)'; ctx.lineWidth = 9; path(-8, -8); ctx.stroke();
  // pliegues del codo y puño
  const bend = Math.min(1, Math.abs(b)); if (bend > .25) { const m = a + b / 2, nx = side * Math.sin(m + Math.PI / 2), ny = Math.cos(m + Math.PI / 2), s = b > 0 ? 1 : -1; ctx.strokeStyle = shade(c.top, .66); ctx.globalAlpha *= bend * .8; ctx.lineWidth = 3.5; for (const k of [-.35, .35]) { ctx.beginPath(); ctx.moveTo(ex + nx * s * 17, ey + ny * s * 17); ctx.lineTo(ex + nx * s * 3 + side * Math.sin(m) * k * 26, ey + ny * s * 3 + Math.cos(m) * k * 26); ctx.stroke(); } ctx.globalAlpha /= bend * .8; }
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(-side * a2); ctx.fillStyle = shade(c.top, .7); rrect(-24, -4, 48, 20, 8); ctx.fill(); ctx.fillStyle = shade(c.top, .92); rrect(-21, -2, 42, 15, 6); ctx.fill(); ctx.strokeStyle = shade(c.top, .74); ctx.lineWidth = 2; for (let x = -14; x <= 14; x += 7) { ctx.beginPath(); ctx.moveTo(x, 1); ctx.lineTo(x, 10); ctx.stroke(); } ctx.restore();
  if (hold) { ctx.save(); ctx.translate(hx, hy); hold(); ctx.restore(); }
}

// ---------- cabeza ----------
const BR = { smile: [-30, -30], grin: [-36, -34], worried: [-42, -26], shock: [-48, -44], sad: [-42, -28], neutral: [-30, -30], think: [-33, -30] };
function hairShape(c, dx, dy, col, sw) {
  if (c.style === 'spiky') poly(SPIKY.map(([x, y], i) => { const k = st(-70, -160, y); return [x + dx + Math.sin(sw + i * .7) * 3.2 * k, y + dy + Math.cos(sw * 1.3 + i) * 1.6 * k]; }), col);
  else if (c.style === 'long') { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(dx, -35 + dy, 98, 78, 0, Math.PI, Math.PI * 2); ctx.fill(); ell(-28 + dx, -56 + dy, 72, 34, col, -.35); ell(56 + dx, -44 + dy, 42, 30, col, .4); }
  else if (c.style === 'short') { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(dx, -38 + dy, 95, 72, 0, Math.PI, Math.PI * 2); ctx.fill(); ell(20 + dx, -60 + dy, 60, 28, col, .2); }
  else if (c.style === 'bun') { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(dx, -38 + dy, 95, 72, 0, Math.PI, Math.PI * 2); ctx.fill(); }
}
function mouthShape(f) {
  ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 7.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (f === 'smile') { ctx.arc(0, 48, 21, .2 * Math.PI, .8 * Math.PI); ctx.stroke(); }
  else if (f === 'grin') { const p = () => { ctx.beginPath(); ctx.moveTo(-30, 53); ctx.quadraticCurveTo(0, 60, 30, 53); ctx.quadraticCurveTo(22, 92, 0, 92); ctx.quadraticCurveTo(-22, 92, -30, 53); ctx.closePath(); }; ctx.save(); p(); ctx.clip(); ctx.fillStyle = '#5a1f1f'; ctx.fillRect(-40, 40, 80, 60); ell(0, 92, 17, 12, '#e8696b'); ctx.fillStyle = '#fff'; rrect(-26, 48, 52, 16, 5); ctx.fill(); ctx.restore(); ctx.lineWidth = 4; p(); ctx.stroke(); }
  else if (f === 'worried') { ctx.moveTo(-22, 64); ctx.quadraticCurveTo(-11, 54, 0, 64); ctx.quadraticCurveTo(11, 74, 22, 64); ctx.stroke(); }
  else if (f === 'shock') { ell(0, 67, 15, 21, '#2b1d1a'); ell(0, 67, 12, 18, '#5a1f1f'); ell(0, 79, 8, 5, '#e8696b'); }
  else if (f === 'sad') { ctx.arc(0, 82, 20, 1.25 * Math.PI, 1.75 * Math.PI); ctx.stroke(); }
  else { ctx.moveTo(-14, 62); ctx.lineTo(14, 62); ctx.stroke(); }
}
function mouthTalk(f, s, amp) {
  const mood = { smile: 5, grin: 7, worried: -4, sad: -6, shock: 0 }[f] ?? 1, h = 27 * s.open * (.55 + .45 * amp), w = 20 * s.w, cy = 58;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#2b1d1a';
  if (h < 2.6) { ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-w, cy - mood * .6); ctx.quadraticCurveTo(0, cy + mood * 1.3, w, cy - mood * .6); ctx.stroke(); return; }
  const p = () => { ctx.beginPath(); ctx.moveTo(-w, cy - mood * .5); ctx.bezierCurveTo(-w * .5, cy - 3 - h * .16, w * .5, cy - 3 - h * .16, w, cy - mood * .5); ctx.bezierCurveTo(w * .85, cy + h * 1.12, -w * .85, cy + h * 1.12, -w, cy - mood * .5); ctx.closePath(); };
  ctx.save(); p(); ctx.clip(); ctx.fillStyle = '#5a1f1f'; ctx.fillRect(-40, 20, 80, 90); ell(0, cy + h * .86, w * .62, h * .36, '#e8696b'); if (s.w > .75 && h > 9) { ctx.fillStyle = '#fff'; rrect(-w * .78, cy - 14, w * 1.56, 12 + Math.min(8, (h - 9) * .7), 4); ctx.fill(); } ctx.restore();
  ctx.lineWidth = 4.5; p(); ctx.stroke();
}
function head(c, o, t, seed = 0, S = null) {
  const f = o.face || 'smile', k = S ? S.k : 1, prev = S ? S.prev : f, cur = k < .5 ? prev : f, sq = 1 - .8 * (1 - Math.abs(2 * k - 1)), sp = o.talk ? speech(t) : null, sw = t * 1.9 + seed * .01;
  const light = shade(c.skin, 1.08), dk = shade(c.skin, .8);
  for (const s of [-1, 1]) { ell(s * 88, 8, 20, 28, s < 0 ? c.skin : shade(c.skin, .9)); ell(s * 90, 10, 10, 16, dk); }
  const hg = ctx.createRadialGradient(-28, -28, 10, -4, 0, 122); hg.addColorStop(0, light); hg.addColorStop(.62, c.skin); hg.addColorStop(1, shade(c.skin, .8)); ell(0, 0, 90, 102, hg);
  // sombra del flequillo sobre la frente y luz de mejilla
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 90, 102, 0, 0, Math.PI * 2); ctx.clip(); hairShape(c, 4, 12, 'rgba(90,35,20,.2)', sw); ell(-48, 24, 26, 20, 'rgba(255,255,255,.1)', -.3); ctx.restore();
  if (['spiky', 'long', 'short', 'bun'].includes(c.style)) {
    const g = ctx.createLinearGradient(-60, -160, 60, -10); g.addColorStop(0, shade(c.hair, 1.35)); g.addColorStop(.5, c.hair); g.addColorStop(1, shade(c.hair, .78));
    if (c.style === 'bun') { ell(0, -112, 38, 34, c.hair); ell(-10, -122, 16, 9, 'rgba(255,255,255,.16)', -.4); }
    hairShape(c, 0, 0, g, sw); ctx.lineCap = 'round';
    if (c.style === 'spiky') { // mechones: una cara iluminada por punta y rayas finas
      const tip = i => { const [x, y] = SPIKY[i], q = st(-70, -160, y); return [x + Math.sin(sw + i * .7) * 3.2 * q, y + Math.cos(sw * 1.3 + i) * 1.6 * q]; };
      [[2, -66, -62, -50, -66], [4, -46, -78, -30, -82], [6, -12, -88, 6, -90], [8, 38, -88, 50, -78], [10, 66, -70, 74, -56]].forEach(([i, x1, y1, x2, y2]) => { const q = tip(i); poly([[q[0] * .97, q[1] * .97 + 3], [x1, y1], [x2, y2]], shade(c.hair, 1.75)); });
      ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 3; for (const [a, b, d, e] of [[-52, -58, -60, -88], [-22, -72, -24, -104], [18, -72, 20, -108], [48, -64, 56, -92]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(d, e); ctx.stroke(); }
    } else { // brillo en banda
      ctx.save(); ctx.strokeStyle = 'rgba(255,225,200,.24)'; ctx.lineWidth = 11; ctx.beginPath(); ctx.ellipse(0, -30, 74, 62, 0, Math.PI * 1.17, Math.PI * 1.42); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, -30, 74, 62, 0, Math.PI * 1.47, Math.PI * 1.54); ctx.stroke();
      ctx.strokeStyle = 'rgba(0,0,0,.17)'; ctx.lineWidth = 3; for (const [a, b, d, e, g2, h2] of [[34, -106, 20, -80, -40, -42], [38, -104, 34, -76, 4, -50], [42, -102, 62, -80, 76, -44]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(d, e, g2, h2); ctx.stroke(); } ctx.restore();
    }
  }
  if (c.style === 'bald') { ell(-84, -6, 18, 40, c.hair); ell(84, -6, 18, 40, c.hair); ell(-30, -70, 28, 12, 'rgba(255,255,255,.35)', -.4); }
  if (c.style === 'chef') { ctx.fillStyle = c.hair; ctx.beginPath(); ctx.ellipse(0, -40, 93, 66, 0, Math.PI, Math.PI * 2); ctx.fill(); ell(-50, -130, 50, 46, '#fff'); ell(0, -155, 60, 56, '#fff'); ell(50, -130, 50, 46, '#fff'); ctx.fillStyle = '#fff'; rrect(-80, -124, 160, 66, 16); ctx.fill(); ctx.strokeStyle = '#dee2e6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-80, -72); ctx.lineTo(80, -72); ctx.stroke(); }
  // cejas: cambian poco a poco y suben un pelín al enfatizar
  const b0 = BR[prev] || BR.neutral, b1 = BR[f] || BR.neutral, lift = sp ? -7 * st(.55, 1, sp.e) : 0, bi = lerp(b0[0], b1[0], k) + lift, be = lerp(b0[1], b1[1], k) + lift, tl = f === 'think' ? -7 * k : 0;
  ctx.strokeStyle = c.style === 'bald' ? '#8a8f99' : '#2b1d1a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-16, bi); ctx.quadraticCurveTo(-34, (bi + be) / 2 - 4, -52, be); ctx.moveTo(16, bi + tl); ctx.quadraticCurveTo(34, (bi + be) / 2 - 4 + tl, 52, be + tl); ctx.stroke();
  // ojos
  const bt = (t + seed * .37) % 3.7, bl = bt < .16 ? .1 + .9 * Math.abs(bt / .08 - 1) : 1, look = S ? S.look : (o.look || 0), sac = Math.sin(Math.floor(t * .9 + seed) * 12.9) * 1.6, lk = look * 7 + sac, lkY = (o.lookUp || 0) * -6;
  if (cur === 'grin') { ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 8; ctx.beginPath(); for (const x of [-34, 34]) { ctx.moveTo(x + 14 * Math.cos(Math.PI * 1.15), 16 + 14 * Math.sin(Math.PI * 1.15)); ctx.arc(x, 16, 14, Math.PI * 1.15, Math.PI * 1.85); } ctx.stroke(); }
  else { const ey = cur === 'shock' ? 1.25 : 1; ctx.save(); ctx.translate(0, 6); ctx.scale(1, Math.max(.1, Math.min(bl, sq))); for (const x of [-34, 34]) { ell(x + lk, lkY, 12, 16 * ey, '#2b1d1a'); ell(x + 4 + lk, lkY - 5, 4.5, 5.5, '#fff'); ell(x - 4 + lk, lkY + 7, 2.2, 2.6, 'rgba(255,255,255,.55)'); } ctx.restore(); }
  if (c.glasses) { for (const x of [-34, 34]) { ell(x, 6, 26, 26, 'rgba(200,230,255,.13)'); ctx.save(); ctx.beginPath(); ctx.arc(x, 6, 24, 0, 7); ctx.clip(); poly([[x - 20, 12], [x - 4, -22], [x + 4, -22], [x - 14, 18]], 'rgba(255,255,255,.2)'); ctx.restore(); } ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-34, 6, 26, 0, Math.PI * 2); ctx.moveTo(60, 6); ctx.arc(34, 6, 26, 0, Math.PI * 2); ctx.moveTo(-8, 4); ctx.quadraticCurveTo(0, 0, 8, 4); ctx.moveTo(-60, 4); ctx.lineTo(-82, 0); ctx.moveTo(60, 4); ctx.lineTo(82, 0); ctx.stroke(); }
  for (const x of [-56, 56]) { const g = ctx.createRadialGradient(x, 42, 2, x, 42, 21); g.addColorStop(0, 'rgba(255,100,100,.45)'); g.addColorStop(1, 'rgba(255,100,100,0)'); ell(x, 42, 21, 14, g); }
  ctx.strokeStyle = shade(c.skin, .7); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 24, 9, .3, Math.PI - .3); ctx.stroke(); ell(-2, 22, 4, 5, 'rgba(255,255,255,.22)');
  if (c.mustache) { ell(-18, 44, 22, 10, c.hair, .2); ell(18, 44, 22, 10, c.hair, -.2); }
  // boca
  if (sp && st(.05, .22, sp.e) > .02) mouthTalk(f, sp, o.talk); else { ctx.save(); ctx.translate(0, 64); ctx.scale(1, sq); ctx.translate(0, -64); mouthShape(sp && cur === 'shock' ? 'neutral' : cur); ctx.restore(); }
  if (c.accesorios) c.accesorios(t, o); // gafas, tupé… siguen a la cabeza
  if (o.sweat) drop(104, -46, 15);
  if (o.tear) { const q = (t * 1.4) % 1; ctx.save(); ctx.globalAlpha *= 1 - q; drop(-40, 34 + q * 70, 9); drop(40, 34 + ((q + .5) % 1) * 70, 9); ctx.restore(); }
}

// ---------- cuerpo entero ----------
const MEM = {};
function memory(who, o, t) { // recuerda la última cara para pasar de una a otra en 0,18 s (sin transición en los cortes de plano)
  const f = o.face || 'smile', shot = window.E?.shotAt ? E.shotAt(t) : 0; let m = MEM[who];
  if (!m || t < m.t - .04 || t > m.t + .3 || m.shot !== shot) m = MEM[who] = { f, prev: f, t0: -9, look: o.look || 0 };
  if (m.f !== f) { m.prev = m.f; m.f = f; m.t0 = t; }
  const dt = Math.max(0, t - (m.t ?? t)); m.look += ((o.look || 0) - m.look) * (1 - Math.exp(-dt * 16)); m.t = t; m.shot = shot; return { prev: m.prev, k: eIO(P(t, m.t0, m.t0 + .18)), look: m.look };
}
function toon(who, x, y, s, o = {}) {
  const c = CAST[who], t = o.t || 0, alpha = o.alpha ?? 1; if (alpha <= .01) return;
  const bob = charBob(t, x, o), S = memory(who, o, t), sp = o.talk ? speech(t) : null, D = shade(c.top, .66);
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(s, s); shadow(0, 0, 115, 24, .35);
  const wk = o.walk ? Math.sin(o.walk) : 0, lL = Math.max(0, wk) * 24, lR = Math.max(0, -wk) * 24;
  for (const [lx, l] of [[-60, lL], [12, lR]]) { // piernas con volumen, dobladillo y zapatilla con suela
    const g = ctx.createLinearGradient(lx, 0, lx + 48, 0); g.addColorStop(0, shade(c.pants, 1.1)); g.addColorStop(.45, c.pants); g.addColorStop(1, shade(c.pants, .7)); ctx.fillStyle = g; rrect(lx, -222 - l, 48, 205, 22); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(lx, -200 - l, 48, 16); ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx + 9, -112 - l); ctx.quadraticCurveTo(lx + 22, -104 - l, lx + 34, -110 - l); ctx.moveTo(lx + 14, -99 - l); ctx.quadraticCurveTo(lx + 24, -94 - l, lx + 32, -98 - l); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.moveTo(lx + 4, -42 - l); ctx.lineTo(lx + 44, -42 - l); ctx.stroke();
    const cx = lx < 0 ? -40 : 40; ell(cx, -18 - l, 44, 21, c.shoes); ctx.save(); ctx.beginPath(); ctx.ellipse(cx, -18 - l, 44, 21, 0, 0, 7); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(cx - 50, -8 - l, 100, 20); ell(cx - 12, -30 - l, 20, 6, 'rgba(255,255,255,.3)', -.1); ctx.restore(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (const q of [-7, 3, 13]) { ctx.beginPath(); ctx.moveTo(cx + q - 5, -33 - l); ctx.lineTo(cx + q + 3, -24 - l); ctx.stroke(); }
  }
  ctx.translate(0, bob);
  const tilt = (o.tilt || 0) + (sp ? Math.sin(t * 2.3) * .022 + (sp.e - .4) * .018 : Math.sin(t * 1.1 + x) * .008);
  if (c.style === 'long') { // melena que se mueve por abajo
    const w = Math.sin(t * 1.7) * 5 - tilt * 60, g = ctx.createLinearGradient(-114, 0, 114, 0); g.addColorStop(0, shade(c.hair, 1.12)); g.addColorStop(.5, shade(c.hair, .7)); g.addColorStop(1, shade(c.hair, .84)); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-114, -540); ctx.bezierCurveTo(-114, -676, 114, -676, 114, -540); ctx.bezierCurveTo(116, -470, 114 + w, -440, 112 + w, -400); ctx.quadraticCurveTo(108 + w, -340, 30 + w, -340); ctx.lineTo(-30 + w, -340); ctx.quadraticCurveTo(-110 + w, -340, -112 + w, -400); ctx.bezierCurveTo(-114 + w, -440, -116, -470, -114, -540); ctx.fill();
    ctx.lineCap = 'round'; ctx.lineWidth = 3.5; for (const [px, col] of [[-104, 'rgba(255,220,190,.22)'], [-96, 'rgba(0,0,0,.2)'], [98, 'rgba(0,0,0,.2)'], [105, 'rgba(255,220,190,.12)']]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(px, -520); ctx.quadraticCurveTo(px * 1.02, -450, px * .96 + w, -375); ctx.stroke(); }
  }
  // tronco
  const tg = ctx.createLinearGradient(-95, 0, 95, 0); tg.addColorStop(0, shade(c.top, 1.07)); tg.addColorStop(.45, c.top); tg.addColorStop(1, shade(c.top, .74)); ctx.fillStyle = tg; rrect(-96, -410, 192, 222, 64); ctx.fill();
  ctx.save(); rrect(-96, -410, 192, 222, 64); ctx.clip();
  const bg = ctx.createLinearGradient(0, -290, 0, -188); bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, 'rgba(0,0,0,.17)'); ctx.fillStyle = bg; ctx.fillRect(-100, -290, 200, 110);
  ell(4, -384, 78, 34, 'rgba(0,0,0,.15)'); // sombra de la cabeza
  ctx.strokeStyle = D; ctx.lineCap = 'round'; ctx.lineWidth = 3.5; ctx.globalAlpha *= .55; for (const [a, b, d, e, g, h] of [[-80, -262, -62, -254, -48, -262], [80, -270, 64, -258, 46, -262], [-78, -318, -70, -300, -72, -284], [78, -322, 70, -304, 73, -288]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(d, e, g, h); ctx.stroke(); } ctx.globalAlpha /= .55;
  if (!c.apron) { ctx.fillStyle = shade(c.top, .78); ctx.fillRect(-100, -207, 200, 24); ctx.strokeStyle = shade(c.top, .62); ctx.lineWidth = 2.5; for (let q = -84; q <= 84; q += 12) { ctx.beginPath(); ctx.moveTo(q, -203); ctx.lineTo(q, -190); ctx.stroke(); } }
  if (c.strings) { ctx.strokeStyle = D; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, -210); ctx.lineTo(-50, -236); ctx.lineTo(-34, -266); ctx.lineTo(34, -266); ctx.lineTo(50, -236); ctx.lineTo(50, -210); ctx.stroke(); }
  ctx.restore();
  if (c.apron) { ctx.fillStyle = c.apron; rrect(-62, -345, 124, 157, 26); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; rrect(-30, -300, 60, 40, 10); ctx.fill(); }
  if (c.tie) { poly([[0, -395], [16, -370], [9, -300], [0, -286], [-9, -300], [-16, -370]], c.tie); poly([[0, -395], [16, -370], [9, -300], [0, -286]], 'rgba(0,0,0,.16)'); }
  ell(0, -403, 66, 24, shade(c.top, .84)); ell(0, -407, 52, 17, shade(c.top, .6));
  if (c.strings) { const w = Math.sin(t * 2.1) * 2; for (const q of [-1, 1]) { ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(q * 22 + 3, -388); ctx.quadraticCurveTo(q * 23 + 3, -360, q * 26 + w + 3, -328); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(q * 22, -392); ctx.quadraticCurveTo(q * 23, -360, q * 26 + w, -330); ctx.stroke(); } }
  // cuello con sombra de la barbilla
  const ng = ctx.createLinearGradient(0, -448, 0, -396); ng.addColorStop(0, shade(c.skin, .6)); ng.addColorStop(1, shade(c.skin, .86)); ctx.fillStyle = ng; rrect(-22, -450, 44, 54, 12); ctx.fill();
  if (c.ropa) c.ropa(t, o); // prenda propia del personaje, debajo de los brazos
  arm(c, -1, o.armL ?? .1, o.bendL ?? 0, o.holdL); arm(c, 1, o.armR ?? .1, o.bendR ?? 0, o.holdR);
  ctx.save(); ctx.translate(0, -530); ctx.rotate(tilt); head(c, o, t, x, S); ctx.restore();
  if (o.front) o.front();
  ctx.restore();
}
// el render espera a esta promesa para que la boca tenga el audio
export function usarPersonajes() { Object.assign(window, { arm, head, toon }); return loadVoice(); }
