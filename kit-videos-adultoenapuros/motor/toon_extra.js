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
