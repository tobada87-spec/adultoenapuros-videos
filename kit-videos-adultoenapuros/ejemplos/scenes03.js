// ---------- vídeo 3 · la paga extra ----------
THEMES = [
  ['#151a33', '#0b0d18', '#e03131'], ['#1d1b2e', '#0d0c16', '#ffd43b'], ['#0d1f33', '#060d18', '#4dabf7'], ['#2a1d08', '#100b04', '#fab005'],
  ['#0c2a22', '#05120e', '#51cf66'], ['#25123a', '#0d0716', '#cc5de8'], ['#0f2630', '#060f14', '#3bc9db'], ['#151a33', '#0b0d18', '#ffd43b'],
];
WALLS = [
  ['#33407a', '#161c3a'], ['#4b4f73', '#1e2036'], ['#2f5f8a', '#13283d'], ['#6b4a26', '#2a1a0b'],
  ['#2a6b58', '#0f3128'], ['#4a2d7a', '#1c1033'], ['#2a6474', '#102a33'], ['#33407a', '#161c3a'],
];
DECOR = { 0: 'sofa', 1: 'plants', 5: 'sofa', 6: 'plants', 7: 'sofa' };
const SC = [];
// 0 · te ingresan la paga extra... ¿esto es todo?
SC[0] = (lt, len, t) => {
  const di = wt(0, 'diciembre', 0, .6), pa = wt(0, 'paga', 0, 2), pi = wt(0, 'piensas', 0, 3.3), to = wt(0, 'todo', 0, 4.2), re = wt(0, 'resto', 0, 5.6);
  snow(t, P(lt, 0, .6));
  text('🎄 DICIEMBRE', 540, 560, 76, '#fff', { weight: 900, scale: pop(lt, di), stroke: 12, alpha: 1 - P(lt, pa - .4, pa - .1) });
  phoneCard(540, 570, 760, pop(lt, pa), '🔔 Paga extra', '+ 1.050,00 €');
  if (lt > to) { // expectativa tachada
    const k = pop(lt, to);
    ctx.save(); ctx.translate(540, 705); ctx.scale(k, k); ctx.rotate(-.04);
    ctx.fillStyle = '#fff3bf'; rrect(-300, -46, 600, 92, 20); ctx.fill();
    text('Yo esperaba: 1.600 € 🤔', 0, 3, 44, '#e67700', { weight: 900 }); ctx.restore();
  }
  const shock = lt > to - .2;
  toon('alex', 540, GROUND, .9, {
    t, face: lt < pa ? 'smile' : lt < pi ? 'grin' : shock ? 'shock' : 'neutral', sweat: lt > re, jump: lt > pa && lt < pa + .6 ? Math.sin(P(lt, pa, pa + .6) * Math.PI) * .3 : 0,
    armR: HOLD[0], bendR: HOLD[1], holdR: () => { ctx.save(); ctx.rotate(-.2); ctx.scale(.55, .55); phoneItem(120); ctx.restore(); },
    armL: lt > re - .2 ? SCRATCH[0] : .1, bendL: lt > re - .2 ? SCRATCH[1] : 0,
  });
  if (lt > re) qmarks(800, 820, t, P(lt, re, re + .5), 2);
};
// 1 · Tranquilo, nadie te ha robado. Tres motivos.
SC[1] = (lt, len, t) => {
  const na = wt(1, 'nadie', 0, .9), ro = wt(1, 'robado', 0, 1.6), tr = wt(1, 'tres', 0, 2.6);
  pill('🕵️ Nadie te ha robado', 540, 560, 56, '#1c2233', '#fff', P(lt, na - .1, na + .2) * (1 - P(lt, tr - .3, tr)), pop(lt, na));
  text('3 MOTIVOS', 540, 600, 110, '#ffd43b', { weight: 900, stroke: 14, scale: pop(lt, tr) });
  [0, 1, 2].forEach(k => badge(String(k + 1), 300 + k * 240, 760, pop(lt, tr + .3 + k * .2), ['#ff8787', '#ffd43b', '#8ce99a'][k]));
  const [lR, lB] = pose(lt, [[0, ...DOWN], [.1, 2.0, -.2], [tr - .2, ...UP]]);
  toon('lucia', 760, GROUND, .86, { t, face: 'smile', talk: .5, look: -1, armL: .1, armR: lR, bendR: lB });
  toon('alex', 300, GROUND, .86, { t, face: lt < ro ? 'worried' : 'neutral', look: 1, armL: lt < ro ? SCRATCH[0] : .1, bendL: lt < ro ? SCRATCH[1] : 0 });
};
// 2 · motivo 1: solo salario base, sin pluses
SC[2] = (lt, len, t) => {
  const en = wt(2, 'entero', 0, 2.5), so = wt(2, 'solo', 0, 3.6), ba = wt(2, 'base', 0, 4.6), pl = wt(2, 'pluses', 0, 5.3), co = wt(2, 'convenio', 0, 7.6);
  badge('1', 150, 560, pop(lt, .2), '#ff8787');
  const ck = pop(lt, .4);
  if (ck > 0) {
    ctx.save(); ctx.translate(560, 720); ctx.scale(ck, ck);
    ctx.fillStyle = '#fff'; ctx.shadowColor = '#0007'; ctx.shadowBlur = 24; rrect(-300, -200, 600, 400, 24); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#e03131'; rrect(-300, -200, 600, 80, 24); ctx.fill(); ctx.fillRect(-300, -150, 600, 30);
    text('🎁 PAGA EXTRA', 0, -158, 44, '#fff', { weight: 900 });
    const rows = [['Salario base', '#2b2f45', false], ['Plus transporte', '#868e96', true], ['Plus idiomas', '#868e96', true], ['Plus productividad', '#868e96', true]];
    rows.forEach(([s, c, gone], k) => {
      const y = -70 + k * 72, f = gone ? P(lt, pl + k * .25, pl + k * .25 + .9) : 0;
      ctx.save(); ctx.globalAlpha *= 1 - f; ctx.translate(f * (k % 2 ? 500 : -500), -f * 260); ctx.rotate(f * (k % 2 ? 1 : -1));
      text((gone ? '➕ ' : '✅ ') + s, -250, y, 40, c, { align: 'left', weight: 800 });
      ctx.restore();
    });
    ctx.restore();
  }
  pill('📘 Depende de tu convenio', 540, 990, 50, '#1864ab', '#fff', P(lt, co - .1, co + .2), pop(lt, co));
  toon('lucia', 210, GROUND, .78, { t, face: lt > pl ? 'grin' : 'smile', look: 1, lookUp: .4, armR: REACH[0], bendR: -.4, holdR: magnifier, talk: lt < pl ? .4 : 0 });
  toon('alex', 880, GROUND, .78, { t, face: lt > pl ? 'shock' : lt > en ? 'worried' : 'neutral', look: -1, lookUp: .4, sweat: lt > pl });
};
// 3 · motivo 2: Hacienda se apunta a la fiesta (IRPF)
SC[3] = (lt, len, t) => {
  const ha = wt(3, 'hacienda', 0, .7), fi = wt(3, 'fiesta', 0, 2.4), ir = wt(3, 'irpf', 0, 4.2), me = wt(3, 'mes', 0, 5.8);
  badge('2', 150, 560, pop(lt, .2), '#ffd43b');
  // confeti de fiesta
  if (lt > fi) for (let i = 0; i < 40; i++) { const f = (lt - fi) * (.6 + (i % 5) * .12), x = (i * 97.3) % W, y = -40 + f * 600 + ((i * 53) % 300) - 300; if (y < 480 || y > 1400) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(f * 5 + i); ctx.fillStyle = PROD[i % PROD.length]; ctx.fillRect(-8, -4, 16, 8); ctx.restore(); }
  const [hx, hw] = walkX(lt, ha - .2, 1250, 780, 1.2);
  const grab = P(lt, ir - .4, ir + .3), took = grab >= 1;
  // Alex con su turrón (la paga)
  toon('alex', 300, GROUND, .86, { t, face: took ? 'shock' : lt > ha ? 'worried' : 'grin', look: 1, sweat: took,
    armR: HOLD[0], bendR: HOLD[1], holdR: () => { ctx.save(); ctx.rotate(-.1); turron(170); if (took) { ctx.fillStyle = WALLS[3][0]; ctx.fillRect(25, -50, 70, 100); } ctx.restore(); } });
  toon('hacienda', hx, GROUND, .86, { t, walk: hw, face: lt > fi ? 'grin' : 'smile', look: -1,
    armL: lt > ir - .4 ? lerp(.1, REACH[0], eIO(grab)) : .1, bendL: 0,
    holdL: took ? () => { ctx.save(); ctx.scale(.5, .5); turron(120); ctx.restore(); } : null, armR: lt > fi ? WAVE(t)[0] : .1, bendR: lt > fi ? WAVE(t)[1] : 0 });
  const [hhx, hhy] = headXY(hx, GROUND, .86, t); santaHat(hhx, hhy, .86);
  pill('🏛️ HACIENDA', hx, 600, 48, '#495057', '#fff', P(lt, ha, ha + .3) * (1 - P(lt, ir - .3, ir)), 1);
  pill('✂️ Retención de IRPF', 540, 600, 54, '#e03131', '#fff', P(lt, ir - .1, ir + .2), pop(lt, ir));
  pill('igual que cada mes 📅', 540, 710, 46, '#1c2233', '#fff', P(lt, me - .3, me), pop(lt, me - .2));
};
// 4 · motivo 3: empezaste a mitad de año
SC[4] = (lt, len, t) => {
  const em = wt(4, 'empezaste', 0, .9), mi = wt(4, 'mitad', 0, 2.3), pa = wt(4, 'parte', 0, 3.8), me = wt(4, 'meses', 0, 4.8);
  badge('3', 150, 560, pop(lt, .2), '#8ce99a');
  calendarCard(560, 660, 500, i => i >= 6 ? P(lt, mi + (i - 6) * .18, mi + (i - 6) * .18 + .3) : 0, pop(lt, em - .2));
  pill('🗓️ Solo cobras lo trabajado', 540, 900, 44, '#2b8a3e', '#fff', P(lt, pa - .1, pa + .2), pop(lt, pa));
  const [aR, bR] = pose(lt, [[0, ...DOWN], [em, ...POINT], [pa, ...DOWN]]);
  toon('alex', 190, GROUND, .74, { t, face: lt > me ? 'neutral' : 'smile', look: 1, lookUp: .5, armR: aR, bendR: bR });
  toon('lucia', 900, GROUND, .74, { t, face: 'smile', talk: .4, look: -1, lookUp: .5 });
};
// 5 · doce pagas: ya te la han dado a cachitos
SC[5] = (lt, len, t) => {
  const oj = wt(5, 'ojo', 0, .4), dc = wt(5, 'doce', 0, 1.4), ca = wt(5, 'cachitos', 0, 4.4), so = wt(5, 'sorpresa', 0, 6.6), ga = wt(5, 'gastado', 0, 8.6);
  const hideA = 1 - P(lt, so - .5, so - .2);
  pill('👀 OJO', 540, 540, 64, '#ffd43b', '#1d2340', P(lt, oj - .1, oj + .2) * (1 - P(lt, dc - .3, dc)), pop(lt, oj));
  pill('12 pagas = la extra va repartida', 540, 545, 44, '#cc5de8', '#fff', P(lt, dc - .1, dc + .2) * hideA, pop(lt, dc));
  // 12 meses: en cada uno cae un cachito de la extra
  const M = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  if (hideA > 0) M.forEach((m, i) => {
    const st = dc + .6 + i * (ca + .4 - dc - .6) / 12, x = 175 + (i % 6) * 146, y0 = 660 + Math.floor(i / 6) * 140;
    const bk = pop(lt, dc + .3 + i * .04); if (bk <= 0) return;
    ctx.save(); ctx.globalAlpha *= hideA; ctx.translate(x, y0); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(255,255,255,.14)'; rrect(-62, -62, 124, 124, 18); ctx.fill();
    text(m, 0, -34, 36, '#fff', { weight: 900 });
    const f = eBack(P(lt, st, st + .35)); if (f > 0) { ctx.translate(0, 18 - (1 - Math.min(1, f)) * 80); ctx.scale(f, f); turron(84); }
    ctx.restore();
  });  // caja de regalo vacía
  const gk = pop(lt, so - .2), op = eOut(P(lt, so + .5, so + 1.1));
  if (gk > 0) {
    ctx.save(); ctx.translate(540, 820); ctx.scale(gk, gk);
    giftBox(0, 0, 1.4, op);
    if (op > .5) { text('🕸️', 0, -80 - op * 60, 70, '#fff', { weight: 400, alpha: op }); text('VACÍA', 0, -230, 64, '#fff', { weight: 900, stroke: 10, alpha: P(lt, so + .9, so + 1.2) }); }
    ctx.restore();
  }
  const laugh = lt > ga;
  toon('alex', 260, GROUND, .74, { t, face: lt > so + .9 ? 'shock' : 'smile', sweat: lt > so + .9, look: 1, armL: lt > so + .9 ? SCRATCH[0] : .1, bendL: lt > so + .9 ? SCRATCH[1] : 0 });
  toon('lucia', 830, GROUND, .74, { t, face: laugh ? 'grin' : 'smile', look: -1, jump: laugh ? Math.abs(Math.sin(t * 9)) * .1 : 0, tilt: laugh ? Math.sin(t * 9) * .06 : 0, armR: laugh ? 2.4 : .1, bendR: laugh ? .8 : 0, talk: laugh ? 0 : .3 });
  if (laugh) ['JAJA', 'JAJAJA'].forEach((s, k) => text(s, [690, 890][k], [850, 770][k] + Math.sin(t * 6 + k) * 10, [50, 54][k], ['#ffd43b', '#ff8fab'][k], { weight: 900, stroke: 8, scale: pop(lt, ga + k * .2) }));
};
// 6 · consejo: aparta un trozo para la cuesta de enero
SC[6] = (lt, len, t) => {
  const cn = wt(6, 'consejo', 0, .2), rg = wt(6, 'regalos', 0, 1.6), ap = wt(6, 'aparta', 0, 2.2), cu = wt(6, 'cuesta', 0, 3.4), yo = wt(6, 'yo', 0, 4.8), ag = wt(6, 'agradecera', 0, 6.5);
  pill('💡 CONSEJO', 540, 540, 60, '#ffd43b', '#1d2340', P(lt, cn - .1, cn + .2) * (1 - P(lt, cu - .3, cu)), pop(lt, cn));
  // la cuesta de enero (detrás)
  const mk = eOut(P(lt, cu - .2, cu + .4)) * (1 - P(lt, yo - .3, yo));
  if (mk > 0) { ctx.save(); ctx.globalAlpha *= mk; poly([[140, 900], [540, 600], [940, 900]], '#ced4da'); poly([[420, 690], [540, 600], [660, 690]], '#fff'); ctx.restore(); }
  pill('⛰️ Cuesta de enero', 540, 530, 54, '#1864ab', '#fff', mk, pop(lt, cu));
  // regalos vs hucha
  const gk = pop(lt, rg) * (1 - P(lt, cu - .3, cu));
  if (gk > 0) { giftBox(330, 760, .7 * gk, 0); giftBox(470, 790, .55 * gk, 0); }
  const pk = pop(lt, ap) * (1 - P(lt, yo - .3, yo));
  if (pk > 0) { piggy(780, 800, 1.2 * pk); text('ENERO', 780, 690, 44, '#fff', { weight: 900, stroke: 8, alpha: pk }); }
  for (let k = 0; k < 3; k++) { const f = P(lt, ap + .3 + k * .35, ap + .9 + k * .35); if (f <= 0 || f >= 1) continue; ctx.save(); ctx.translate(lerp(560, 780, f), lerp(900, 740, f) - Math.sin(f * Math.PI) * 120); ctx.rotate(f * 3); turron(70); ctx.restore(); }  // Alex de diciembre y Alex de enero chocan los cinco
  const hf = lt > yo;
  if (!hf) toon('alex', 540, GROUND, .86, { t, face: 'smile', armR: lt > ap ? REACH[0] : .1, bendR: lt > ap ? -.3 : 0 });
  else {
    const hi = P(lt, ag - .8, ag - .3), x1 = lerp(330, 400, hi), x2 = lerp(750, 680, hi);
    toon('alex', x1, GROUND, .8, { t, face: 'grin', look: 1, armR: 2.5, bendR: .1 });
    toon('alex', x2, GROUND, .8, { t, face: 'grin', look: -1, armL: 2.5, bendL: .1 });
    const [hx, hy] = headXY(x2, GROUND, .8, t); scarf(hx, hy, .8);
    text('Yo de diciembre', 330, 620, 40, '#fff', { weight: 900, stroke: 8, scale: pop(lt, yo) });
    text('Yo de enero 🥶', 750, 620, 40, '#a5d8ff', { weight: 900, stroke: 8, scale: pop(lt, yo + .3) });
    if (hi >= 1) text('✋ ¡GRACIAS!', 540, 760, 64, '#ffd43b', { weight: 900, stroke: 10, scale: pop(lt, ag - .3) });
  }
};
// 7 · cierre
SC[7] = (lt, len, t) => closingScene(7, lt, len, t);
