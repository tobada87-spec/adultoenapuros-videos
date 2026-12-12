// Vídeo: ¿Por qué la paga extra es tan pequeña? (2,5D)
const { THREE, V3, w } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
const win = (t, a, b) => t >= a && t < b;
const T = { resto: w('resto'), tranq: w('tranquilo'), hay: w('hay'), uno: w('uno'), extra: w('extra'), siempre: w('siempre'), muchas: w('muchas'), base: w('base'), sin: w('sin'), pluses: w('pluses'), depende: w('depende'), dos: w('dos'), hacienda: w('hacienda'), fiesta: w('fiesta'), te: w('te', 1), retienen: w('retienen'), igual: w('igual'), tres: w('tres', 1), mitad: w('mitad'), solo: w('solo', 1), meses: w('meses'), llevas: w('llevas'), ojo: w('ojo'), doce: w('doce'), laextra: w('extra', 1), dando: w('dando'), cachitos: w('cachitos'), asi: w('asi'), sorpresa: w('sorpresa'), porque: w('porque'), gastado: w('gastado'), consejo: w('consejo'), regalos: w('regalos'), aparta: w('aparta'), cuesta: w('cuesta'), tuyo: w('tu', 1), agradecera: w('agradecera'), guardalo: w('guardalo'), sigueme: w('sigueme') };
console.log(T);

// ---------- montaje de cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [1.5, 2.75, 5.8], p2: [1.15, 2.65, 4.8], q: [.6, 2.7, .6], fov: 40 },
  { t: T.tranq - .1, set: 'salon', p: [-2.8, 2.2, 8.2], p2: [-1.6, 2.3, 7.4], q: [-.2, 1.7, 0] },
  { t: T.hay - .1, set: 'estudio', p: [0, 2.6, 11.5], p2: [0, 2.3, 10.4], q: [0, 1.4, 0] },
  { t: T.uno - .1, set: 'estudio', p: [-.8, 2.6, 10.0], p2: [.2, 2.4, 9.0], q: [0, 1.7, 0] },
  { t: T.muchas - .1, set: 'estudio', p: [3.0, 2.6, 7.0], p2: [2.5, 2.4, 6.2], q: [.8, 1.5, 0] },
  { t: T.depende - .1, set: 'estudio', p: [-.4, 2.1, 5.4], p2: [-.2, 2.0, 4.6], q: [0, 2.0, 1.4] },
  { t: T.dos - .1, set: 'oficina', p: [.5, 2.4, 6.2], p2: [0, 2.3, 5.2], q: [0, 2.15, -1.6] },
  { t: T.te - .1, set: 'estudio', p: [-1.5, 2.3, 8.2], p2: [-.8, 2.1, 7.2], q: [.3, 1.2, -.5] },
  { t: T.tres - .1, set: 'estudio', p: [-.4, 2.4, 9.4], p2: [.1, 2.3, 8.4], q: [0, 1.8, 0] },
  { t: T.solo - .1, set: 'estudio', p: [2.4, 2.3, 7.0], p2: [2.0, 2.2, 6.2], q: [.6, 1.6, 0] },
  { t: T.ojo - .25, set: 'estudio', p: [0, 3.2, 9.6], p2: [0, 2.8, 8.4], q: [0, .7, 0] },
  { t: T.dando - .2, set: 'estudio', p: [0, 6.2, 5.6], p2: [0, 5.6, 5.0], q: [0, 0, 0] },
  { t: T.asi - .1, set: 'salon', p: [-1.4, 2.0, 6.4], p2: [-.7, 2.0, 5.4], q: [.2, 1.5, .4] },
  { t: T.porque - .1, set: 'salon', p: [1.5, 2.75, 5.6], p2: [1.15, 2.65, 4.7], q: [.6, 2.7, .6] },
  { t: T.consejo - .1, set: 'salon', p: [1.0, 2.3, 7.6], p2: [1.4, 2.1, 6.6], q: [1.5, 1.4, 0] },
  { t: T.aparta - .1, set: 'salon', p: [-1.0, 2.2, 6.6], p2: [-.6, 2.0, 5.6], q: [.2, 1.4, .8] },
  { t: T.tuyo - .1, set: 'salon', p: [-2.2, 2.4, 7.6], p2: [-1.1, 2.2, 6.6], q: [0, 1.8, 0] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// ---------- decorado y objetos ----------
E.xmasTree(3.4, -1.3);
const sign = E.officeSign('HACIENDA'); sign.mesh.position.copy(S.oficina).add(V3(-.1, 3.78, -3.45)); sign.mesh.scale.setScalar(.85); // fuera de la persiana
// 3 bloques de motivos
const blocks = [1, 2, 3].map((n, i) => { const g = new THREE.Group(); g.position.copy(S.estudio).add(V3((i - 1) * 1.4, 0, 0)); E.scene.add(g); E.mk(E.rbox(1.2, 1.2, 1.2, .12), E.mat(['#ff6b6b', '#fcc419', '#4dabf7'][i], .6), [0, .6, 0], [0, 0, 0], g); const c = E.card(300, 300, () => text(n + '', 150, 160, 230, '#fff', { weight: 900, stroke: 18 }), { ppu: 300 }); c.mesh.position.set(0, .62, .61); g.add(c.mesh); return E.auto(g); });
// columnas: sueldo normal vs paga extra
const col = (x, c, h) => { const m = E.box(.95, h, .95, c, .06, .7); m.position.copy(S.estudio).add(V3(x, h / 2, 0)); m.userData.h = h; m.userData.x = x; return E.auto(m); };
const baseL = col(-1.0, '#4dabf7', 1.8), plusL = col(-1.0, '#ff922b', .8), baseR = col(1.0, '#4dabf7', 1.8), plusR = col(1.0, '#ff922b', .8);
const convenio = E.auto(E.card(520, 640, () => { ctx.fillStyle = '#fff8e6'; rrect(10, 10, 500, 620, 30); ctx.fill(); ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 8; ctx.stroke(); text('CONVENIO', 260, 110, 70, '#7a4a2a', { weight: 900 }); ctx.fillStyle = '#c9b48a'; for (let i = 0; i < 7; i++) ctx.fillRect(70, 190 + i * 52, 380 - (i % 3) * 70, 16); ell(390, 540, 52, 52, '#e03131'); text('★', 390, 543, 60, '#fff', { weight: 900 }); }, { ppu: 420, lit: true, shadow: true }));
convenio.mesh.position.copy(S.estudio).add(V3(0, 2.0, 1.4));
// confeti en la oficina
const confetti = []; { const r = E.rng(9), cols = ['#ff6b6b', '#ffd43b', '#4dabf7', '#51cf66', '#cc5de8']; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.09, .15), new THREE.MeshBasicMaterial({ color: cols[i % 5], side: THREE.DoubleSide })); E.scene.add(m); E.auto(m); confetti.push({ m, x: (r() - .5) * 4.5, z: -2.2 + r() * 2.8, y0: 4 + r() * 2, v: .9 + r() * .8, sp: 2 + r() * 5, ph: r() * 6 }); } }
// IRPF: pila de monedas y Hacienda
const stack = E.stack(10, S.estudio.clone().add(V3(-.7, 0, .7)), { r: .3 }); stack.g.scale.setScalar(1.7); E.auto(stack.g);
const bld = E.auto(E.building(S.estudio.clone().add(V3(1.6, 0, -2.2)), 'HACIENDA', .6));
// calendario y pila de 12
const cal = E.auto(E.card(720, 580, () => { }, { ppu: 300, lit: false })); cal.mesh.position.copy(S.estudio).add(V3(.1, 2.1, 0)); cal.mesh.scale.setScalar(.8);
const stack12 = E.stack(12, S.estudio.clone().add(V3(1.45, 0, 1.0)), { r: .28 }); stack12.g.scale.setScalar(1.5); E.auto(stack12.g);
// lingote que se rompe en 12 cachitos
const gold = E.mat('#f0b429', .3, { metalness: .5, emissive: '#3a2600' });
const bits = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(E.rbox(.5, .32, .34, .05), gold); m.castShadow = m.receiveShadow = true; E.scene.add(m); E.auto(m); const a = V3((i % 6 - 2.5) * .5, .16, (Math.floor(i / 6) - .5) * .34), b = V3((i % 3 - 1) * 1.05, .16, (Math.floor(i / 3) - 1.5) * .85); bits.push({ m, a: a.add(S.estudio), b: b.add(S.estudio) }); }
const MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
// regalos, hucha
const giftOpen = E.auto(E.gift(S.salon.clone().add(V3(.05, 0, 1.75)), '#e03131', .75));
const gifts = [[2.3, -.2, '#4dabf7'], [2.85, .45, '#cc5de8'], [1.85, .55, '#51cf66']].map(([x, z, c]) => E.auto(E.gift(S.salon.clone().add(V3(x, 0, z)), c, .6)));
const piggy = E.auto(E.piggy(S.salon.clone().add(V3(-.25, 0, 1.25)), .75)); piggy.rotation.y = .5;
const saveCoins = E.burst(14, V3(.9, 1.5, .9), { seed: 21, spread: .6, up: [2, 3.5], fwd: .3 });
saveCoins.coins.forEach(c => E.auto(c.m));

// efectos de sonido
E.sfx.push(['ding', .05], ['boom', T.resto], ...[0, 1, 2].map(i => ['thud', T.hay + .2 + i * .15]), ['pop', T.extra], ['pop', T.pluses], ['ding', T.depende], ['party', T.hacienda], ['coins', T.retienen], ['pop', T.mitad], ['coins', T.solo], ['thud', T.laextra], ['whoosh', T.dando], ['pop', T.cachitos], ['boing', T.sorpresa], ['sad', T.gastado], ['thud', T.regalos - .3], ['coins', T.aparta], ['pop', T.cuesta], ['ding', T.guardalo]);

// Hacienda disfrazado de duende navideño malvado (personaje propio)
CAST.duende = { skin: '#f0c4a0', hair: '#868e96', style: 'short', top: '#2b8a3e', pants: '#c92a2a', shoes: '#2b8a3e', glasses: true };
function duendeFront() {
  ctx.save(); ctx.translate(0, -530);
  // orejas puntiagudas
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 78, -8); ctx.lineTo(s * 150, -78); ctx.lineTo(s * 84, 34); ctx.closePath(); ctx.fillStyle = '#f0c4a0'; ctx.fill(); ctx.strokeStyle = shade('#f0c4a0', .75); ctx.lineWidth = 5; ctx.stroke(); }
  // cejas malvadas en V
  ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-58, -46); ctx.moveTo(12, -16); ctx.lineTo(58, -46); ctx.stroke();
  // gorro de duende con punta caída y cascabel
  ctx.beginPath(); ctx.moveTo(-98, -62); ctx.quadraticCurveTo(-40, -230, 70, -250); ctx.quadraticCurveTo(150, -255, 160, -175); ctx.quadraticCurveTo(110, -200, 70, -190); ctx.quadraticCurveTo(60, -120, 98, -62); ctx.closePath(); ctx.fillStyle = '#c92a2a'; ctx.fill(); ctx.strokeStyle = '#8f1d1d'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#f8f9fa'; rrect(-108, -92, 216, 40, 20); ctx.fill();
  ell(160, -168, 20, 20, '#fcc419'); ctx.strokeStyle = '#b08900'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(146, -162); ctx.lineTo(174, -162); ctx.stroke();
  ctx.restore();
  // cuello de picos y cinturón con chapa de HACIENDA
  ctx.fillStyle = '#c92a2a'; for (let i = -2; i <= 2; i++) poly([[i * 30 - 16, -405], [i * 30 + 16, -405], [i * 30, -372]], '#c92a2a');
  ctx.fillStyle = '#212529'; ctx.fillRect(-96, -262, 192, 26); ctx.fillStyle = '#fcc419'; rrect(-26, -268, 52, 38, 6); ctx.fill();
  ctx.fillStyle = '#fff'; rrect(-70, -350, 140, 44, 10); ctx.fill(); text('HACIENDA', 0, -327, 26, '#1d2340', { weight: 900 });
}
// ---------- cada fotograma ----------
E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // SALÓN
    if (sh <= 1 || sh >= 12) {
      let a = { t, face: 'shock', look: 0, lookUp: 0 }; let arm = [.35, -1.9];
      if (sh === 0) { a.face = t < .55 ? 'worried' : 'shock'; a.look = t > T.resto ? -.6 : 0; a.lookUp = .2; }
      if (sh === 1) { a.face = 'worried'; a.look = -1; }
      if (sh === 12) { a.face = t > T.sorpresa ? 'shock' : 'worried'; a.lookUp = t > T.sorpresa ? -.6 : 0; a.look = .5; }
      if (sh === 13) { a.face = 'sad'; a.sweat = true; a.look = 0; }
      if (sh === 14) { a.face = 'grin'; a.look = 1; arm = [1.4, -.3]; }
      if (sh === 15) { a.face = 'smile'; a.look = -.4; a.lookUp = -.5; arm = [1.3, .3]; }
      if (sh >= 16) { a.face = 'grin'; arm = sh === 17 ? WAVE(t) : UP; }
      const phone = sh <= 1 || sh === 12 || sh === 13;
      E.put('alex', .6, .6, { ...a, armR: arm[0], bendR: arm[1], armL: sh === 13 ? SCRATCH[0] : .15, bendL: sh === 13 ? SCRATCH[1] : 0, holdR: phone ? () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#8cf5c4'; rrect(-28, -85, 56, 108, 9); ctx.fill(); text('PAGA', 0, -52, 17, '#1b1e2b', { weight: 900 }); text('EXTRA', 0, -32, 17, '#1b1e2b', { weight: 900 }); text('€', 0, 2, 34, '#2f9e44', { weight: 900 }); ctx.restore(); } : null }, { set: 'salon' });
      if (sh !== 0 && sh !== 13 && sh !== 15) {
        const laugh = (sh === 12 && t > T.porque - .6) || sh >= 16, talk = sh === 1 ? .7 : 0;
        const ar = sh === 1 ? [.6, -1.6] : laugh ? (sh === 17 ? WAVE(t + .3) : [.6, -1.6]) : [.1, 0];
        E.put('lucia', -1.15, -.2, { t, face: laugh ? 'grin' : 'smile', talk: laugh ? .7 : talk, look: 1, armR: ar[0], bendR: sh === 17 ? -ar[1] + .4 : ar[1], armL: sh === 1 ? .35 : (laugh ? .35 : .1), bendL: sh === 1 ? -1.9 : (laugh ? -1.9 : 0) }, { set: 'salon' });
      }
    }
    // ESTUDIO: bloques 1-2-3
    if (sh === 2 || (sh === 3 && t < T.uno + .5)) blocks.forEach((g, i) => { const t0 = T.hay + .2 + i * .15, k = P(t, t0, t0 + .35); g.visible = k > 0; const fall = 1 - eOut(k); g.position.y = fall * 4 + Math.abs(Math.sin(P(t, t0 + .35, t0 + .7) * Math.PI)) * .15; g.rotation.y = (1 - k) * 1.2 + (i - 1) * -.12; const out = sh === 3 ? P(t, T.uno, T.uno + .4) : 0; g.scale.setScalar(i === 0 ? 1 + out * .3 : Math.max(.001, 1 - out)); });
    // columnas
    if (sh === 3 || sh === 4) {
      const g = [[baseL, T.uno + .1], [plusL, T.uno + .35], [baseR, T.extra], [plusR, T.extra + .25]];
      g.forEach(([m, t0], i) => { const k = eOut(P(t, t0, t0 + .4)); m.visible = k > 0; const h = m.userData.h, y0 = i % 2 ? 1.8 : 0; m.scale.y = Math.max(.001, k); m.position.y = y0 + h * k / 2; });
      const off = P(t, T.sin, T.sin + .6); if (off > 0) { plusR.position.y = 1.8 + .4 + off * 2.5; plusR.rotation.z = off * 1.5; plusR.position.x = S.estudio.x + 1.0 + off * 1.5; plusR.scale.setScalar(Math.max(.001, 1 - off)); }
    }
    if (sh === 5) { convenio.mesh.visible = true; const k = rise(t, T.depende - .05); convenio.mesh.scale.setScalar(Math.max(.001, k)); convenio.mesh.rotation.set(0, Math.sin(t * 1.3) * .12, Math.sin(t * 2) * .03); baseL.visible = baseR.visible = plusL.visible = true; }
    // OFICINA: Hacienda de fiesta
    if (sh === 6) {
      const wv = WAVE(t);
      E.put('duende', 0, -1.95, { t, face: 'smile', talk: .5, armR: wv[0], bendR: wv[1], armL: .4, bendL: -1.8, front: duendeFront }, { set: 'oficina' });
      confetti.forEach(c => { const tt = t - T.hacienda + .3; if (tt < 0) return; c.m.visible = true; c.m.position.set(S.oficina.x + c.x + Math.sin(tt * 2 + c.ph) * .2, Math.max(.02, c.y0 - tt * c.v * 1.4), c.z); c.m.rotation.set(tt * c.sp, tt * c.sp * .7, c.ph); });
    }
    // ESTUDIO: IRPF se lleva monedas
    if (sh === 7) {
      stack.g.visible = bld.visible = true; stack.set(10 * eOut(P(t, T.te - .1, T.te + .5)) + .001);
      const L = stack.g.children; for (let i = 7; i < 10; i++) { const k = eIO(P(t, T.retienen + (i - 7) * .15, T.retienen + .7 + (i - 7) * .15)); if (k <= 0) continue; const d = stack.g.worldToLocal(S.estudio.clone().add(V3(1.6, 1.0, -1.4))), a = V3(0, .04 + i * .085, 0); const m = L[i]; m.position.copy(a.clone().lerp(d, k)); m.position.y += Math.sin(k * Math.PI) * 1.2; m.scale.setScalar(Math.max(.001, 1 - k * .6)); if (k > .98) m.visible = false; }
    }
    // ESTUDIO: calendario (empiezas a mitad de año)
    if (sh === 8 || sh === 9) {
      const kc = rise(t, T.tres - .05); E.show(cal, kc, .8);
      cal.redraw(() => calendarCard(360, 290, 700, i => i >= 6 ? clamp((t - T.mitad) * 3 - (i - 6) * .5) : 0, 1));
      stack12.g.visible = true; const n = 12 - 6 * eIO(P(t, T.solo + .3, T.meses + .3)); stack12.set(n * eOut(P(t, T.tres, T.tres + .5)) + .001);
      E.put('alex', -1.35, .6, { t, face: t > T.solo ? 'worried' : 'smile', look: 1, armR: POINT[0], bendR: POINT[1] }, { set: 'estudio' });
    }
    // ESTUDIO: la extra a cachitos
    if (sh === 10 || sh === 11) bits.forEach((b, i) => {
      const kin = P(t, T.ojo + .1 + i * .03, T.ojo + .5 + i * .03); if (kin <= 0) return; b.m.visible = true;
      const ks = eIO(P(t, T.dando + i * .06, T.dando + .55 + i * .06)); const p = b.a.clone().lerp(b.b, ks); p.y += (1 - eOut(kin)) * 4 + Math.sin(ks * Math.PI) * 1.4; b.m.position.copy(p); b.m.rotation.set(0, ks * Math.PI * 2 + i * .02, 0);
    });
    // SALÓN: regalo vacío
    if (sh === 12) {
      giftOpen.visible = true; const k = eOut(P(t, T.sorpresa, T.sorpresa + .4)), L = giftOpen.children;
      [1, 4, 5].forEach(j => { L[j].userData.y ??= L[j].position.y; L[j].position.y = L[j].userData.y + k * 1.6; L[j].position.x = k * .8; L[j].rotation.z = k * 1.2; });
    }
    if (sh === 14 || sh === 15) gifts.forEach((g, i) => { const k = P(t, T.regalos - .45 + i * .15, T.regalos - .15 + i * .15); g.visible = k > 0; g.position.y = (1 - eOut(k)) * 3 + Math.abs(Math.sin(P(t, T.regalos - .15 + i * .15, T.regalos + .2 + i * .15) * Math.PI)) * .2; });
    if (sh === 15 || sh === 16) { piggy.visible = true; const k = rise(t, T.aparta - .2); piggy.scale.setScalar(.75 * Math.max(.001, k) * (1 + .06 * Math.sin(P(t, T.cuesta, T.cuesta + .4) * Math.PI))); saveCoins.update(t, T.aparta, { suck: [T.aparta + .55, () => piggy.position.clone().add(V3(0, 1.0, 0))] }); }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) { E.stamp(t, -1, '🎄 PAGA EXTRA DE NAVIDAD', 540, 520, { col: '#2f9e44', size: 58, rot: -.03 }); E.title(t, -1, ['¿SOLO', '1.050 €?'], { y: 720, size: 132 }); }
    if (sh === 1) E.stamp(t, -1, '🎄 PAGA EXTRA DE NAVIDAD', 540, 520, { col: '#2f9e44', size: 58, rot: -.03 });
    if (sh === 0) E.flash(t, T.resto, .25);
    if (sh === 2) E.title(t, T.hay - .05, ['3 MOTIVOS'], { y: 640, size: 120, cols: ['#ffd43b'] });
    const mot = [[3, T.uno, 'MOTIVO 1', '#ff6b6b'], [6, T.dos, 'MOTIVO 2', '#fcc419'], [8, T.tres, 'MOTIVO 3', '#4dabf7']];
    for (const [s, t0, s2, c] of mot) if (sh === s) E.stamp(t, t0, s2, 290, s === 6 ? 1400 : 500, { col: c, size: 58, fg: '#1d2340' });
    if (sh === 3 || sh === 4) { E.tag(t, T.uno + .4, 'Sueldo normal', V3(-1.0, 0, .75).add(S.estudio), { size: 46 }); E.tag(t, T.extra + .2, 'Paga extra', V3(1.0, 0, .75).add(S.estudio), { size: 46, col: '#ffd43b' }); E.tag(t, T.base, 'BASE', V3(1.0, .9, .5).add(S.estudio), { size: 46 }); E.tag(t, T.uno + .6, '+ pluses', V3(-1.0, 2.2, .5).add(S.estudio), { size: 42, col: '#ffe8cc' }); E.stamp(t, T.pluses, 'SIN PLUSES', 700, 700, { size: 56 }); }
    if (sh === 5) E.stamp(t, T.depende + .5, 'Míralo en tu convenio 🔍', 540, 1320, { col: '#ffd43b', fg: '#1d2340', size: 50, rot: -.05 });
    if (sh === 7) { E.tag(t, T.retienen + .4, '− IRPF', V3(1.6, 2.7, -1.4).add(S.estudio), { col: '#ff6b6b', size: 80 }); E.stamp(t, T.igual, 'igual que cada mes', 540, 1350, { col: '#1d2340', size: 50, rot: .04 }); }
    if (sh === 9) E.tag(t, T.solo + .5, 'solo 6/12', V3(1.45, 2.1, 1.0).add(S.estudio), { col: '#ffd43b', size: 70 });
    if (sh === 10) E.tag(t, T.laextra, 'PAGA EXTRA', V3(0, .9, 0).add(S.estudio), { col: '#ffd43b', size: 76 });
    if (sh === 10) E.stamp(t, T.doce, '12 PAGAS', 540, 620, { col: '#4dabf7', size: 64, rot: -.06 });
    if (sh === 11) bits.forEach((b, i) => E.tag(t, T.cachitos - .3 + i * .04, MES[i], b.b.clone().add(V3(0, .45, 0)), { size: 34 }));
    if (sh === 11) E.stamp(t, T.cachitos, 'A CACHITOS', 540, 640, { col: '#ff922b', size: 64 });
    if (sh === 12) E.stamp(t, T.sorpresa + .3, 'VACÍO', 540, 1180, { size: 70 });
    if (sh === 13) E.title(t, T.gastado - .1, ['YA TE LA', 'HAS GASTADO'], { y: 640, size: 104 });
    if (sh === 14) gifts.forEach((g, i) => E.tag(t, T.regalos - .1 + i * .15, ['−40 €', '−25 €', '−60 €'][i], g.position.clone().add(V3(0, 1.0, 0)), { col: '#ff6b6b', size: 52 }));
    if (sh === 15) E.stamp(t, T.cuesta, 'PARA LA CUESTA DE ENERO', 540, 640, { col: '#20c997', size: 50, fg: '#0b2a22' });
    if (sh === 16) E.stamp(t, T.tuyo + .2, 'TU YO DE ENERO 😎', 540, 640, { col: '#ffd43b', size: 60, fg: '#1d2340' });
    if (sh === 17) E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y sígueme 👆'], { y: 640, size: 100, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' });
  },
});
