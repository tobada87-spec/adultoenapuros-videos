// Vídeo: Deducción por coche eléctrico — hasta 3.000 € si te das prisa (2,5D)
const { THREE, V3 } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
// palabra → tiempo; si no aparece en la transcripción, usa el respaldo (así nunca salta a 0)
let LAST = 0; const W = (word, n = 0, gap = .6) => (LAST = E.w(word, n, LAST + gap));
const T = {
  te: W('te'), coche: W('coche'), ahorrar: W('ahorrar'), renta: W('renta'), prisa: W('prisa'),
  deduccion: W('deduccion'), por: W('por'), cuesta: W('cuesta'), maximo: W('maximo'), menos: W('menos'), hacienda: W('hacienda'),
  electricos: W('electricos', 0, 1), hibridos: W('hibridos'), nuevos: W('nuevos'), etiqueta: W('etiqueta'), matriculados: W('matriculados'), antes: W('antes'),
  precio: W('precio'), iva: W('iva'), ayudas: W('ayudas'), restan: W('restan'),
  trampa: W('trampa'), estatal: W('estatal'), pagas: W('pagas', 1), sobra: W('sobra'), pierde: W('pierde'),
  borrador: W('borrador'), anadela: W('anadela'), factura: W('factura'),
  guardalo: W('guardalo'), reloj: W('reloj'),
};
console.log(T);

// ---------- montaje de cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [1.5, 2.75, 5.8], p2: [1.15, 2.65, 4.8], q: [.6, 2.7, .6], fov: 40 },
  { t: T.renta - .3, set: 'salon', p: [-2.6, 2.3, 8.0], p2: [-1.6, 2.3, 7.2], q: [-.2, 1.8, 0] },
  { t: T.deduccion - .5, set: 'estudio', p: [0, 2.7, 11.8], p2: [0, 2.4, 10.4], q: [0, 1.2, 0] },
  { t: T.por - .15, set: 'estudio', p: [3.2, 2.6, 9.0], p2: [2.7, 2.4, 8.2], q: [1.0, 1.1, 0] },
  { t: T.electricos - .2, set: 'estudio', p: [-3.0, 3.0, 9.6], p2: [-2.2, 2.8, 8.8], q: [0, .3, 0] },
  { t: T.precio - .2, set: 'estudio', p: [0, 2.6, 9.4], p2: [0, 2.5, 8.4], q: [0, 1.6, 0] },
  { t: T.trampa - .2, set: 'oficina', p: [.6, 2.5, 6.6], p2: [.2, 2.4, 5.8], q: [0, 2.1, -1.4] },
  { t: T.estatal - .2, set: 'estudio', p: [0, 2.6, 10.2], p2: [0, 2.4, 9.2], q: [0, 1.4, 0] },
  { t: T.borrador - .2, set: 'salon', p: [1.4, 2.7, 5.8], p2: [1.1, 2.6, 5.0], q: [.6, 2.5, .6] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// ---------- objetos ----------
// coche eléctrico 3D (de bloques redondeados)
function car(col = '#4dabf7') {
  const g = new THREE.Group(); E.scene.add(g);
  const body = E.mat(col, .45, { metalness: .15 }), dark = E.mat('#1b1e2b', .5), glassM = E.mat('#a5d8ff', .15, { metalness: .3 });
  E.mk(E.rbox(2.6, .55, 1.25, .22), body, [0, .62, 0], [0, 0, 0], g);
  E.mk(E.rbox(1.45, .55, 1.12, .25), body, [-.15, 1.12, 0], [0, 0, 0], g);
  E.mk(E.rbox(1.3, .4, 1.14, .16), glassM, [-.15, 1.14, 0], [0, 0, 0], g);
  for (const [x, z] of [[-.85, .6], [.85, .6], [-.85, -.6], [.85, -.6]]) { E.mk(new THREE.CylinderGeometry(.3, .3, .22, 28), dark, [x, .32, z], [Math.PI / 2, 0, 0], g); E.mk(new THREE.CylinderGeometry(.14, .14, .24, 20), E.mat('#ced4da', .3, { metalness: .5 }), [x, .32, z], [Math.PI / 2, 0, 0], g); }
  E.mk(E.rbox(.08, .14, .3, .04), E.mat('#fff3bf', .3, { emissive: '#fff3bf', emissiveIntensity: .8 }), [1.3, .72, .38], [0, 0, 0], g);
  E.mk(E.rbox(.08, .14, .3, .04), E.mat('#fff3bf', .3, { emissive: '#fff3bf', emissiveIntensity: .8 }), [1.3, .72, -.38], [0, 0, 0], g);
  const bolt = E.card(200, 200, () => { ell(100, 100, 92, 92, '#fff'); text('⚡', 100, 108, 120, '#2b8a3e', { weight: 900 }); }, { ppu: 420 });
  bolt.mesh.position.set(.55, .66, .63); g.add(bolt.mesh);
  return g;
}
const ev = E.auto(car()); ev.position.copy(S.estudio).add(V3(0, 0, .2)); ev.rotation.y = -.35;
const ev2 = E.auto(car('#51cf66')); ev2.position.copy(S.salon).add(V3(-1.9, 0, -.4)); ev2.rotation.y = .5; ev2.scale.setScalar(.8);
// pila de monedas (lo que te devuelven)
const stack = E.stack(12, S.estudio.clone().add(V3(1.9, 0, 1.1)), { r: .3 }); stack.g.scale.setScalar(1.5); E.auto(stack.g);
const pay = E.burst(16, V3(.6, 2.2, .8), { seed: 7, spread: 1.6, up: [3, 5], fwd: .6 }); pay.coins.forEach(c => E.auto(c.m));
// pegatina CERO
const cero = E.auto(E.card(300, 300, () => { ell(150, 150, 140, 140, '#fff'); ell(150, 150, 124, 124, '#1971c2'); ell(150, 150, 94, 94, '#a5d8ff'); text('0', 150, 138, 110, '#1971c2', { weight: 900 }); text('CERO', 150, 206, 38, '#1971c2', { weight: 900 }); }, { ppu: 420, billboard: true }));
// etiqueta de precio colgando
const price = E.auto(E.card(560, 300, () => { ctx.fillStyle = '#ffd43b'; rrect(10, 10, 540, 280, 34); ctx.fill(); ell(60, 150, 18, 18, '#1d2340'); text('45.000 €', 300, 125, 110, '#1d2340', { weight: 900 }); text('sin IVA', 300, 225, 58, '#1d2340', { weight: 800 }); }, { ppu: 330, lit: true, shadow: true }));
price.mesh.position.copy(S.estudio).add(V3(0, 2.6, .4));
// IRPF partido en dos: estatal / autonómica
const half = (x, col, lbl) => { const g = new THREE.Group(); g.position.copy(S.estudio).add(V3(x, 0, 0)); E.scene.add(g); E.mk(E.rbox(1.5, 1.6, 1.2, .1), E.mat(col, .6), [0, .8, 0], [0, 0, 0], g); const c = E.card(420, 160, () => text(lbl, 210, 84, 62, '#fff', { weight: 900, stroke: 12 }), { ppu: 300 }); c.mesh.position.set(0, .95, .61); g.add(c.mesh); return E.auto(g); };
const hEst = half(-.8, '#4dabf7', 'ESTATAL'), hAut = half(.8, '#868e96', 'AUTONÓMICA');
const small = E.stack(12, S.estudio.clone().add(V3(-.8, 1.6, .1)), { r: .22 }); E.auto(small.g);
const lost = E.burst(8, V3(-.8, 2.4, .2).add(S.estudio), { seed: 3, spread: 1.4, up: [2, 3.5], fwd: 1.0 }); lost.coins.forEach(c => E.auto(c.m));

// efectos de sonido
E.sfx.push(['ding', .05], ['coins', T.renta], ['boing', T.prisa], ['pop', T.deduccion], ['coins', T.por + .2], ['thud', T.maximo],
  ...['electricos', 'nuevos', 'etiqueta', 'matriculados'].map(k => ['pop', T[k]]), ['thud', T.precio], ['whoosh', T.ayudas],
  ['boom', T.trampa], ['pop', T.estatal], ['sad', T.pierde], ['pop', T.borrador], ['ding', T.anadela], ['ding', T.guardalo]);

// ---------- cada fotograma ----------
E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // SALÓN: gancho
    if (sh <= 1) {
      ev2.visible = true;
      const o = { t, face: t < T.ahorrar ? 'think' : (t < T.prisa ? 'grin' : 'shock'), look: sh ? -1 : 0, lookUp: .1 };
      E.put('alex', .6, .6, { ...o, armR: HOLD[0], bendR: HOLD[1], holdR: () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#d0ebff'; rrect(-28, -85, 56, 108, 9); ctx.fill(); text('⚡', 0, -40, 40, '#2b8a3e', { weight: 900 }); text('🚗', 0, 0, 34, '#000', { weight: 400 }); ctx.restore(); } }, { set: 'salon' });
      if (sh === 1) { const wv = WAVE(t); E.put('lucia', -.4, -.6, { t, face: 'grin', talk: .7, look: 1, armR: t < T.prisa ? POINT[0] : wv[0], bendR: t < T.prisa ? POINT[1] : wv[1] }, { set: 'salon' }); pay.update(t, T.renta); }
    }
    // ESTUDIO: el coche y el 15 %
    if (sh >= 2 && sh <= 5) {
      ev.visible = true; const k = eOut(P(t, T.deduccion - .5, T.deduccion - .1)); ev.position.x = S.estudio.x + (1 - k) * -9; ev.rotation.y = -.35 + Math.sin(t * .6) * .05;
    }
    if (sh === 3) { stack.g.position.copy(S.estudio).add(V3(1.9, 0, 1.1)); stack.g.scale.setScalar(1.5); stack.g.visible = true; stack.set(12 * eOut(P(t, T.por + .1, T.cuesta + .6)) + .001); }
    if (sh === 4) { const k = rise(t, T.etiqueta - .05); E.show(cero, k, .9); cero.mesh.position.copy(ev.position).add(V3(.2, 1.85, .9)); }
    if (sh === 5) {
      E.show(price, rise(t, T.precio - .1)); price.mesh.rotation.z = Math.sin(t * 2.2) * .05;

    }
    // OFICINA: la trampa
    if (sh === 6) {
      E.put('hacienda', 0, -1.95, { t, face: 'smile', talk: .5, armR: SHRUG[0], bendR: SHRUG[1], armL: .4, bendL: -1.8, look: 1 }, { set: 'oficina' });
      E.put('alex', .95, .3, { t, face: 'worried', sweat: true, look: -1, armL: SCRATCH[0], bendL: SCRATCH[1] }, { set: 'oficina' });
    }
    // ESTUDIO: parte estatal
    if (sh === 7) {
      [hEst, hAut].forEach((g, i) => { const k = eOut(P(t, T.estatal - .15 + i * .12, T.estatal + .25 + i * .12)); g.visible = k > 0; g.position.y = (1 - k) * 3.5; });
      hAut.scale.setScalar(1 - .15 * P(t, T.estatal + .4, T.estatal + .8));
      small.g.visible = true; small.set(5 * eOut(P(t, T.pagas - .1, T.pagas + .4)) + .001);
      lost.update(t, T.sobra);
    }
    // SALÓN: Renta Web
    if (sh === 8) {
      E.put('alex', .6, .6, { t, face: t > T.anadela ? 'grin' : 'worried', look: -.3, armR: HOLD[0], bendR: HOLD[1], holdR: () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#f1f3f5'; rrect(-28, -85, 56, 108, 9); ctx.fill(); text('RENTA', 0, -50, 15, '#1d2340', { weight: 900 }); text(t > T.anadela ? '✅' : '❌', 0, -10, 32, '#000', { weight: 400 }); ctx.restore(); } }, { set: 'salon' });
    }
    // cierre
    if (sh === 9) {
      ev2.visible = true; const wv = WAVE(t);
      E.put('alex', .6, .6, { t, face: 'grin', armR: wv[0], bendR: wv[1] }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .5, look: 1, armR: UP[0], bendR: UP[1] }, { set: 'salon' });
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t);
    // tema claro desde el primer fotograma
    if (sh === 0) { E.stamp(t, -1, '⚡ COCHE ELÉCTRICO', 540, 480, { col: '#2f9e44', size: 64, rot: -.03 }); E.title(t, -1, ['AHORRA HASTA', '3.000 €', 'EN LA RENTA'], { y: 720, size: 112, out: T.renta - .35 }); }
    if (sh === 1) E.stamp(t, T.renta - .3, '💶 HASTA 3.000 €', 540, 1220, { col: '#2f9e44', size: 70, rot: -.04 });
    if (sh === 1) E.stamp(t, T.prisa - .1, '⏰ ¡DATE PRISA!', 540, 1360, { size: 70, rot: .05 });
    if (sh === 2) E.stamp(t, T.deduccion, 'DEDUCCIÓN EN LA RENTA', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 62 });
    if (sh === 3) { E.tag(t, T.por - .1, '15 %', S.estudio.clone().add(V3(1.9, 2.4, 1.1)), { col: '#ffd43b', size: 120, tOut: T.maximo - .15 }); if (t < T.menos - .2) E.stamp(t, T.cuesta, 'de lo que cuesta', 540, 1300, { col: '#1d2340', size: 64 }); E.stamp(t, T.maximo, 'MÁXIMO 3.000 €', 540, 620, { col: '#e03131', size: 74 }); E.stamp(t, T.menos, 'PAGAS MENOS IRPF ✅', 540, 1450, { col: '#2f9e44', size: 62, rot: .04 }); }
    if (sh === 4) {
      const items = [['electricos', 'Eléctrico o híbrido enchufable'], ['nuevos', 'Nuevo'], ['etiqueta', 'Etiqueta CERO'], ['matriculados', 'Matriculado antes del 31/12/26']];
      const k0 = rise(t, T.electricos - .1); if (k0 > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k0); ctx.fillStyle = 'rgba(255,255,255,.94)'; rrect(50, 1220, 980, 500, 40); ctx.fill(); ctx.restore(); }
      items.forEach(([w, s], i) => { const k = rise(t, T[w]); if (k > 0) { text('✅', 115, 1300 + i * 115, 60, '#000', { weight: 400, scale: k }); text(s, 170, 1300 + i * 115, i === 1 || i === 2 ? 60 : 50, '#1d2340', { align: 'left', weight: 900, alpha: Math.min(1, k) }); } });
    }
    if (sh === 5) { E.stamp(t, T.precio, 'PRECIO MÁXIMO', 540, 1380, { col: '#e03131', size: 72, rot: .04 }); E.stamp(t, T.ayudas, '− LAS AYUDAS QUE RECIBAS', 540, 1520, { col: '#1d2340', size: 52, rot: -.03 }); }
    if (sh === 6) { E.title(t, T.trampa - .1, ['⚠ LA TRAMPA'], { y: 620, size: 100, cols: ['#ff8787'] }); E.flash(t, T.trampa, .3); }
    if (sh === 7) { E.stamp(t, T.estatal + .2, 'SOLO DE AQUÍ 👇', 300, 640, { col: '#4dabf7', size: 54 }); E.stamp(t, T.pagas, 'SI PAGAS POCO…', 540, 1460, { col: '#1d2340', size: 56, rot: .04 }); E.stamp(t, T.pierde - .1, 'LO QUE SOBRA SE PIERDE', 540, 1580, { col: '#e03131', size: 52, rot: -.04 }); }
    if (sh === 8) { E.stamp(t, T.borrador, 'EL BORRADOR NO LA PONE ❌', 540, 560, { col: '#e03131', size: 54 }); E.stamp(t, T.anadela, 'AÑÁDELA TÚ ✍', 540, 680, { col: '#2f9e44', size: 64, rot: .04 }); E.stamp(t, T.factura, '🧾 FACTURA A MANO', 540, 1420, { col: '#ffd43b', fg: '#1d2340', size: 56, rot: -.04 }); }
    if (sh === 9) { E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y date prisa ⏰'], { y: 500, size: 96, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' }); E.stamp(t, T.reloj, 'HASTA EL 31/12/2026', 540, 1440, { col: '#e03131', size: 56 }); }
  },
});
