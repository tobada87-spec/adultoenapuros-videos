// Vídeo: Cuentas remuneradas — riesgo bajo, cuánto pagan y la letra pequeña (2,5D)
const { THREE, V3 } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
// palabra → tiempo; si no aparece en la transcripción, usa el respaldo (así nunca salta a 0)
let LAST = 0; const W = (word, n = 0, gap = .6) => (LAST = E.w(word, n, LAST + gap));
const T = {
  dinero: W('dinero'), banco: W('banco'), nada: W('nada'), vamos: W('vamos'), trabajar: W('trabajar'),
  una: W('una'), remunerada: W('remunerada'), normal: W('normal'), intereses: W('intereses'), ahi: W('ahi'),
  riesgo: W('riesgo'), bajo: W('bajo'), inviertes: W('inviertes'),
  protegido: W('protegido'), fondo: W('fondo'), cien: W('cien'), persona: W('persona'),
  cuanto: W('cuanto'), mejor: W('mejor'), tres: W('tres'), tae: W('tae'),
  tienes: W('tienes'), diez: W('diez'), tae2: W('tae', 1), trescientos: W('trescientos'), ano: W('ano'),
  ahora: W('ahora', 1), letra: W('letra'), cada: W('cada'), distinto: W('distinto'),
  unos: W('unos', 1), nomina: W('nomina'), otros: W('otros'), tarjeta: W('tarjeta'),
  muchos: W('muchos'), saldo: W('saldo'), cobra: W('cobra'), clasico: W('clasico'), meses: W('meses'), baja: W('baja'),
  antes: W('antes'), cuanto2: W('cuanto', 1), hasta2: W('hasta', 1), durante: W('durante'),
  guardalo: W('guardalo'), siesta: W('siesta'),
};
console.log(T);

// ---------- montaje de cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [1.5, 2.95, 5.8], p2: [1.15, 2.85, 4.8], q: [.6, 2.95, .6], fov: 40 },
  { t: T.vamos - .2, set: 'salon', p: [-2.6, 2.3, 8.0], p2: [-1.6, 2.3, 7.2], q: [-.2, 1.8, 0] },
  { t: T.una - .3, set: 'estudio', p: [0, 2.7, 11.8], p2: [0, 2.4, 10.4], q: [0, 1.4, 0] },
  { t: T.riesgo - .2, set: 'estudio', p: [-3.2, 2.3, 8.4], p2: [-2.6, 2.2, 7.6], q: [-1.2, 1.0, .6] },
  { t: T.protegido - .5, set: 'estudio', p: [-1.2, 3.4, 8.8], p2: [-1.2, 3.0, 8.0], q: [-1.2, 1.2, .6] },
  { t: T.cuanto - .2, set: 'estudio', p: [2.4, 2.4, 10.4], p2: [1.6, 2.6, 9.6], q: [0, 1.6, -1] },
  { t: T.tienes - .2, set: 'estudio', p: [3.2, 2.6, 8.6], p2: [2.7, 2.4, 7.8], q: [1.6, 1.1, .8] },
  { t: T.ahora - .2, set: 'oficina', p: [.6, 2.5, 6.6], p2: [.2, 2.4, 5.8], q: [0, 2.1, -1.4] },
  { t: T.unos - .2, set: 'estudio', p: [0, 2.6, 10.2], p2: [0, 2.5, 9.4], q: [0, 2.0, 0] },
  { t: T.muchos - .2, set: 'estudio', p: [-2.4, 2.8, 9.8], p2: [-1.8, 2.6, 9.0], q: [0, 2.0, 0] },
  { t: T.antes - .2, set: 'salon', p: [-2.2, 2.5, 7.2], p2: [-1.8, 2.4, 6.4], q: [-.6, 2.0, 0] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// ---------- objetos ----------
const bank = E.auto(E.building(S.estudio.clone().add(V3(0, 0, -2.2)), 'BANCO', .8));
const piggy = E.auto(E.piggy(S.estudio.clone().add(V3(-1.2, 0, .6)), .9)); piggy.rotation.y = .45;
// cúpula de cristal (el fondo de garantía) que cae sobre la hucha
const dome = E.auto(E.glass(S.estudio.clone().add(V3(-1.2, 0, .6)), { r: 1.05, h: 2.0 }));
// pila de monedas que crece (los intereses)
const stack = E.stack(12, S.estudio.clone().add(V3(1.7, 0, .9)), { r: .3 }); stack.g.scale.setScalar(1.4); E.auto(stack.g);
const rain = E.burst(14, S.estudio.clone().add(V3(0, 3.2, -1.2)), { seed: 9, spread: 1.6, up: [2, 4], fwd: 1.2 }); rain.coins.forEach(c => E.auto(c.m));
// oficina: cartel del banco
const sign = E.officeSign('BANCO', '#4dabf7', '#ffffff'); sign.mesh.position.copy(S.oficina).add(V3(-.1, 3.78, -3.45)); sign.mesh.scale.setScalar(.85); // fuera de la persiana
// móvil de Alex con el saldo dormido o despierto
const phone = awake => () => {
  ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#f1f3f5'; rrect(-28, -85, 56, 108, 9); ctx.fill();
  text('SALDO', 0, -66, 12, '#1d2340', { weight: 900 }); text('0,00 %', 0, -40, 15, awake ? '#2f9e44' : '#e03131', { weight: 900 }); text(awake ? '💪' : '😴', 0, -2, 30, '#000', { weight: 400 }); ctx.restore();
};

// efectos de sonido
E.sfx.push(['ding', .05], ['sad', T.nada], ['boing', T.trabajar], ['pop', T.remunerada], ['coins', T.intereses],
  ['pop', T.bajo], ['thud', T.protegido + .1], ['ding', T.cien], ['pop', T.tres], ['coins', T.tae], ['coins', T.diez], ['ding', T.ano],
  ['boom', T.letra], ['pop', T.nomina], ['pop', T.tarjeta], ['pop', T.saldo], ['pop', T.meses], ['sad', T.baja],
  ['pop', T.cuanto2], ['pop', T.hasta2], ['pop', T.durante], ['ding', T.guardalo]);

// ---------- cada fotograma ----------
E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // SALÓN: gancho
    if (sh <= 1) {
      E.put('alex', .6, .6, { t, face: sh === 0 ? 'worried' : 'think', look: sh ? -1 : 0, lookUp: .1, armR: HOLD[0], bendR: HOLD[1], holdR: phone(false) }, { set: 'salon' });
      if (sh === 1) E.put('lucia', -.4, -.6, { t, face: 'grin', talk: .7, look: 1, armR: POINT[0], bendR: POINT[1] }, { set: 'salon' });
    }
    // ESTUDIO: banco, hucha, cúpula, monedas
    if (sh >= 2 && sh <= 6) {
      bank.visible = true;
      piggy.visible = sh !== 2 || t > T.ahi - 1.2; if (piggy.visible) piggy.scale.setScalar(.9 * Math.max(.001, sh === 2 ? rise(t, T.ahi - 1.2) : 1));
    }
    if (sh === 2) { rain.update(t, T.intereses - .1); stack.g.visible = true; stack.set(6 * eOut(P(t, T.intereses, T.ahi + .4)) + .001); }
    if (sh === 4 || sh === 5 || sh === 6) {
      dome.g.visible = true; const k = eOut(P(t, T.protegido - .15, T.protegido + .35)); dome.g.position.y = (1 - k) * 4.5;
    }
    if (sh === 5) { rain.update(t, T.tres - .1); stack.g.visible = true; stack.set(6 + 4 * eOut(P(t, T.tres, T.tae + .4)) + .001); }
    if (sh === 6) { stack.g.visible = true; stack.set(12 * eOut(P(t, T.diez - .2, T.ano + .2)) + .001); }
    // OFICINA: la letra pequeña
    if (sh === 7) {
      sign.mesh.visible = true;
      E.put('c1', 0, -1.95, { t, face: 'smile', talk: .5, look: 1, armR: SHRUG[0], bendR: SHRUG[1] }, { set: 'oficina' });
      E.put('alex', 1.15, .3, { t, face: 'worried', sweat: true, look: -1, armL: SCRATCH[0], bendL: SCRATCH[1] }, { set: 'oficina' });
    }
    // ESTUDIO: las condiciones
    if (sh === 8 || sh === 9) {
      bank.visible = true;
      E.put('alex', 1.0, 1.0, { t, face: t > T.baja - .1 ? 'shock' : 'worried', look: -1, armL: SCRATCH[0], bendL: SCRATCH[1] }, { set: 'estudio' });
    }
    // SALÓN: las tres preguntas
    if (sh === 10) {
      E.put('lucia', -.4, -.2, { t, face: 'grin', talk: .7, look: 1, armR: UP[0], bendR: UP[1] }, { set: 'salon' });
      E.put('alex', .6, .5, { t, face: 'think', look: -1, armR: HOLD[0], bendR: HOLD[1], holdR: phone(false) }, { set: 'salon' });
    }
    // cierre
    if (sh === 11) {
      const wv = WAVE(t);
      E.put('alex', .6, .6, { t, face: 'grin', armR: wv[0], bendR: wv[1], armL: HOLD[0], bendL: HOLD[1], holdL: phone(true) }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .5, look: 1, armR: UP[0], bendR: UP[1] }, { set: 'salon' });
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t);
    // tema claro desde el primer fotograma
    if (sh === 0) { E.stamp(t, -1, '💰 CUENTAS REMUNERADAS', 540, 460, { col: '#2f9e44', size: 62, rot: -.03 }); E.title(t, -1, ['¿TU DINERO', 'SE ECHA', 'LA SIESTA?'], { y: 680, size: 96 }); E.stamp(t, T.nada - .1, '😴 0 € DE INTERESES', 540, 1580, { size: 62, rot: .04 }); }
    if (sh === 1) E.stamp(t, T.trabajar - .2, '💪 A TRABAJAR', 540, 1300, { col: '#2f9e44', size: 74, rot: -.04 });
    if (sh === 2) { E.stamp(t, T.una + .2, 'CUENTA NORMAL', 540, 500, { col: '#1d2340', size: 64 }); E.stamp(t, T.intereses, '+ INTERESES 💶', 540, 1380, { col: '#ffd43b', fg: '#1d2340', size: 70, rot: .04 }); }
    if (sh === 3) { E.stamp(t, T.riesgo, 'RIESGO: BAJO ✅', 540, 600, { col: '#2f9e44', size: 74 }); E.stamp(t, T.inviertes, 'NO INVIERTES EN NADA', 540, 1380, { col: '#1d2340', size: 54, rot: .04 }); }
    if (sh === 4) { E.stamp(t, T.fondo, '🛡 FONDO DE GARANTÍA', 540, 580, { col: '#1971c2', size: 60 }); E.stamp(t, T.cien, 'HASTA 100.000 €', 540, 1340, { col: '#2f9e44', size: 80, rot: .03 }); E.stamp(t, T.persona, 'por persona y por banco', 540, 1490, { col: '#1d2340', size: 50, rot: -.03 }); }
    if (sh === 5) { E.dim(P(t, T.tres - .2, T.tres + .1), .5); E.stamp(t, T.mejor - .1, 'LAS QUE MEJOR PAGAN', 540, 1020, { col: '#1d2340', size: 56 }); E.title(t, T.tres - .05, ['3–4 %', 'TAE'], { y: 1280, size: 150 }); E.stamp(t, T.tres + .3, 'HOY, DIC. 2026', 540, 1560, { col: '#ffd43b', fg: '#1d2340', size: 50, rot: .04 }); }
    if (sh === 6) { E.stamp(t, T.diez - .1, '10.000 € AHORRADOS', 540, 520, { col: '#1d2340', size: 66 }); E.stamp(t, T.tae2 - .3, 'AL 3 % TAE', 540, 650, { col: '#ffd43b', fg: '#1d2340', size: 66, rot: .04 }); E.stamp(t, T.trescientos - .1, '≈ 300 € AL AÑO', 540, 1350, { col: '#2f9e44', size: 80, rot: .04 }); E.stamp(t, T.trescientos + .4, 'antes de impuestos', 540, 1490, { col: '#868e96', size: 44, rot: -.03 }); }
    if (sh === 7) { E.title(t, T.letra - .3, ['🔍 LA LETRA', 'PEQUEÑA'], { y: 1300, size: 100, cols: ['#ff8787', '#ffffff'] }); E.flash(t, T.letra, .3); E.stamp(t, T.distinto - .2, 'CADA BANCO, LA SUYA', 540, 1560, { col: '#1d2340', size: 58, rot: .04 }); }
    if (sh === 8 || sh === 9) {
      const items = [['unos', '📄 Nómina o recibos'], ['otros', '💳 Pagar con su tarjeta'], ['muchos', '📉 Saldo máximo'], ['clasico', '⏳ Tipo alto unos meses']];
      const k0 = rise(t, T.unos - .1); if (k0 > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k0); ctx.fillStyle = 'rgba(255,255,255,.94)'; rrect(50, 1180, 980, 520, 40); ctx.fill(); ctx.restore(); }
      text('TE PUEDEN PEDIR…', 540, 1250, 50, '#e03131', { weight: 900, alpha: Math.min(1, k0) });
      items.forEach(([w, s], i) => { const k = rise(t, T[w]); if (k > 0) text(s, 110, 1350 + i * 100, 58, '#1d2340', { align: 'left', weight: 900, alpha: Math.min(1, k), scale: k }); });
      E.stamp(t, T.baja - .1, '…Y LUEGO BAJA 📉', 540, 620, { col: '#e03131', size: 66, rot: -.04 });
    }
    if (sh === 10) {
      E.stamp(t, T.antes, 'ANTES DE ABRIRLA 👀', 540, 560, { col: '#ffd43b', fg: '#1d2340', size: 60 });
      const qs = [['cuanto2', '1. ¿CUÁNTO PAGA?'], ['hasta2', '2. ¿HASTA QUÉ SALDO?'], ['durante', '3. ¿DURANTE CUÁNTO?']];
      qs.forEach(([w, s], i) => E.stamp(t, T[w] - .1, s, 540, 1260 + i * 140, { col: ['#2f9e44', '#1971c2', '#e8590c'][i], size: 60, rot: i % 2 ? .03 : -.03 }));
    }
    if (sh === 11) { E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'despierta tu dinero'], { y: 540, size: 76, cols: ['#ffd43b', '#ffffff', '#ffffff'], shadowCol: '#1d2340' }); }
  },
});
