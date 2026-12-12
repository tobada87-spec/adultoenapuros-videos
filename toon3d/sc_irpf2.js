// Vídeo: IRPF parte 2 — ¿cuándo te clava Hacienda en la renta?
const { THREE, V3, w } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
const T = { clava: w('clava'), renta: w('renta'), cada: w('cada'), empresa: w('empresa'), quita: w('quita'), adelanto: w('adelanto'), en: w('en', 1), cuentas: w('cuentas'), si: w('si'), mas: w('mas'), devuelven: w('devuelven'), si2: w('si', 1), menos: w('menos'), pagas: w('pagas'), cuando: w('cuando'), el: w('el', 0), dos: w('dos'), pagadores: w('pagadores'), cambiaste: w('cambiaste'), cobraste: w('cobraste'), paro: w('paro'), cada2: w('cada', 1), retuvo: w('retuvo'), unico: w('unico'), y: w('y'), juntarlo: w('juntarlo'), falta: w('falta'), la: w('solucion') - .16, solucion: w('solucion'), retenga: w('retenga'), porcentaje: w('porcentaje'), cobras: w('cobras', 1), pero: w('pero'), sustos: w('sustos'), y2: w('y', 1), vida: w('vida'), hijo: w('hijo'), contrato: w('contrato'), avisa: w('avisa'), ajuste: w('ajuste'), guardalo: w('guardalo') };
console.log(T);

E.shots([
  { t: 0, set: 'oficina', p: [1.0, 2.6, 6.8], p2: [.7, 2.5, 5.8], q: [.5, 2.1, -.6] },
  { t: T.cada - .1, set: 'estudio', p: [-1.2, 2.7, 9.6], p2: [-.8, 2.6, 8.8], q: [-.1, 1.3, -.4] },
  { t: T.en - .1, set: 'oficina', p: [-.6, 2.5, 5.6], p2: [-.3, 2.4, 4.8], q: [0, 2.2, -1.6] },
  { t: T.si - .1, set: 'estudio', p: [.8, 2.7, 9.6], p2: [.4, 2.6, 8.8], q: [-.1, 1.3, -.4] },
  { t: T.si2 - .1, set: 'estudio', p: [-1.4, 2.7, 9.6], p2: [-1.0, 2.6, 8.8], q: [-.1, 1.3, -.4] },
  { t: T.cuando - .1, set: 'salon', p: [1.4, 2.75, 5.6], p2: [1.15, 2.65, 4.8], q: [.6, 2.7, .6] },
  { t: T.el - .1, set: 'estudio', p: [0, 2.8, 9.4], p2: [0, 2.6, 8.4], q: [0, 1.8, 0] },
  { t: T.cada2 - .1, set: 'estudio', p: [-1.6, 2.6, 8.2], p2: [-.8, 2.5, 7.4], q: [0, 1.3, .3] },
  { t: T.y - .1, set: 'oficina', p: [1.0, 2.6, 7.2], p2: [.6, 2.5, 6.2], q: [.5, 2.0, -.6] },
  { t: T.la - .1, set: 'oficina', p: [-.9, 2.6, 7.4], p2: [-.5, 2.5, 6.6], q: [.4, 2.0, -.6] },
  { t: T.cobras - .1, set: 'salon', p: [-2.4, 2.6, 9.0], p2: [-1.4, 2.6, 8.2], q: [0, 2.0, .2] },
  { t: T.y2 - .1, set: 'salon', p: [.6, 2.9, 8.2], p2: [.4, 2.8, 7.4], q: [.3, 2.5, .4] },
  { t: T.avisa - .1, set: 'oficina', p: [1.0, 2.6, 7.2], p2: [.6, 2.5, 6.4], q: [.5, 2.0, -.6] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// cartel de la oficina (cambia: HACIENDA / TU EMPRESA)
const sign = E.officeSign('HACIENDA');
const signTxt = (s, bg, fg) => sign.redraw(() => { ctx.fillStyle = bg; rrect(6, 6, 548, 138, 26); ctx.fill(); text(s, 280, 78, 70, fg, { weight: 900 }); });
let curSign = '';
// pila de la nómina y Hacienda
const bld = E.auto(E.building(S.estudio.clone().add(V3(1.5, 0, -2.0)), 'HACIENDA', .6));
const stack = E.stack(12, S.estudio.clone().add(V3(-.5, 0, .7))); stack.g.scale.setScalar(1.6); E.auto(stack.g);
const pile = E.stack(12, S.estudio.clone().add(V3(.6, 0, -.6)), { r: .28 }); pile.g.scale.setScalar(1.3); E.auto(pile.g);
const backC = E.burst(12, S.estudio.clone().add(V3(1.5, 1.4, -1.4)), { seed: 41, spread: .7, up: [2.5, 4], fwd: 1.3 }); backC.coins.forEach(c => E.auto(c.m));
// pagadores
const payer = (e, s, c) => E.auto(E.card(420, 300, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 400, 280, 40); ctx.fill(); ctx.fillStyle = c; rrect(10, 10, 400, 70, [40, 40, 0, 0]); ctx.fill(); text(e, 210, 160, 100, '#000', { weight: 400 }); text(s, 210, 250, 46, '#1d2340', { weight: 900 }); }, { ppu: 360, billboard: true }));
const P1 = payer('🏢', 'Empresa 1', '#4dabf7'), P2 = payer('🏬', 'Empresa 2', '#cc5de8'), P3 = payer('🏛️', 'Paro (SEPE)', '#ff922b');
P1.mesh.position.copy(S.estudio).add(V3(-1.2, 2.5, 0)); P2.mesh.position.copy(S.estudio).add(V3(1.2, 2.5, 0)); P3.mesh.position.copy(S.estudio).add(V3(1.2, 2.5, 0));
const sA = E.stack(5, S.estudio.clone().add(V3(-1.2, 0, .4)), { r: .26 }), sB = E.stack(5, S.estudio.clone().add(V3(1.2, 0, .4)), { r: .26 }); [sA, sB].forEach(s => { s.g.scale.setScalar(1.3); E.auto(s.g); });
// tarjetas de cambios de vida
const life = [['👶', 'Un hijo'], ['📄', 'Otro contrato']].map(([e, s], i) => { const c = E.auto(E.card(380, 300, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 360, 280, 40); ctx.fill(); text(e, 190, 120, 120, '#000', { weight: 400 }); text(s, 190, 245, 48, '#1d2340', { weight: 900 }); }, { ppu: 400, billboard: true })); c.mesh.position.copy(S.salon).add(V3(i ? 1.0 : -.4, 3.3, 1.2)); return c; });

E.sfx.push(['boom', T.clava], ['coins', T.quita], ['pop', T.adelanto], ['ding', T.cuentas], ['coins', T.devuelven - .2], ['coins', T.pagas - .2], ['sad', T.pagas], ['boing', T.cuando], ['pop', T.dos], ['pop', T.cambiaste], ['pop', T.cobraste], ['coins', T.retuvo], ['boom', T.falta], ['ding', T.solucion], ['pop', T.retenga], ['ding', T.sustos], ['pop', T.hijo], ['pop', T.contrato], ['ding', T.ajuste], ['ding', T.guardalo]);
E.shake(T.clava, .1); E.shake(T.falta, .1);

const phoneHold = () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#8cf5c4'; rrect(-28, -85, 56, 108, 9); ctx.fill(); ctx.restore(); };
E.start({
  preview: .6,
  update(t) {
    const sh = E.shotAt(t);
    // oficina
    if ([0, 2, 8, 9, 12].includes(sh)) {
      const boss = sh === 9 || sh === 12, want = boss ? 'TU EMPRESA' : 'HACIENDA';
      if (curSign !== want) { signTxt(want, boss ? '#4dabf7' : '#ffd43b', '#1d2340'); curSign = want; }
      if (boss) E.put('jefe', 0, -1.95, { t, face: sh === 12 || t > T.porcentaje ? 'grin' : 'smile', talk: .3, look: 1, armR: sh === 12 ? UP[0] : .1, bendR: sh === 12 ? UP[1] : 0 }, { set: 'oficina' });
      else { const hm = sh !== 2, sw = hm ? Math.sin(P(t, (sh === 0 ? T.clava : T.falta) - .35, (sh === 0 ? T.clava : T.falta)) * Math.PI) : 0; E.put('hacienda', 0, -1.95, { t, face: hm ? 'grin' : 'smile', talk: .3, look: 1, armR: hm ? 2.6 - sw * 1.6 : .35, bendR: hm ? .3 : -1.9, holdR: hm ? () => { ctx.save(); ctx.rotate(-.3); rubberHammer(); ctx.restore(); } : () => { ctx.save(); ctx.scale(.9, .9); calcItem('RENTA'); ctx.restore(); } }, { set: 'oficina' }); }
      if (sh !== 2) E.put('alex', 1.3, .3, { t, face: boss ? (sh === 12 ? 'grin' : 'smile') : 'shock', sweat: !boss, talk: sh === 9 ? .6 : 0, look: -1, armL: boss ? (sh === 12 ? UP[0] : POINT[0]) : SCRATCH[0], bendL: boss ? (sh === 12 ? UP[1] : POINT[1]) : SCRATCH[1] }, { set: 'oficina' });
    }
    // estudio: adelantos cada mes / devoluciones
    if (sh === 1 || sh === 3 || sh === 4) {
      bld.visible = stack.g.visible = pile.g.visible = true;
      const sent = sh === 1 ? clamp((t - T.quita + .2) / (T.adelanto - T.quita + .3)) * 6 : 6;
      stack.set(12 - Math.floor(sent) + .001); pile.set(Math.floor(sent) + (sh === 4 ? 3 * eOut(P(t, T.pagas - .3, T.pagas + .2)) : 0) + (sh === 3 ? -3 * eOut(P(t, T.devuelven - .3, T.devuelven + .2)) : 0) + .001);
      if (sh === 3) backC.update(t, T.devuelven - .4, { suck: [T.devuelven + .2, () => S.estudio.clone().add(V3(-1.7, 1.3, 1.0))] });
      if (sh === 4) { const L = stack.g.children; for (let i = 3; i < 6; i++) { const k = eIO(P(t, T.pagas - .6 + (i - 3) * .1, T.pagas + (i - 3) * .1)); if (k <= 0 || k >= .98) continue; const m = L[i]; m.visible = true; const d = stack.g.worldToLocal(S.estudio.clone().add(V3(.6, 1.0, -.6))); m.position.copy(V3(0, .04 + i * .085, 0).lerp(d, k)); m.position.y += Math.sin(k * Math.PI); } }
      E.put('alex', -1.45, 1.0, { t, face: sh === 3 ? (t > T.devuelven ? 'grin' : 'smile') : sh === 4 ? (t > T.pagas - .2 ? 'sad' : 'worried') : 'worried', look: 1, armR: sh === 3 ? UP[0] : .1, bendR: sh === 3 ? UP[1] : 0 }, { set: 'estudio' });
    }
    // salón
    if (sh === 5 || sh === 10 || sh === 11 || sh === 13) {
      const o = { t, face: 'shock', look: 0 }; let aR = [.35, -1.9], hold = phoneHold;
      if (sh === 10) { o.face = t > T.sustos - .3 ? 'grin' : 'smile'; aR = [.1, 0]; hold = null; }
      if (sh === 11) { o.face = 'smile'; o.look = -.5; o.lookUp = .5; aR = [.1, 0]; hold = null; }
      if (sh === 13) { o.face = 'grin'; aR = WAVE(t); hold = null; }
      E.put('alex', .6, .6, { ...o, armR: aR[0], bendR: aR[1], holdR: hold }, { set: 'salon' });
      if (sh === 10 || sh === 13) { const wv = WAVE(t + .3); E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .5, look: 1, armR: sh === 13 ? wv[0] : UP[0], bendR: sh === 13 ? -wv[1] + .4 : UP[1] }, { set: 'salon' }); }
      if (sh === 11) life.forEach((c, i) => E.show(c, rise(t, [T.hijo, T.contrato][i] - .1), .8));
    }
    // pagadores
    if (sh === 6 || sh === 7) {
      E.show(P1, rise(t, T.dos - .1)); const p2k = rise(t, T.pagadores) * (1 - P(t, T.cobraste - .2, T.cobraste)); E.show(P2, p2k); E.show(P3, rise(t, T.cobraste));
      if (sh === 7) { [sA, sB].forEach((s, i) => { s.g.visible = true; s.set(2 * eOut(P(t, T.retuvo - .1 + i * .15, T.retuvo + .3 + i * .15)) + .001); }); }
      E.put('alex', 0, 1.0, { t, face: sh === 7 ? 'worried' : 'smile', look: sh === 6 ? (t > T.pagadores ? 1 : -1) : 0, still: true }, { set: 'estudio', s: .85 });
    }
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) { E.title(t, -1, ['HACIENDA', 'TE CLAVA 🔨'], { y: 600, size: 120, tOut: T.cada - .35 }); E.stamp(t, T.clava + .05, 'A PAGAR', 760, 1060, { size: 84, rot: -.18 }); E.flash(t, T.clava, .3); }
    if (sh === 1) { E.stamp(t, T.empresa, 'CADA MES', 540, 600, { col: '#4dabf7', size: 64 }); E.tag(t, T.adelanto - .1, 'ADELANTO', S.estudio.clone().add(V3(.6, 1.45, .2)), { col: '#ffd43b', size: 72 }); E.tag(t, T.cada + .3, 'tu nómina', S.estudio.clone().add(V3(-.5, 1.6, .7)), { size: 44 }); }
    if (sh === 2) E.stamp(t, T.cuentas - .1, 'RENTA = CUENTAS DE VERDAD 🧮', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 50 });
    if (sh === 3) E.stamp(t, T.devuelven - .1, 'ADELANTASTE DE MÁS → TE DEVUELVEN', 540, 500, { col: '#2f9e44', size: 42 });
    if (sh === 4) E.stamp(t, T.pagas - .1, 'ADELANTASTE DE MENOS → PAGAS', 540, 500, { size: 44 });
    if (sh === 5) E.title(t, T.cuando, ['¿CUÁNDO', 'TE CLAVA?'], { y: 620, size: 120 });
    if (sh === 6) E.stamp(t, T.dos, '2 PAGADORES', 540, 600, { col: '#ff922b', size: 72 });
    if (sh === 7) { E.tag(t, T.retuvo + .2, 'poquito', S.estudio.clone().add(V3(-1.2, 1.1, .4)), { size: 44, col: '#ffe066' }); E.tag(t, T.retuvo + .35, 'poquito', S.estudio.clone().add(V3(1.2, 1.1, .4)), { size: 44, col: '#ffe066' }); E.stamp(t, T.unico - .2, 'COMO SI FUERA TU ÚNICO SUELDO', 540, 600, { col: '#1d2340', size: 42 }); }
    if (sh === 8) { E.title(t, T.falta - .05, ['TE FALTA', 'POR PAGAR 😱'], { y: 600, size: 108 }); E.flash(t, T.falta, .3); }
    if (sh === 9) { E.stamp(t, T.solucion - .1, 'SOLUCIÓN 💡', 540, 560, { col: '#ffd43b', fg: '#1d2340', size: 70 }); E.stamp(t, T.porcentaje, 'PIDE QUE TE RETENGAN MÁS %', 540, 1500, { col: '#4dabf7', size: 46, rot: .03 }); }
    if (sh === 10) { E.stamp(t, T.cobras + .2, 'un poco menos cada mes', 540, 470, { col: '#1d2340', size: 48 }); E.stamp(t, T.sustos - .1, 'RENTA SIN SUSTOS 😌', 540, 590, { col: '#2f9e44', size: 64, rot: .04 }); }
    if (sh === 11) E.stamp(t, T.vida - .1, '¿CAMBIA TU VIDA?', 540, 1480, { col: '#cc5de8', size: 64 });
    if (sh === 12) E.stamp(t, T.avisa, 'AVISA A TU EMPRESA 📣', 540, 560, { col: '#4dabf7', size: 60 });
    if (t < T.cada - .2) E.stamp(t, .1, 'PARTE 2', 540, 425, { col: '#1d2340', size: 50, rot: 0 });
    if (sh === 13) E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y sígueme 👆'], { y: 640, size: 100, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' });
  },
});
