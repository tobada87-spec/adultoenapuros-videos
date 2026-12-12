// Vídeo: presentación del canal Adulto en Apuros
const { THREE, V3, w, mk, mat } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
const T = {
  nadie: w('nadie'), renta: w('renta'), irpf: w('irpf'), quitan: w('quitan'), sueldo: w('sueldo'),
  en: w('en'), instituto: w('instituto'), raices: w('raices'), pero: w('pero'), contrato: w('contrato'), alquiler: w('alquiler'),
  tranquilo: w('tranquilo'), unico: w('unico'), por: w('por', 1), nace: w('nace'), adulto: w('adulto'),
  aqui: w('aqui'), minutos: w('minutos'), dibujos: w('dibujos'), nomina: w('nomina'), renta2: w('renta', 1), invertir: w('invertir'), alquiler2: w('alquiler', 1), hipoteca: w('hipoteca'),
  sin: w('sin'), sin2: w('sin', 1), humor: w('humor'), sigueme: w('sigueme'), comentarios: w('comentarios'), pedido: w('pedido'), video: w('video'),
};
console.log(T);

E.shots([
  { t: 0, set: 'estudio', p: [0, 2.5, 8.4], p2: [0, 2.4, 7.4], q: [0, 1.9, 0] },
  { t: T.en - .1, set: 'estudio', p: [-.6, 2.5, 8.4], p2: [-.4, 2.4, 7.6], q: [-.2, 2.0, -1] },
  { t: T.tranquilo - .1, set: 'salon', p: [-.4, 2.7, 6.6], p2: [-.3, 2.6, 5.8], q: [-.3, 2.1, 0] },
  { t: T.por - .1, set: 'salon', p: [0, 2.6, 9.6], p2: [0, 2.7, 8.6], q: [0, 2.4, 0] },
  { t: T.aqui - .1, set: 'estudio', p: [0, 3.3, 10.2], p2: [0, 3.2, 9.6], q: [0, 2.9, 0] },
  { t: T.sin - .1, set: 'salon', p: [.6, 2.7, 6.8], p2: [.4, 2.6, 6.0], q: [-.2, 2.1, 0] },
  { t: T.sigueme - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

const card = (e, s, col, wpx = 360, hpx = 300) => E.auto(E.card(wpx, hpx, () => { ctx.fillStyle = '#fff'; rrect(10, 10, wpx - 20, hpx - 20, 40); ctx.fill(); ctx.fillStyle = col; rrect(10, 10, wpx - 20, 56, [40, 40, 0, 0]); ctx.fill(); text(e, wpx / 2, hpx * .47, 110, '#000', { weight: 400 }); text(s, wpx / 2, hpx - 52, 44, '#1d2340', { weight: 900 }); }, { ppu: 400, billboard: true }));
// gancho: renta, IRPF, sueldo
const hook = [['🧾', 'Renta', '#4dabf7'], ['🏛️', 'IRPF', '#ffd43b'], ['💸', 'Tu sueldo', '#ff6b6b']].map(([e, s, c]) => card(e, s, c));
const stack = E.stack(10, S.estudio.clone().add(V3(.15, 0, 1.2))); stack.g.scale.setScalar(1.1); E.auto(stack.g);
const fly = E.burst(8, S.estudio.clone().add(V3(.15, .7, 1.2)), { seed: 9, spread: 1.2, up: [4, 6], fwd: .6 }); fly.coins.forEach(c => E.auto(c.m));
// pizarra del instituto y contrato
const board = E.auto(E.card(720, 470, () => { ctx.fillStyle = '#7a4a2a'; rrect(0, 0, 720, 470, 18); ctx.fill(); ctx.fillStyle = '#1f4d3a'; rrect(20, 20, 680, 430, 10); ctx.fill(); text('√144 = 12', 360, 170, 110, '#f8f9fa', { weight: 700 }); text('x² + 2x = 8', 360, 330, 80, '#ffe066', { weight: 700 }); }, { ppu: 300, lit: true }));
board.mesh.position.copy(S.estudio).add(V3(-.3, 2.3, -1.4));
const contract = E.auto(E.card(300, 380, () => { ctx.translate(150, 190); ctx.scale(1.9, 1.9); doc(0, 0, 1); ctx.setTransform(1, 0, 0, 1, 0, 0); }, { ppu: 380, billboard: true }));
// logo del canal
const logo = E.auto(E.card(900, 330, () => { ctx.fillStyle = '#ffd43b'; rrect(10, 10, 880, 310, 50); ctx.fill(); ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 12; rrect(26, 26, 848, 278, 40); ctx.stroke(); text('ADULTO', 450, 115, 120, '#1d2340', { weight: 900 }); text('EN APUROS 😅', 450, 235, 96, '#e03131', { weight: 900 }); }, { ppu: 380, billboard: true }));
// temas
const TOP = [['🧾', 'Nómina', '#4dabf7', 'nomina'], ['🏛️', 'Renta', '#ffd43b', 'renta2'], ['📈', 'Invertir', '#20c997', 'invertir'], ['🏠', 'Alquiler', '#cc5de8', 'alquiler2'], ['🏦', 'Hipoteca', '#ff922b', 'hipoteca']];
const topics = TOP.map(([e, s, c]) => card(e, s, c));
const TPOS = [[-1.2, 4.05], [0, 4.05], [1.2, 4.05], [-.6, 3.0], [.6, 3.0]];

E.sfx.push(['boom', .05], ['pop', T.renta], ['pop', T.irpf], ['coins', T.quitan], ['sad', T.sueldo], ['ding', T.raices], ['boing', T.contrato], ['ding', T.tranquilo], ['whoosh', T.nace], ['party', T.adulto], ['pop', T.minutos], ['pop', T.dibujos], ...TOP.map(x => ['pop', T[x[3]]]), ['boing', T.sin], ['boing', T.sin2], ['party', T.humor], ['ding', T.comentarios], ['ding', T.pedido]);
E.flash; E.shake(.05, .08);

E.start({
  preview: 1.0,
  update(t) {
    const sh = E.shotAt(t);
    if (sh === 0) {
      E.put('alex', -.75, .4, { t, face: t > T.quitan ? 'shock' : 'worried', sweat: t > T.quitan, look: 1, armL: SCRATCH[0], bendL: SCRATCH[1] }, { set: 'estudio' });
      [T.renta, T.irpf, T.quitan].forEach((t0, i) => { const c = hook[i]; E.show(c, rise(t, t0 - .1), 1.0); c.mesh.position.copy(S.estudio).add(V3(.5, 3.2 - i * .85 + Math.sin(t * 2 + i) * .04, 1.4)); });
      stack.g.visible = true; stack.set(10 - 6 * eOut(P(t, T.quitan - .1, T.quitan + .4)) + .001); fly.update(t, T.quitan - .1);
    }
    if (sh === 1) {
      E.show(board, rise(t, T.en - .05));
      const ck = rise(t, T.contrato - .1); if (ck > .01) { E.show(contract, ck, .9); contract.mesh.position.copy(S.estudio).add(V3(.45, 2.2, 1.2)); }
      E.put('alex', -1.0, .6, { t, face: t > T.pero ? 'worried' : 'smile', look: t > T.contrato ? 1 : -.3, lookUp: t < T.pero ? .4 : 0, armR: t > T.contrato ? POINT[0] : .1, bendR: t > T.contrato ? POINT[1] : 0 }, { set: 'estudio' });
    }
    if (sh === 2) {
      E.put('alex', .6, .6, { t, face: t > T.unico - .2 ? 'grin' : 'worried', look: -1 }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .5, look: 1, armR: REACH[0], bendR: REACH[1] }, { set: 'salon' });
    }
    if (sh === 3) {
      const k = rise(t, T.adulto - .15, .45); E.show(logo, k, 1.15); logo.mesh.position.copy(S.salon).add(V3(0, 3.75 + (1 - Math.min(1, k)) * 1.5, .8));
      const wv = WAVE(t), wv2 = WAVE(t + .3), up = t > T.adulto;
      E.put('alex', .9, .2, { t, face: up ? 'grin' : 'smile', look: -.5, armR: up ? wv[0] : .1, bendR: up ? wv[1] : 0 }, { set: 'salon' });
      E.put('lucia', -.9, .2, { t, face: up ? 'grin' : 'smile', look: .5, armR: up ? wv2[0] : .1, bendR: up ? -wv2[1] + .4 : 0 }, { set: 'salon' });
    }
    if (sh === 4) {
      topics.forEach((c, i) => { E.show(c, rise(t, T[TOP[i][3]] - .1), 1.2); c.mesh.position.copy(S.estudio).add(V3(TPOS[i][0], TPOS[i][1] + Math.sin(t * 2 + i) * .04, .9)); });
      E.put('lucia', -.9, -.2, { t, face: 'grin', talk: .5, look: 1, armR: UP[0], bendR: UP[1] }, { set: 'estudio', s: .9 });
      E.put('alex', .9, -.2, { t, face: 'smile', look: -1 }, { set: 'estudio', s: .9 });
    }
    if (sh === 5) {
      const laugh = t > T.humor - .1;
      E.put('alex', .6, .6, { t, face: laugh ? 'grin' : 'smile', look: -1, armR: laugh ? UP[0] : .1, bendR: laugh ? UP[1] : 0 }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .6, look: 1, armR: laugh ? UP[0] : POINT[0], bendR: laugh ? UP[1] : POINT[1] }, { set: 'salon' });
    }
    if (sh === 6) {
      const wv = WAVE(t), wv2 = WAVE(t + .3);
      E.put('alex', .6, .6, { t, face: 'grin', look: 0, armR: wv[0], bendR: wv[1] }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .3, look: 1, armR: wv2[0], bendR: -wv2[1] + .4 }, { set: 'salon' });
    }
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) { E.title(t, -1, ['NADIE NOS', 'LO EXPLICÓ 🤯'], { y: 600, size: 110, out: T.renta - .35 }); E.stamp(t, T.quitan, '¿POR QUÉ ME QUITAN TANTO?', 540, 1500, { size: 46, rot: .04 }); }
    if (sh === 1) { E.stamp(t, T.instituto, '🏫 EN EL INSTITUTO…', 540, 560, { col: '#4dabf7', size: 60 }); E.stamp(t, T.contrato, '¿CONTRATO DE ALQUILER? 😵', 540, 1500, { size: 48, rot: .04 }); if (t > T.contrato) { const [x, y] = E.proj(E.head('alex')); qmarks(x, y - 240, t, P(t, T.contrato, T.contrato + .6)); } }
    if (sh === 2) E.stamp(t, T.unico - .2, 'NO ERES EL ÚNICO 🤝', 540, 600, { col: '#20c997', fg: '#0b2a22', size: 66 });
    if (sh === 3) { E.stamp(t, T.nace - .1, 'POR ESO NACE…', 540, 560, { col: '#1d2340', size: 60, tOut: T.adulto - .2 }); E.flash(t, T.adulto, .3); }
    if (sh === 4) { E.stamp(t, T.minutos - .1, '⏱️ EN MENOS DE 2 MIN', 540, 560, { col: '#4dabf7', size: 56, tOut: T.nomina - .3 }); E.stamp(t, T.dibujos - .1, '✏️ CON DIBUJOS', 540, 1500, { col: '#cc5de8', size: 56, rot: .04, tOut: T.nomina - .3 }); }
    if (sh === 5) { E.stamp(t, T.sin - .05, 'SIN PALABROS RAROS ❌', 540, 520, { col: '#e03131', size: 52 }); E.stamp(t, T.sin2 - .05, 'SIN ROLLOS ❌', 540, 640, { col: '#e03131', size: 52, rot: .05 }); E.stamp(t, T.humor - .1, 'CON HUMOR 😂', 540, 1500, { col: '#2f9e44', size: 64, rot: -.04 }); }
    if (sh === 6) {
      E.title(t, T.sigueme - .05, ['👆 SÍGUEME'], { y: 600, size: 110, cols: ['#ffd43b'], shadowCol: '#1d2340' });
      E.stamp(t, T.comentarios - .1, '💬 ¿QUÉ QUIERES ENTENDER?', 540, 1440, { col: '#4dabf7', size: 48, rot: -.03 });
      E.stamp(t, T.pedido - .1, 'LO MÁS PEDIDO → PRÓXIMO VÍDEO', 540, 1560, { col: '#1d2340', size: 42, rot: .03 });
    }
  },
});
