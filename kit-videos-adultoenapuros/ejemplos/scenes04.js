// ---------- vídeo 4 · tu nómina en un minuto ----------
THEMES = [
  ['#151a33', '#0b0d18', '#4dabf7'], ['#0c2a22', '#05120e', '#51cf66'], ['#25123a', '#0d0716', '#ff6b6b'], ['#2a1d08', '#100b04', '#fab005'],
  ['#0f2630', '#060f14', '#3bc9db'], ['#1d1b2e', '#0d0c16', '#cc5de8'], ['#151a33', '#0b0d18', '#ffd43b'],
];
WALLS = [
  ['#33407a', '#161c3a'], ['#2a6b58', '#0f3128'], ['#4a2d7a', '#1c1033'], ['#6b4a26', '#2a1a0b'],
  ['#2a6474', '#102a33'], ['#4b4f73', '#1e2036'], ['#33407a', '#161c3a'],
];
DECOR = { 0: 'sofa', 4: 'plants', 6: 'sofa' };
const SC = [];
const LAYERS = [[5, '#ffc078', 'Salario base'], [1, '#74c0fc', 'Plus transporte'], [.8, '#8ce99a', 'Antigüedad'], [.8, '#b197fc', 'Nocturnidad']];
const GX = 540, GY = 1090, GW = 300, GH = 460; // el vaso
// 0 · tu nómina parece escrita en élfico
SC[0] = (lt, len, t) => {
  const no = wt(0, 'nomina', 0, .3), el = wt(0, 'elfico', 0, 1.6), tr = wt(0, 'traducirla', 0, 2.6), mi = wt(0, 'minuto', 0, 3.6);
  const flip = eIO(P(lt, tr - .2, tr + .3));
  const pk = pop(lt, no);
  if (pk > 0) {
    ctx.save(); ctx.translate(540, 680); ctx.scale(pk, pk); ctx.rotate(-.05);
    ctx.fillStyle = '#fffdf6'; ctx.shadowColor = '#0007'; ctx.shadowBlur = 24; rrect(-280, -170, 560, 340, 20); ctx.fill(); ctx.shadowBlur = 0;
    const elf = ['ΔΞVΞΝΓΘΣ  ⊕ ϞΨΩ', 'ΣΣ.ΣΣ  ∮ 6,5 ‰ Ϡ', 'ΙΡΠΦ  ⨍⨍ ϪϪ Ψ', 'ΛΙΚVΙΔΘ  ≋ ∰'];
    const real = ['DEVENGOS: lo que ganas', 'Seguridad Social', 'IRPF', 'LÍQUIDO: lo que cobras'];
    (flip < .5 ? elf : real).forEach((s, k) => text(s, -240, -110 + k * 74, 38, k === 3 ? '#2f9e44' : '#2b2f45', { align: 'left', weight: 800, alpha: Math.abs(1 - flip * 2) }));
    ctx.restore();
  }
  text('🧝', 900, 520, 90, '#fff', { weight: 400, scale: pop(lt, el) * (1 - P(lt, tr - .2, tr)) });
  pill('⏱️ Traducción en 1 minuto', 470, 905, 46, '#1864ab', '#fff', P(lt, mi - .2, mi + .1), pop(lt, mi - .1));
  toon('alex', 850, GROUND, .74, { t, face: lt < tr ? 'worried' : 'grin', sweat: lt > el && lt < tr, tilt: lt < tr ? Math.sin(t * 3) * .1 : 0, armL: lt > el && lt < tr ? SCRATCH[0] : .1, bendL: lt > el && lt < tr ? SCRATCH[1] : 0, lookUp: .6 });
  if (lt > el && lt < tr + .2) qmarks(850, 850, t, P(lt, el, el + .4), 2);
};
// 1 · devengos → sueldo bruto
SC[1] = (lt, len, t) => {
  const ga = wt(1, 'ganas', 0, .9), de = wt(1, 'devengos', 0, 1.5), ba = wt(1, 'base', 0, 3), tp = wt(1, 'transporte', 0, 4.4), an = wt(1, 'antiguedad', 0, 5.3), no = wt(1, 'nocturnidad', 0, 6.3), br = wt(1, 'bruto', 0, 9.3);
  pill('⬆️ DEVENGOS = lo que ganas', 540, 545, 50, '#2b8a3e', '#fff', P(lt, de - .3, de) * (1 - P(lt, br - .3, br)), pop(lt, de - .2));
  const st = [ba, tp, an, no], fill = st.map(s => eOut(P(lt, s - .1, s + .6)));
  const lay = LAYERS.map((l, k) => [l[0] * fill[k], l[1]]);
  const tot = LAYERS.reduce((a, l) => a + l[0], 0), shown = lay.reduce((a, l) => a + l[0], 0);
  glass(GX, GY, GW, GH, lay.concat([[tot - shown, 'rgba(0,0,0,0)']]), 1, lt > br - .1 ? 'BRUTO' : '');
  // etiquetas de capas (posiciones fijas con línea guía)
  let acc = 0; const LY = [GY - 140, GY - 300, GY - 365, GY - 430];
  LAYERS.forEach(([p, c, lab], k) => { const hh = GH * .92 * p / tot, y = GY - acc - hh / 2; acc += hh; const kk = pop(lt, st[k]); if (kk <= 0) return;
    ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.globalAlpha = Math.min(1, kk); ctx.beginPath(); ctx.moveTo(GX + 120, y); ctx.lineTo(GX + 150, LY[k]); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(GX + 150, LY[k]); ctx.scale(kk, kk); ctx.fillStyle = c; rrect(0, -27, 270, 54, 16); ctx.fill(); text(lab, 135, 2, 30, '#1d2340', { weight: 900 }); ctx.restore(); });  if (lt > br) text('= SUELDO BRUTO 💰', 540, 560, 64, '#ffd43b', { weight: 900, stroke: 12, scale: pop(lt, br) });
  toon('alex', 170, GROUND, .72, { t, face: lt > br ? 'grin' : 'smile', look: 1, lookUp: .4, armR: lt > ga ? POINT[0] : .1, bendR: 0, jump: lt > br && lt < br + .5 ? Math.sin(P(lt, br, br + .5) * Math.PI) * .3 : 0 });
};
// 2 · deducciones: Seguridad Social ~6,5 %
SC[2] = (lt, len, t) => {
  const qu = wt(2, 'quitan', 0, 1), de = wt(2, 'deducciones', 0, 1.8), se = wt(2, 'seguridad', 0, 3.6), si = wt(2, 'seis', 0, 5.6), me = wt(2, 'medico', 0, 8.3), pa = wt(2, 'paro', 0, 9), pe = wt(2, 'pension', 0, 10.2);
  pill('⬇️ DEDUCCIONES = lo que te quitan', 540, 545, 46, '#c92a2a', '#fff', P(lt, de - .3, de) * (1 - P(lt, se - .3, se)), pop(lt, de - .2));
  pill('🛡️ Seguridad Social ≈ 6,5 %', 540, 545, 48, '#1864ab', '#fff', P(lt, se - .1, se + .2), pop(lt, se));
  const drink = P(lt, si - .3, si + 1.2), level = 1 - .065 * drink;
  glass(GX, GY, GW, GH, LAYERS, level, 'BRUTO');
  // Lucía bebe con pajita
  const lx = 210, [hx, hy] = headXY(lx, GROUND, .76, t);
  if (lt > se - .2) { const k = eOut(P(lt, se - .2, se + .3)); straw(hx + 50, hy + 45, lerp(hx + 50, GX - 60, k), lerp(hy + 45, GY - GH * .85, k), '#ff8787'); }
  toon('lucia', lx, GROUND, .76, { t, face: drink > 0 && drink < 1 ? 'neutral' : 'smile', look: 1, talk: lt < se ? .4 : 0 });
  if (drink > 0 && drink < 1) text('−6,5 %', GX, GY - GH - 30, 60, '#ff8787', { weight: 900, stroke: 10, scale: pop(lt, si) });
  // ¿para qué sirve?
  [[me, '🏥 Tu médico'], [pa, '💼 Tu paro'], [pe, '👵 Tu pensión']].forEach(([s, lab], k) => { const kk = pop(lt, s); if (kk <= 0) return; ctx.save(); ctx.translate(880, 680 + k * 100); ctx.scale(kk, kk); ctx.fillStyle = '#fff'; rrect(-160, -38, 320, 76, 24); ctx.fill(); text(lab, 0, 3, 38, '#1d2340', { weight: 900 }); ctx.restore(); });
};
// 3 · IRPF: adelanto de la renta, más sueldo → más %
SC[3] = (lt, len, t) => {
  const ir = wt(3, 'irpf', 0, .7), ad = wt(3, 'adelanto', 0, 1.8), re = wt(3, 'renta', 0, 3.4), ga = wt(3, 'ganas', 0, 5), po = wt(3, 'porcentaje', 0, 6.3);
  pill('🏛️ IRPF = adelanto de la renta', 540, 545, 48, '#e67700', '#fff', P(lt, ad - .3, ad), pop(lt, ad - .2));
  const drink = P(lt, re - .2, re + 1.6), level = .935 - .13 * drink;
  glass(GX, GY, GW, GH, LAYERS, level, '');
  const [hx, w2] = walkX(lt, ir - .3, 1250, 870, 1);
  const [cx, cy] = headXY(hx, GROUND, .76, t);
  if (lt > re - .3) { const k = eOut(P(lt, re - .3, re + .2)); straw(cx - 50, cy + 45, lerp(cx - 50, GX + 60, k), lerp(cy + 45, GY - GH * .85, k), '#ffd43b', 30); }
  toon('hacienda', hx, GROUND, .76, { t, walk: w2, face: drink > 0 && drink < 1 ? 'neutral' : 'grin', look: -1 });
  pill('HACIENDA', hx, cy - 140, 34, '#495057', '#fff', P(lt, ir, ir + .3), 1);
  // más sueldo, más %
  const bk = P(lt, ga - .2, ga + .2);
  if (bk > 0) [[1, '15 %'], [1.6, '25 %'], [2.3, '35 %']].forEach(([hgt, lab], k) => { const kk = eOut(P(lt, ga + k * .35, ga + k * .35 + .4)); const x = 140 + k * 90, hh = 70 * hgt * kk; ctx.save(); ctx.globalAlpha *= bk; ctx.fillStyle = ['#ffd8a8', '#ffa94d', '#f76707'][k]; rrect(x - 34, 900 - hh, 68, hh, 10); ctx.fill(); if (kk > .5) text(lab, x, 880 - hh, 28, '#fff', { weight: 900, stroke: 6 }); ctx.restore(); });
  if (lt > po - .2) text('más sueldo → más %', 300, 950, 30, '#ffd43b', { weight: 900, stroke: 8, scale: pop(lt, po) });
};
// 4 · lo que queda: sueldo neto
SC[4] = (lt, len, t) => {
  const qu = wt(4, 'queda', 0, .4), ne = wt(4, 'neto', 0, 2), cu = wt(4, 'cuenta', 0, 3.9);
  glass(GX, GY, GW, GH, LAYERS, .805, lt > ne - .1 ? 'NETO 💶' : ''); if (lt > ne) text('= SUELDO NETO', 540, 700, 56, '#8ce99a', { weight: 900, stroke: 10, scale: pop(lt, ne) * (1 - P(lt, cu - .4, cu - .2)) });
  if (lt > qu) { const k = .5 + .5 * Math.sin(t * 6); ctx.strokeStyle = `rgba(255,212,59,${.4 + .4 * k})`; ctx.lineWidth = 8; ctx.strokeRect(GX - GW / 2 - 10, GY - GH * .92 * .805 - 10, GW + 20, GH * .92 * .805 + 20); }
  phoneCard(540, 560, 760, pop(lt, cu - .2), '🔔 Nómina recibida', '+ tu sueldo NETO');
  toon('alex', 190, GROUND, .74, { t, face: lt > cu ? 'grin' : 'smile', look: 1, lookUp: .4, armR: lt > cu ? UP[0] : .1, bendR: lt > cu ? UP[1] : 0, jump: lt > cu && lt < cu + .5 ? Math.sin(P(lt, cu, cu + .5) * Math.PI) * .3 : 0 });
  toon('lucia', 890, GROUND, .74, { t, face: 'smile', look: -1, talk: .3 });
};
// 5 · truco: IRPF muy bajo / muy alto
SC[5] = (lt, len, t) => {
  const tr = wt(5, 'truco', 0, .2), ba = wt(5, 'bajo', 0, 1.6), pg = wt(5, 'pagar', 0, 4), al = wt(5, 'alto', 0, 5.4), dv = wt(5, 'devuelven', 0, 6), an = wt(5, 'ano', 0, 8.6);
  pill('💡 TRUCO', 540, 540, 60, '#ffd43b', '#1d2340', P(lt, tr - .1, tr + .2) * (1 - P(lt, ba - .4, ba - .1)), pop(lt, tr));
  const card = (y, k, col, l1, l2, l2k) => { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.shadowColor = '#0007'; ctx.shadowBlur = 24; rrect(-410, -95, 820, 190, 30); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = col; rrect(-410, -95, 24, 190, 12); ctx.fill(); text(l1, -360, -40, 44, '#1d2340', { align: 'left', weight: 900 }); text(l2, -360, 36, 42, col, { align: 'left', weight: 900, alpha: l2k }); ctx.restore(); };
  card(620, pop(lt, ba - .2), '#e03131', '📉 IRPF muy bajo…', '😱 En la renta: ¡A PAGAR!', P(lt, pg - .3, pg));
  card(840, pop(lt, al - .2), '#2f9e44', '📈 IRPF muy alto…', '😊 Te lo devuelven…', P(lt, dv - .2, dv + .1));
  if (lt > an - .3) { text('¡en un año!', 640, 878, 40, '#e67700', { align: 'left', weight: 900, scale: pop(lt, an - .2) }); snail(880 + Math.sin(t) * 6, 830, .55 * pop(lt, an)); }
  toon('alex', 200, GROUND + 40, .62, { t, face: lt > pg && lt < al ? 'shock' : lt > an ? 'neutral' : 'smile', sweat: lt > pg && lt < al, look: 1, lookUp: .6 });
  toon('lucia', 880, GROUND + 40, .62, { t, face: lt > an ? 'grin' : 'smile', look: -1, lookUp: .6, talk: .3 });
};
// 6 · cierre
SC[6] = (lt, len, t) => closingScene(6, lt, len, t);
