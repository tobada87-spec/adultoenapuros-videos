// ---------- vídeo 5 · el IRPF ----------
THEMES = [
  ['#151a33', '#0b0d18', '#ff6b6b'], ['#1d1b2e', '#0d0c16', '#ffd43b'], ['#2a1d08', '#100b04', '#fab005'], ['#25123a', '#0d0716', '#ff6b6b'], ['#0c2a22', '#05120e', '#51cf66'],
  ['#0d1f33', '#060d18', '#4dabf7'], ['#0f2630', '#060f14', '#3bc9db'], ['#1d1b2e', '#0d0c16', '#cc5de8'], ['#151a33', '#0b0d18', '#ffd43b'],
];
WALLS = [
  ['#33407a', '#161c3a'], ['#4b4f73', '#1e2036'], ['#6b4a26', '#2a1a0b'], ['#4a2d7a', '#1c1033'], ['#2a6b58', '#0f3128'],
  ['#2f5f8a', '#13283d'], ['#2a6474', '#102a33'], ['#4b4f73', '#1e2036'], ['#33407a', '#161c3a'],
];
DECOR = { 0: 'sofa', 3: 'plants', 6: 'plants', 8: 'sofa' };
const SC = [];
function burst(x, y, r, k, col = '#ffd43b') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, rr = i % 2 ? r * .55 : r; i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(rr, 0); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
// 0 · ¿Sabes qué es el IRPF? Hacienda te clava
SC[0] = (lt, len, t) => {
  const ir = wt(0, 'irpf', 0, 1), tr = wt(0, 'tranquilo', 0, 2.6), ha = wt(0, 'hacienda', 0, 4.9), cl = wt(0, 'clava', 0, 6.3);
  text('¿IRPF?', 540, 600, 130, '#ffd43b', { weight: 900, stroke: 16, scale: pop(lt, ir) * (1 + Math.sin(t * 5) * .03), alpha: 1 - P(lt, ha - .3, ha) });
  if (lt > ir && lt < ha) qmarks(540, 760, t, P(lt, ir, ir + .5));
  const [hx, hw] = walkX(lt, ha - .3, 1250, 720, 1);
  const swing = P(lt, cl - .45, cl - .05), hit = lt > cl - .05;
  toon('alex', 330, GROUND, .82, { t, face: hit ? 'shock' : lt > ha ? 'worried' : lt > tr ? 'neutral' : 'worried', sweat: lt > ha, look: lt > ha ? 1 : 0, lookUp: hit ? .8 : 0,
    armL: lt < tr ? SHRUG[0] : .1, bendL: lt < tr ? SHRUG[1] : 0, armR: lt < tr ? SHRUG[0] : .1, bendR: lt < tr ? SHRUG[1] : 0 });
  if (lt > ha - .3) {
    const a = hit ? lerp(2.9, 2.2, P(lt, cl, cl + .3)) : lerp(1.6, 3.1, eIO(swing));
    toon('hacienda', hx, GROUND, .82, { t, walk: hw, face: 'grin', look: -1, armL: a, bendL: .3, holdL: () => { ctx.save(); ctx.rotate(Math.PI - .3); rubberHammer(); ctx.restore(); } });
    pill('🏛️ HACIENDA', hx, 560, 46, '#495057', '#fff', P(lt, ha, ha + .3), 1);
  }
  if (hit) { const k = pop(lt, cl); burst(330, 830, 110, k * (1 - P(lt, cl + .9, cl + 1.2))); text('¡TOC!', 330, 832, 56, '#e03131', { weight: 900, scale: k * (1 - P(lt, cl + .9, cl + 1.2)) }); }
  if (lt > cl + .3) text('…en la renta 😵', 540, 690, 60, '#fff', { weight: 900, stroke: 10, scale: pop(lt, cl + .4) });
};
// 1 · Impuesto sobre la Renta de las Personas Físicas
SC[1] = (lt, len, t) => {
  const si = wt(1, 'significa', 0, 1.5), im = wt(1, 'impuesto', 0, 2.2), re = wt(1, 'renta', 0, 3.2), pe = wt(1, 'personas', 0, 3.8), fi = wt(1, 'fisicas', 0, 4.3), tr = wt(1, 'traduccion', 0, 5.2), pa = wt(1, 'pagas', 0, 6.4), ga = wt(1, 'ganas', 0, 7.6);
  const hide = 1 - P(lt, tr - .3, tr);
  const rows = [['I', 'Impuesto', im, '#ff8787'], ['R', 'sobre la Renta', re, '#ffd43b'], ['P', 'de las Personas', pe, '#8ce99a'], ['F', 'Físicas', fi, '#74c0fc']];
  if (hide > 0) rows.forEach(([L, w2, s, c], k) => {
    const y = 560 + k * 105, lk = pop(lt, .2 + k * .15), wk = eOut(P(lt, s - .1, s + .3));
    ctx.save(); ctx.globalAlpha *= hide;
    if (lk > 0) { ctx.save(); ctx.translate(200, y); ctx.scale(lk, lk); ctx.fillStyle = c; rrect(-46, -46, 92, 92, 20); ctx.fill(); text(L, 0, 4, 64, '#1d2340', { weight: 900 }); ctx.restore(); }
    if (wk > 0) text(w2, 280, y + 2, 56, '#fff', { align: 'left', weight: 900, alpha: wk, stroke: 8 });
    ctx.restore();
  });
  const tk = pop(lt, tr);
  if (tk > 0) { ctx.save(); ctx.translate(540, 680); ctx.scale(tk, tk); ctx.fillStyle = '#fff'; ctx.shadowColor = '#0008'; ctx.shadowBlur = 30; rrect(-420, -130, 840, 260, 40); ctx.fill(); ctx.shadowBlur = 0;
    text('🗣️ Traducción:', 0, -70, 44, '#868e96', { weight: 900 });
    text('lo que pagas', 0, -5, 62, '#e03131', { weight: 900, alpha: P(lt, pa - .4, pa - .1) });
    text('por lo que ganas 💶', 0, 68, 62, '#2f9e44', { weight: 900, alpha: P(lt, ga - .4, ga - .1) }); ctx.restore(); }
  toon('alex', 170, GROUND + 40, .62, { t, face: lt > tr ? 'grin' : 'neutral', look: 1, lookUp: .6 });
  toon('lucia', 910, GROUND + 40, .62, { t, face: 'smile', talk: .4, look: -1, lookUp: .6, armL: lt > si && lt < tr ? POINT[0] : .1 });
};
// 2 · funciona por escalones
SC[2] = (lt, len, t) => {
  const es = wt(2, 'escalones', 0, 1.2), pr = wt(2, 'primeros', 0, 2), po = wt(2, 'poco', 0, 3.5), su = wt(2, 'subes', 0, 5), ma = wt(2, 'mas', 0, 5.8), pa = wt(2, 'parte', 0, 7.8), es2 = wt(2, 'escalon', 2, 9.6);
  const N = 4, cols = ['#ffe8cc', '#ffc078', '#ff922b', '#e8590c'], labs = ['poco %', 'algo más %', 'más %', 'aún más %'];
  // en qué escalón está Alex
  const climb = [pr - .1, su - .2, su + .5, ma + .5].map((s, k) => P(lt, s, s + .4));
  const pos = climb[1] + climb[2] + climb[3];
  for (let k = 0; k < N; k++) {
    const sk = pop(lt, es - .2 + k * .15); if (sk <= 0) continue;
    const x0 = 120 + k * 210, top = 1230 - k * 95;
    const hl = lt > pa - .2 && k === N - 1 ? .5 + .5 * Math.sin(t * 8) : 0;
    ctx.save(); ctx.globalAlpha *= Math.min(1, sk); ctx.fillStyle = cols[k]; rrect(x0, top, 205, 1400 - top, 14); ctx.fill();
    if (hl) { ctx.strokeStyle = `rgba(255,255,255,${.5 + hl * .5})`; ctx.lineWidth = 10; ctx.stroke(); }
    text(labs[k], x0 + 102, top + 50, 30, k > 1 ? '#fff' : '#7a3b00', { weight: 900 });
    // monedas en cada escalón (los euros de ese tramo)
    const ck = P(lt, [pr, su, su + .7, ma + .7][k], [pr, su, su + .7, ma + .7][k] + .5);
    for (let m = 0; m < 3; m++) if (ck > m / 3) coin(x0 + 55 + m * 48, top + 110, 22);
    ctx.restore();
  }
  const i0 = Math.floor(pos), f = pos - i0, xA = 120 + 102 + (i0 + f) * 210, yA = 1230 - (i0 + f) * 95 - Math.sin(f * Math.PI) * 60;
  toon('alex', xA, yA, .5, { t, face: pos > 2.5 ? 'neutral' : 'grin', look: 1 });
  pill('Cada escalón paga un poco más ⬆️', 540, 525, 42, '#e67700', '#fff', P(lt, su - .1, su + .2) * (1 - P(lt, pa - .4, pa - .1)), pop(lt, su));
  pill('…pero SOLO la parte de ese escalón', 540, 525, 42, '#1864ab', '#fff', P(lt, pa - .1, pa + .2), pop(lt, pa));
  if (lt > es2 - .4) text('👆 solo este trozo', 120 + 3 * 210 + 102, 1230 - 3 * 95 + 190, 34, '#fff', { weight: 900, stroke: 8, scale: pop(lt, es2 - .3) });
};
// 3 · mito: que te suban el sueldo nunca hace que cobres menos
SC[3] = (lt, len, t) => {
  const su = wt(3, 'suban', 0, 1.6), me = wt(3, 'menos', 0, 3.4), mi = wt(3, 'mito', 0, 4.8);
  const sk = pop(lt, su - .3);
  if (sk > 0) { ctx.save(); ctx.translate(540, 690); ctx.scale(sk, sk); ctx.rotate(-.03);
    ctx.fillStyle = '#fff9db'; ctx.shadowColor = '#0008'; ctx.shadowBlur = 30; rrect(-400, -140, 800, 280, 24); ctx.fill(); ctx.shadowBlur = 0;
    text('«Si me suben el sueldo…', 0, -50, 50, '#495057', { weight: 900 });
    text('¡cobro menos!» 😱', 0, 40, 60, '#e03131', { weight: 900, alpha: P(lt, me - .5, me - .1) });
    const mk = pop(lt, mi);
    if (mk > 0) { ctx.save(); ctx.rotate(-.25); ctx.scale(mk, mk); ctx.strokeStyle = '#e03131'; ctx.lineWidth = 14; rrect(-230, -80, 460, 160, 20); ctx.stroke(); text('MITO ❌', 0, 6, 100, '#e03131', { weight: 900 }); ctx.restore(); }
    ctx.restore(); }
  const no = lt > mi - .3;
  toon('lucia', 230, GROUND, .78, { t, face: no ? 'grin' : 'neutral', look: 1, tilt: lt > me && lt < mi ? Math.sin(t * 10) * .12 : 0, armR: no ? POINT[0] : .1, talk: .4 });
  toon('alex', 850, GROUND, .78, { t, face: no ? 'grin' : 'worried', sweat: lt > me && !no, look: -1, jump: no && lt < mi + .6 ? Math.sin(P(lt, mi, mi + .6) * Math.PI) * .3 : 0 });
};
// 4 · cada mes, un adelanto; en la renta, las cuentas de verdad
SC[4] = (lt, len, t) => {
  const em = wt(4, 'empresa', 0, .9), ad = wt(4, 'adelanto', 0, 3.3), re = wt(4, 'renta', 0, 4.5), cu = wt(4, 'cuentas', 0, 5.5), dv = wt(4, 'devuelven', 0, 8.4), me = wt(4, 'menos', 0, 10.2), pg = wt(4, 'pagas', 0, 11.2);
  const phase2 = P(lt, re - .4, re);
  pill('📅 Cada mes: un ADELANTO', 540, 545, 50, '#2b8a3e', '#fff', P(lt, ad - .3, ad) * (1 - phase2), pop(lt, ad - .2));
  // monedas que van de la nómina de Alex a la hucha de Hacienda
  if (phase2 < 1) for (let k = 0; k < 8; k++) { const s = em + k * .35, f = P(lt, s, s + .8); if (f <= 0 || f >= 1) continue; ctx.save(); ctx.globalAlpha *= 1 - phase2; coin(lerp(300, 780, f), lerp(1000, 900, f) - Math.sin(f * Math.PI) * 180, 26); ctx.restore(); }
  piggy(780, 940, 1.1 * (1 - phase2 * .3)); text('HACIENDA', 780, 830, 34, '#fff', { weight: 900, stroke: 6, alpha: 1 - phase2 });
  // la renta: las cuentas de verdad
  const rk = pop(lt, re);
  if (rk > 0) { ctx.save(); ctx.translate(540, 540); ctx.scale(rk, rk); ctx.fillStyle = '#fab005'; rrect(-390, -50, 780, 100, 30); ctx.fill(); text('🧮 LA RENTA: cuentas de verdad', 0, 3, 40, '#1d2340', { weight: 900 }); ctx.restore(); }
  const card = (y, k, col, l1) => { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.shadowColor = '#0007'; ctx.shadowBlur = 20; rrect(-450, -50, 900, 100, 26); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = col; rrect(-450, -50, 20, 100, 10); ctx.fill(); text(l1, -410, 3, 36, col, { align: 'left', weight: 900 }); ctx.restore(); };
  card(660, pop(lt, dv - .6), '#2f9e44', '➕ Adelantaste de más → 💚 te devuelven');
  card(780, pop(lt, me - .3), '#e03131', '➖ Adelantaste de menos → 🔴 pagas');
  toon('alex', 220, GROUND, .74, { t, face: lt > pg ? 'worried' : lt > dv ? 'grin' : 'smile', look: 1, armR: lt < re ? HOLD[0] : .1, bendR: lt < re ? HOLD[1] : 0, holdR: lt < re ? () => { ctx.save(); ctx.rotate(-.2); payslip(110); ctx.restore(); } : null });
};
// 5 · dos pagadores
SC[5] = (lt, len, t) => {
  const ca = wt(5, 'caso', 0, 1.3), dos = wt(5, 'dos', 0, 2.6), tb = wt(5, 'trabajo', 0, 5.3), pr = wt(5, 'paro', 0, 6.4), re = wt(5, 'retuvo', 0, 8), un = wt(5, 'unico', 0, 9.5), ju = wt(5, 'juntarlo', 0, 10.6), fa = wt(5, 'falta', 0, 12);
  pill('⚠️ El caso típico', 540, 545, 50, '#e67700', '#fff', P(lt, ca - .3, ca) * (1 - P(lt, dos - .3, dos)), pop(lt, ca - .2));
  pill('👥 DOS PAGADORES', 540, 545, 56, '#c92a2a', '#fff', P(lt, dos - .1, dos + .2) * (1 - P(lt, fa - .4, fa - .1)), pop(lt, dos));
  const mv = eIO(P(lt, ju - .2, ju + .6));
  const xA = lerp(170, 330, mv), xB = lerp(910, 750, mv);
  const ak = pop(lt, tb - .4), bk = pop(lt, pr - .3);
  if (ak > 0) { toon('jefe', xA, GROUND, .74 * Math.min(1, ak), { t, face: 'smile', look: 1, armR: lt > re ? HOLD[0] : .1, bendR: lt > re ? HOLD[1] : 0, holdR: lt > re ? () => calcItem('2 %') : null }); text('Trabajo 1', xA, 1490, 36, '#fff', { weight: 900, alpha: Math.min(1, ak) }); }
  if (bk > 0) { toon('sepe', xB, GROUND, .74 * Math.min(1, bk), { t, face: 'smile', look: -1, armL: lt > re ? HOLD[0] : .1, bendL: lt > re ? HOLD[1] : 0, holdL: lt > re ? () => calcItem('2 %') : null }); text('Trabajo 2 o paro', xB - 20, 1490, 32, '#fff', { weight: 900, alpha: Math.min(1, bk) }); }
  // cada uno piensa que es tu único sueldo
  const uk = pop(lt, un - .2) * (1 - P(lt, ju - .3, ju));
  bubble(300, 720, 400, 110, uk, -40, 140, () => text('¡Es su único sueldo!', 0, 2, 34, '#1d2340', { weight: 900 }), 'think');
  bubble(780, 840, 400, 110, uk, 60, 120, () => text('¡Es su único sueldo!', 0, 2, 34, '#1d2340', { weight: 900 }), 'think');
  const bad = lt > fa - .2;
  toon('alex', 540, GROUND, .8, { t, face: bad ? 'shock' : lt > ju ? 'worried' : 'neutral', sweat: lt > ju, lookUp: bad ? .6 : 0 });
  if (bad) { const k = pop(lt, fa); ctx.save(); ctx.translate(540, 680); ctx.scale(k, k); ctx.rotate(-.04); ctx.fillStyle = '#e03131'; ctx.shadowColor = '#0008'; ctx.shadowBlur = 30; rrect(-360, -80, 720, 160, 30); ctx.fill(); ctx.shadowBlur = 0; text('🔴 Te falta por pagar', 0, 4, 58, '#fff', { weight: 900 }); ctx.restore(); }
};
// 6 · la solución: pide más retención
SC[6] = (lt, len, t) => {
  const so = wt(6, 'solucion', 0, .4), pi = wt(6, 'pide', 0, 1.2), po = wt(6, 'porcentaje', 0, 3.4), co = wt(6, 'cobras', 0, 4.8), re = wt(6, 'renta', 0, 7.2), su = wt(6, 'sustos', 0, 8.2);
  pill('✅ LA SOLUCIÓN', 540, 545, 56, '#2b8a3e', '#fff', P(lt, so - .1, so + .2) * (1 - P(lt, co - .4, co - .1)), pop(lt, so));
  bubble(400, 700, 600, 130, pop(lt, pi) * (1 - P(lt, co - .4, co - .1)), 0, 170, () => text('¿Me retienes un poco más? ✍️', 0, 2, 38, '#1d2340', { weight: 900 }), 'say');
  // medidor de retención
  const gk = pop(lt, po - .3), lvl = lerp(.3, .7, eIO(P(lt, po, po + 1)));
  if (gk > 0) { ctx.save(); ctx.translate(830, 760); ctx.scale(gk, gk); ctx.fillStyle = '#fff'; rrect(-60, -190, 120, 380, 30); ctx.fill(); ctx.fillStyle = '#e9ecef'; rrect(-40, -170, 80, 340, 20); ctx.fill(); ctx.fillStyle = '#4dabf7'; rrect(-40, 170 - 340 * lvl, 80, 340 * lvl, 20); ctx.fill(); text('% IRPF', 0, -225, 36, '#fff', { weight: 900, stroke: 6 }); text('⬆️', 0, 170 - 340 * lvl - 34, 50, '#fff', { weight: 400 }); ctx.restore(); }
  const r1 = pop(lt, co), r2 = pop(lt, re);
  if (r1 > 0) { ctx.save(); ctx.translate(380, 640); ctx.scale(r1, r1); ctx.fillStyle = '#fff'; rrect(-300, -46, 600, 92, 24); ctx.fill(); text('📅 Cada mes: un poco menos', 0, 3, 36, '#495057', { weight: 900 }); ctx.restore(); }
  if (r2 > 0) { ctx.save(); ctx.translate(380, 760); ctx.scale(r2, r2); ctx.fillStyle = '#d3f9d8'; rrect(-300, -46, 600, 92, 24); ctx.fill(); text('🧮 En la renta: sin sustos 😎', 0, 3, 36, '#2b8a3e', { weight: 900 }); ctx.restore(); }
  if (lt > su) for (let i = 0; i < 40; i++) { const f = (lt - su) * (.6 + (i % 5) * .12), x = (i * 97.3) % W, y = 480 + f * 600 + ((i * 53) % 300) - 300; if (y < 480 || y > 1400) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(f * 5 + i); ctx.fillStyle = PROD[i % PROD.length]; ctx.fillRect(-8, -4, 16, 8); ctx.restore(); }
  toon('alex', 250, GROUND, .78, { t, face: lt > re ? 'grin' : 'smile', look: 1, armR: lt > pi && lt < co ? HOLD[0] : .1, bendR: lt > pi && lt < co ? HOLD[1] : 0, holdR: lt > pi && lt < co ? () => { ctx.save(); ctx.rotate(-.2); doc(0, -20, .6); ctx.restore(); } : null, jump: lt > su ? Math.abs(Math.sin((lt - su) * 6)) * .2 : 0 });
  toon('jefe', 650, GROUND, .78, { t, face: lt > po ? 'grin' : 'smile', look: -1, armL: lt > po && lt < co ? 2.0 : .1, bendL: 0 });
};
// 7 · si te cambia la vida, avisa a tu empresa
SC[7] = (lt, len, t) => {
  const vi = wt(7, 'vida', 0, .7), hi = wt(7, 'hijo', 0, 2.2), co = wt(7, 'contrato', 0, 3), av = wt(7, 'avisa', 0, 3.8), aj = wt(7, 'ajuste', 0, 5.5);
  [[hi, '👶 Un hijo', 300, 620], [co, '📄 Otro contrato', 780, 620], [vi + .3, '🔄 ¿Cambios?', 540, 540]].forEach(([s, lab, x, y], k) => { const kk = pop(lt, s) * (k === 2 ? 1 - P(lt, hi - .3, hi) : 1); if (kk <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.fillStyle = '#fff'; ctx.shadowColor = '#0007'; ctx.shadowBlur = 20; rrect(-200, -50, 400, 100, 30); ctx.fill(); ctx.shadowBlur = 0; text(lab, 0, 3, 42, '#1d2340', { weight: 900 }); ctx.restore(); });
  pill('📣 Avisa a tu empresa', 540, 770, 60, '#cc5de8', '#fff', P(lt, av - .1, av + .2), pop(lt, av));
  if (lt > aj) text('✔️ y lo ajusta', 540, 880, 50, '#8ce99a', { weight: 900, stroke: 8, scale: pop(lt, aj) });
  toon('alex', 230, GROUND, .74, { t, face: lt > av ? 'grin' : 'smile', look: 1, armR: lt > av ? UP[0] : .1, bendR: lt > av ? UP[1] : 0 });
  toon('jefe', 860, GROUND, .74, { t, face: lt > aj ? 'grin' : 'smile', look: -1, armL: lt > aj ? 1.4 : .1 });
};
// 8 · cierre
SC[8] = (lt, len, t) => closingScene(8, lt, len, t);
