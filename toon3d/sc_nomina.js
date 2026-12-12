// Vídeo: Tu nómina traducida (2,5D) — metáfora del vaso: bruto lleno, deducciones = pajitas, neto = lo que queda
const { THREE, V3, w } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
const T = { elfico: w('elfico'), vamos: w('vamos'), minuto: w('minuto'), arriba: w('arriba'), devengos: w('devengos'), salario: w('salario'), mas: w('mas'), pluses: w('pluses'), todo: w('todo'), bruto: w('bruto'), abajo: w('abajo'), quitan: w('quitan'), deducciones: w('deducciones'), primero: w('primero'), seguridad: w('seguridad'), seis: w('seis'), ciento: w('ciento'), paga: w('paga'), medico: w('medico'), paro: w('paro'), pension: w('pension'), despues: w('despues'), irpf: w('irpf'), adelanto: w('adelanto'), renta: w('renta'), cuanto: w('cuanto'), porcentaje: w('porcentaje'), lo: w('queda') - .3, queda: w('queda'), neto: w('neto'), llega: w('llega'), cuenta: w('cuenta'), truco: w('truco'), irpf2: w('irpf', 1), bajo: w('bajo'), cuidado: w('cuidado'), pagar: w('pagar'), y: w('y', 2), alto: w('alto'), devuelven: w('devuelven'), pero: w('pero'), ano: w('ano'), guardalo: w('guardalo') };
console.log(T);

E.shots([
  { t: 0, set: 'salon', p: [1.4, 2.75, 5.6], p2: [1.1, 2.65, 4.7], q: [.6, 2.65, .6] },
  { t: T.vamos - .1, set: 'salon', p: [-2.6, 2.3, 7.8], p2: [-1.6, 2.3, 7.0], q: [-.2, 1.8, .2] },
  { t: T.arriba - .1, set: 'estudio', p: [0, 3.9, 6.8], p2: [0, 3.7, 5.9], q: [0, 3.4, -1.0] },
  { t: T.salario - .1, set: 'estudio', p: [-1.2, 3.0, 8.4], p2: [-.4, 2.9, 7.6], q: [0, 2.4, 0] },
  { t: T.todo - .15, set: 'estudio', p: [1.4, 2.5, 7.0], p2: [.9, 2.4, 6.2], q: [0, 1.5, 0] },
  { t: T.abajo - .1, set: 'estudio', p: [0, 2.2, 6.6], p2: [0, 2.2, 5.8], q: [0, 2.0, -1.0] },
  { t: T.primero - .1, set: 'estudio', p: [-1.8, 2.8, 7.8], p2: [-1.2, 2.7, 7.0], q: [0, 1.8, 0] },
  { t: T.paga - .1, set: 'estudio', p: [2.2, 2.6, 7.4], p2: [1.2, 2.5, 6.8], q: [0, 1.7, 0] },
  { t: T.despues - .1, set: 'estudio', p: [1.8, 2.8, 7.8], p2: [1.2, 2.7, 7.0], q: [0, 1.8, 0] },
  { t: T.cuanto - .1, set: 'estudio', p: [-1.6, 3.2, 9.6], p2: [-.9, 3.1, 8.8], q: [0, 1.4, .5] },
  { t: T.lo - .1, set: 'estudio', p: [0, 2.7, 7.4], p2: [0, 2.6, 6.4], q: [0, 1.7, 0] },
  { t: T.llega - .35, set: 'salon', p: [1.3, 2.6, 5.4], p2: [1.0, 2.6, 4.6], q: [.5, 2.5, .6] },
  { t: T.truco - .1, set: 'estudio', p: [-1.2, 2.7, 7.6], p2: [-.8, 2.6, 6.8], q: [0, 1.7, 0] },
  { t: T.cuidado - .1, set: 'oficina', p: [.9, 2.5, 7.8], p2: [.5, 2.4, 7.0], q: [.5, 1.9, -.8] },
  { t: T.y - .1, set: 'oficina', p: [-.7, 2.6, 7.8], p2: [-.3, 2.5, 7.0], q: [.5, 1.9, -.6] },
  { t: T.pero - .1, set: 'estudio', p: [0, 2.3, 6.2], p2: [0, 2.2, 5.4], q: [0, 2.1, 0] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// ---------- nómina (élfico ↔ castellano) ----------
const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
const rune = s => [...s].map(c => /[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(c) ? RUNES[(c.toLowerCase().charCodeAt(0) * 7) % RUNES.length] : c).join('');
function slipDraw(el, hl, tt) {
  const tr = s => el ? rune(s) : s, F = el ? '"Segoe UI Historic","Segoe UI Symbol","Segoe UI"' : FONT;
  const tx = (s, x, y, sz, c, al = 'left', wt = 800) => { ctx.font = `${wt} ${sz}px ${F}`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = c; ctx.fillText(s, x, y); };
  ctx.fillStyle = '#fff'; rrect(6, 6, 888, 1158, 34); ctx.fill();
  ctx.fillStyle = '#4dabf7'; rrect(6, 6, 888, 150, [34, 34, 0, 0]); ctx.fill(); tx(tr('NÓMINA'), 450, 82, 84, '#fff', 'center', 900);
  const sec = (y, title, col, rows, total, totC, key) => {
    if (hl === key) { ctx.fillStyle = 'rgba(255,212,59,' + (.35 + .15 * Math.sin(tt * 8)) + ')'; rrect(20, y - 50, 860, 90 + rows.length * 70 + 80, 26); ctx.fill(); }
    ctx.fillStyle = col; rrect(40, y - 36, 820, 72, 18); ctx.fill(); tx(tr(title), 70, y, 46, '#fff', 'left', 900);
    rows.forEach(([a, b], i) => { tx(tr(a), 70, y + 80 + i * 70, 42, '#343a40', 'left', 700); tx(b, 830, y + 80 + i * 70, 42, '#343a40', 'right', 800); });
    const ty = y + 80 + rows.length * 70; ctx.fillStyle = '#dee2e6'; ctx.fillRect(60, ty - 34, 780, 4); tx(tr(total[0]), 70, ty + 6, 44, totC, 'left', 900); tx(total[1], 830, ty + 6, 44, totC, 'right', 900);
  };
  sec(230, 'DEVENGOS (lo que ganas)', '#2f9e44', [['Salario base', '1.500,00'], ['Plus transporte', '150,00'], ['Antigüedad', '150,00']], ['BRUTO', '1.800,00'], '#2f9e44', 'dev');
  sec(640, 'DEDUCCIONES (lo que te quitan)', '#e03131', [['Seguridad Social 6,5 %', '−117,00'], ['IRPF 12 %', '−216,00']], ['TOTAL', '−333,00'], '#e03131', 'ded');
  if (hl === 'neto') { ctx.fillStyle = 'rgba(81,207,102,.35)'; rrect(20, 950, 860, 150, 26); ctx.fill(); }
  ctx.fillStyle = '#e6fcf5'; rrect(40, 970, 820, 110, 22); ctx.fill(); tx(tr('NETO (llega a tu cuenta)'), 70, 1025, 40, '#087f5b', 'left', 900); tx('1.467,00 €', 830, 1025, 50, '#087f5b', 'right', 900);
  tx(el ? '' : 'Ejemplo', 450, 1135, 26, '#adb5bd', 'center', 700);
}
const slip = E.auto(E.card(900, 1170, () => slipDraw(true, null, 0), { ppu: 300, lit: true, shadow: true }));

// ---------- vaso, bloques, pajitas ----------
const G0 = S.estudio.clone().add(V3(0, 0, .3));
const glass = E.auto(E.glass(G0, { r: .72, h: 2.3 }));
const blkBase = E.auto(E.box(1.0, .9, .9, '#4dabf7', .08, .6)), blkPlus = E.auto(E.box(1.0, .4, .9, '#ff922b', .08, .6));
const straw = (col, x, rz) => { const g = new THREE.Group(); E.scene.add(g); const m = E.mk(new THREE.CylinderGeometry(.06, .06, 3.2, 16), E.mat(col, .4), [0, 0, 0], [0, 0, 0], g); for (let i = 0; i < 6; i++) E.mk(new THREE.CylinderGeometry(.063, .063, .12, 16), E.mat('#ffffff', .4), [0, -1.2 + i * .5, 0], [0, 0, 0], g); g.userData = { x, rz }; return E.auto(g); };
const strawSS = straw('#e03131', .28, -.22), strawIR = straw('#7950f2', -.3, .24);
const placeStraw = (s, k, thin = 1) => { s.visible = k > .01; s.position.copy(G0).add(V3(s.userData.x, 1.75 + (1 - eOut(k)) * 3, 0)); s.rotation.z = s.userData.rz; s.scale.set(thin, 1, thin); };
const LV = t => { const fill = eIO(P(t, T.todo + .25, T.bruto + .3)), d = .0585 * eIO(P(t, T.seis, T.ciento + .3)) + .108 * eIO(P(t, T.adelanto, T.renta + .4)); return { fill, d }; };
const setGlass = t => { const { fill, d } = LV(t), plus = Math.max(0, .15 - d), base = .75 - Math.max(0, d - .15); const g = P(t, T.queda, T.neto + .2); glass.set([[base * fill, mix('#4dabf7', '#51cf66', g)], [plus * fill, mix('#ff922b', '#51cf66', g)]]); glass.g.visible = true; };
// iconos de la Seguridad Social
const icons = [['🏥', 'Médico', -.5, 1.15], ['💼', 'Paro', .12, 1.15], ['👵', 'Pensión', .74, 1.15]].map(([e, s, x, y]) => { const c = E.auto(E.card(360, 300, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 340, 280, 40); ctx.fill(); text(e, 180, 120, 120, '#000', { weight: 400 }); text(s, 180, 240, 52, '#1d2340', { weight: 900 }); }, { ppu: 380, billboard: true })); c.mesh.position.copy(S.estudio).add(V3(x, y, 1.5)); return c; });
// escalones: cuanto más ganas, más %
const stairs = E.auto(E.stairs(4, S.estudio.clone().add(V3(0, 0, .5)), { w: .85, h: .5, d: 1.2, cols: ['#4dabf7', '#3b8fd9', '#2f74b5', '#245c91'] }));
// notificación del banco
const noti = E.auto(E.card(900, 240, () => phoneCard(450, 120, 820, 1, 'Nómina ingresada', '+1.467,00 €'), { ppu: 330, billboard: true }));
noti.mesh.position.copy(S.salon).add(V3(.6, 3.55, 1.0));
// oficina: Hacienda + monedas que vuelven
E.officeSign('HACIENDA');
const back = E.burst(16, S.oficina.clone().add(V3(.2, 1.8, -1.2)), { seed: 33, spread: .8, up: [2.5, 4], fwd: 1.5 }); back.coins.forEach(c => E.auto(c.m));
const snailCard = E.auto(E.card(640, 520, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 620, 500, 44); ctx.fill(); ctx.fillStyle = '#e03131'; rrect(10, 10, 620, 110, [44, 44, 0, 0]); ctx.fill(); text('2027', 320, 68, 70, '#fff', { weight: 900 }); snail(330, 330, 2.0); text('1 año después…', 320, 455, 46, '#495057', { weight: 800 }); }, { ppu: 330, lit: true }));
snailCard.mesh.position.copy(S.estudio).add(V3(0, 2.1, 0));

E.sfx.push(['boing', .1], ['whoosh', T.vamos + .3], ['pop', T.minuto], ['ding', T.devengos], ['thud', T.salario + .1], ['thud', T.pluses], ['whoosh', T.todo + .1], ['pop', T.bruto], ['ding', T.deducciones], ['slurp', T.seis], ['pop', T.medico], ['pop', T.paro], ['pop', T.pension], ['slurp', T.adelanto], ['pop', T.porcentaje], ['ding', T.neto], ['ding', T.cuenta - .3], ['pop', T.truco], ['sad', T.pagar], ['coins', T.devuelven], ['boing', T.ano], ['ding', T.guardalo]);

E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // nómina gigante / en mano
    if (sh <= 2 || sh === 5) {
      slip.mesh.visible = true;
      if (sh <= 1) { // en el salón, delante de Alex; se da la vuelta al traducir
        const fl = sh === 1 ? eIO(P(t, T.vamos + .2, T.minuto)) : 0;
        slip.mesh.position.copy(S.salon).add(V3(sh === 1 ? .1 : .95, sh === 1 ? 1.9 : 1.5, 1.25)); slip.mesh.scale.setScalar(sh === 1 ? .32 : .27); slip.mesh.rotation.set(-.1, fl * Math.PI * 2, sh === 0 ? Math.sin(t * 3) * .05 : 0);
        slip.redraw(slipDraw, fl < .25, null, t);
      } else { slip.mesh.position.copy(S.estudio).add(V3(0, 2.5, -1.0)); slip.mesh.scale.setScalar(1); slip.mesh.rotation.set(0, 0, 0); slip.redraw(slipDraw, false, sh === 2 ? (t > T.devengos - .2 ? 'dev' : null) : (t > T.deducciones - .2 ? 'ded' : null), t); }
    }
    // salón
    if (sh <= 1 || sh === 11 || sh === 16) {
      const o = { t, face: 'shock', look: 0, lookUp: 0 }; let aR = [.55, -1.75], aL = [.55, -1.75], hold = null;
      if (sh === 0) { o.face = t < T.elfico ? 'worried' : 'shock'; o.sweat = t > T.elfico; }
      if (sh === 1) { o.face = t > T.minuto ? 'grin' : 'worried'; o.look = -1; }
      if (sh === 11) { o.face = 'grin'; aR = [.35, -1.9]; aL = [.1, 0]; o.lookUp = .4; hold = () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#8cf5c4'; rrect(-28, -85, 56, 108, 9); ctx.fill(); ctx.restore(); }; }
      if (sh === 16) { o.face = 'grin'; aR = WAVE(t); aL = [.1, 0]; }
      E.put('alex', .6, .6, { ...o, armR: aR[0], bendR: aR[1], armL: aL[0], bendL: aL[1], holdR: hold }, { set: 'salon' });
      if (sh === 1 || sh === 16) { const wv = WAVE(t + .3); E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: sh === 1 ? .7 : .3, look: 1, armR: sh === 1 ? 1.2 : wv[0], bendR: sh === 1 ? -.6 : -wv[1] + .4, holdR: sh === 1 ? () => { ctx.save(); ctx.scale(.9, .9); magnifier(); ctx.restore(); } : null }, { set: 'salon' }); }
      
    }
    // bloques que caen al vaso
    if (sh === 3 || sh === 4) {
      setGlass(t);
      const drop = eIO(P(t, T.todo + .05, T.todo + .5));
      [[blkBase, T.salario + .1, 2.9], [blkPlus, T.pluses, 3.55]].forEach(([b, t0, y0]) => { const k = P(t, t0, t0 + .35); b.visible = k > 0 && drop < .95; b.position.copy(G0).add(V3(0, y0 + (1 - eOut(k)) * 3 - drop * 2.6, 0)); b.scale.setScalar(Math.max(.001, 1 - drop * .7)); b.rotation.y = .3 + drop; });
    }
    if (sh >= 6 && sh <= 10 && sh !== 9) { setGlass(t); placeStraw(strawSS, P(t, T.primero, T.seguridad + .3)); }
    if (sh === 8 || sh === 10) placeStraw(strawIR, P(t, T.despues + .2, T.irpf + .3));
    if (sh === 7) icons.forEach((c, i) => { const k = rise(t, [T.medico, T.paro, T.pension][i] - .1); E.show(c, k, .62); });
    if (sh === 9) { stairs.g.visible = true; stairs.steps.forEach((s, i) => { const k = eOut(P(t, T.cuanto + i * .15, T.cuanto + .35 + i * .15)); s.scale.y = Math.max(.001, k); }); }
    if (sh === 12) { setGlass(T.renta + 1); placeStraw(strawIR, P(t, T.irpf2 - .2, T.irpf2 + .2), .45); strawSS.visible = false; }
    // oficina
    if (sh === 13 || sh === 14) {
      const pay = sh === 13;
      E.put('hacienda', 0, -1.95, { t, face: pay ? 'smile' : 'neutral', talk: .4, armR: pay ? REACH[0] : .9, bendR: pay ? REACH[1] : -.6, look: 1 }, { set: 'oficina' });
      E.put('alex', 1.3, .3, { t, face: pay ? (t > T.pagar ? 'shock' : 'worried') : (t > T.devuelven + .6 ? 'grin' : 'smile'), sweat: pay && t > T.pagar, look: -1, armL: pay ? SCRATCH[0] : REACH[0], bendL: pay ? SCRATCH[1] : REACH[1] }, { set: 'oficina' });
      if (!pay) back.update(t, T.devuelven - .1, { suck: [T.devuelven + .45, () => S.oficina.clone().add(V3(1.2, 1.6, .4))] });
    }
    if (sh === 15) { const k = rise(t, T.pero); E.show(snailCard, k); snailCard.mesh.rotation.y = Math.sin(t * 1.5) * .12; }
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) E.title(t, -1, ['TU NÓMINA', 'EN ÉLFICO 🧝'], { y: 640, size: 112, tOut: T.vamos - .3 });
    if (sh === 1) E.stamp(t, T.minuto - .1, 'EN 1 MINUTO ⏱️', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 64 });
    if (sh === 2) E.stamp(t, T.devengos, 'ARRIBA: LO QUE GANAS', 540, 1560, { col: '#2f9e44', size: 52, rot: .03 });
    if (sh === 3) { E.tag(t, T.salario + .3, 'Salario base', G0.clone().add(V3(.9, 2.9, .5)), { size: 50 }); E.tag(t, T.pluses + .1, '+ pluses', G0.clone().add(V3(-.9, 3.6, .5)), { size: 50, col: '#ffe8cc' }); }
    if (sh === 4) E.tag(t, T.bruto - .2, 'BRUTO', G0.clone().add(V3(0, 2.75, 0)), { size: 90, col: '#ffd43b' });
    if (sh === 5) E.stamp(t, T.deducciones, 'ABAJO: LO QUE TE QUITAN', 540, 520, { col: '#e03131', size: 50, rot: -.03 });
    if (sh === 6) { E.tag(t, T.seguridad + .2, 'Seguridad Social', G0.clone().add(V3(0, 2.75, .8)), { size: 46, col: '#ffc9c9' }); E.stamp(t, T.seis, '≈ 6,5 %', 540, 1450, { size: 80 }); }
    if (sh === 8) { E.tag(t, T.irpf, 'IRPF', G0.clone().add(V3(0, 2.75, .8)), { size: 60, col: '#d0bfff' }); E.stamp(t, T.adelanto, 'ADELANTO DE LA RENTA', 540, 1450, { col: '#7950f2', size: 52 }); }
    if (sh === 9) { [64, 84, 104, 128].forEach((sz, i) => E.tag(t, T.ganas ?? (T.cuanto + .3 + i * .25), '%', stairs.top(i).add(V3(0, .45, 0)), { size: sz, col: '#ff6b6b' })); E.stamp(t, T.porcentaje, 'MÁS SUELDO = MÁS %', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 56 }); E.stamp(t, T.porcentaje + .5, 'pero solo del tramo de más', 540, 1500, { col: '#1d2340', size: 40, rot: .03 }); }
    if (sh === 11) phoneCard(540, 620, 820, rise(t, T.cuenta - .35), 'Nómina ingresada', '+1.467,00 €');
    if (sh === 10) E.tag(t, T.neto - .2, 'NETO ✅', G0.clone().add(V3(0, 2.3, .6)), { size: 92, col: '#69db7c', glow: 20 });
    if (sh === 12) { E.stamp(t, T.truco, 'TRUCO 💡', 540, 560, { col: '#ffd43b', fg: '#1d2340', size: 70 }); E.tag(t, T.bajo - .1, 'IRPF muy bajo', G0.clone().add(V3(0, .3, .9)), { size: 54, col: '#d0bfff' }); }
    if (sh === 13) E.stamp(t, T.pagar, 'EN LA RENTA: A PAGAR 😬', 540, 560, { size: 54 });
    if (sh === 14) E.stamp(t, T.devuelven, 'TE LO DEVUELVEN 🙌', 540, 560, { col: '#2f9e44', size: 58 });
    if (sh === 15) E.stamp(t, T.ano - .1, '…PERO TARDA 1 AÑO', 540, 1450, { col: '#ff922b', size: 58 });
    if (sh === 16) E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y sígueme 👆'], { y: 640, size: 100, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' });
  },
});
