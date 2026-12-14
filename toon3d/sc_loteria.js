// Vídeo: Lotería de Navidad — ¿cuándo se lleva algo el duende de Hacienda? (2,5D)
const { THREE, V3 } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
let LAST = 0; const W = (word, n = 0, gap = .6) => (LAST = E.w(word, n, LAST + gap));
const T = {
  loteria: W('loteria'), duende: W('duende'), parte: W('parte'), ono: W('no'),
  primeros: W('primeros'), cuarenta: W('cuarenta'), decimo: W('decimo'), toca: W('toca', 1),
  asi: W('asi'), reintegro: W('reintegro'), pedrea: W('pedrea'), quinto: W('quinto'), cuarto: W('cuarto'), enteros: W('enteros'),
  cuenta: W('cuenta'), tres: W('tres'), cuarto2: W('cuarto', 1), sesenta: W('sesenta'), duende2: W('duende', 1), uno: W('uno'),
  solo: W('solo'), gordo: W('gordo'), segundo: W('segundo'), tercero: W('tercero'), veinte: W('veinte'), pase: W('pase'),
  gordo2: W('gordo', 1), setenta: W('setenta'), trescientos: W('trescientos'), ti: W('ti'),
  compartes: W('compartes'), decidlo: W('decidlo'), hacienda2: W('hacienda', 1), regalo: W('regalo'),
  tocado2: W('tocado', 1), nino: W('nino'), reglas: W('reglas'),
  guardalo: W('guardalo'), comparta: W('comparta'),
};
console.log(T);

// ---------- montaje de cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [.8, 3.0, 7.0], p2: [.6, 2.9, 6.2], q: [.2, 2.45, .2], fov: 40 },
  { t: T.primeros - .3, set: 'estudio', p: [0, 2.6, 10.4], p2: [0, 2.4, 9.2], q: [0, 1.6, 0] },
  { t: T.asi - .1, set: 'estudio', p: [-2.4, 2.4, 8.6], p2: [-1.6, 2.3, 7.8], q: [.4, 1.5, 0] },
  { t: T.cuenta - .2, set: 'estudio', p: [.7, 2.6, 9.6], p2: [.3, 2.4, 8.6], q: [.2, 1.5, 0] },
  { t: T.solo - .1, set: 'oficina', p: [.5, 2.9, 6.6], p2: [0, 2.8, 5.8], q: [0, 2.75, -1.6] },
  { t: T.gordo2 - .35, set: 'estudio', p: [0, 2.6, 10.0], p2: [0, 2.5, 9.0], q: [0, 1.7, 0] },
  { t: T.compartes - .5, set: 'salon', p: [-1.4, 2.8, 8.0], p2: [-.8, 2.7, 7.2], q: [.3, 2.35, 0] },
  { t: T.tocado2 - .35, set: 'estudio', p: [-1.2, 2.5, 9.6], p2: [-.5, 2.4, 8.6], q: [0, 1.7, 0] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// ---------- personaje: duende de Hacienda (propio, el mismo de la paga extra) ----------
CAST.duende = { skin: '#f0c4a0', hair: '#868e96', style: 'short', top: '#2b8a3e', pants: '#c92a2a', shoes: '#2b8a3e', glasses: true };
function duendeFront() {
  ctx.save(); ctx.translate(0, -530);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 78, -8); ctx.lineTo(s * 150, -78); ctx.lineTo(s * 84, 34); ctx.closePath(); ctx.fillStyle = '#f0c4a0'; ctx.fill(); ctx.strokeStyle = shade('#f0c4a0', .75); ctx.lineWidth = 5; ctx.stroke(); }
  ctx.strokeStyle = '#2b1d1a'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-58, -46); ctx.moveTo(12, -16); ctx.lineTo(58, -46); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-98, -62); ctx.quadraticCurveTo(-40, -230, 70, -250); ctx.quadraticCurveTo(150, -255, 160, -175); ctx.quadraticCurveTo(110, -200, 70, -190); ctx.quadraticCurveTo(60, -120, 98, -62); ctx.closePath(); ctx.fillStyle = '#c92a2a'; ctx.fill(); ctx.strokeStyle = '#8f1d1d'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#f8f9fa'; rrect(-108, -92, 216, 40, 20); ctx.fill();
  ell(160, -168, 20, 20, '#fcc419'); ctx.strokeStyle = '#b08900'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(146, -162); ctx.lineTo(174, -162); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#c92a2a'; for (let i = -2; i <= 2; i++) poly([[i * 30 - 16, -405], [i * 30 + 16, -405], [i * 30, -372]], '#c92a2a');
  ctx.fillStyle = '#212529'; ctx.fillRect(-96, -262, 192, 26); ctx.fillStyle = '#fcc419'; rrect(-26, -268, 52, 38, 6); ctx.fill();
  ctx.fillStyle = '#fff'; rrect(-70, -350, 140, 44, 10); ctx.fill(); text('HACIENDA', 0, -327, 26, '#1d2340', { weight: 900 });
}
// saco del 20 % en la mano del duende
const sack = (s = 1) => () => { ctx.save(); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -40); ctx.quadraticCurveTo(-95, 90, -55, 120); ctx.lineTo(55, 120); ctx.quadraticCurveTo(95, 90, 60, -40); ctx.closePath(); ctx.fillStyle = '#a9773f'; ctx.fill(); ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#6b4423'; ctx.fillRect(-40, -52, 80, 16); text('20 %', 0, 50, 46, '#fff', { weight: 900, stroke: 8 }); ctx.restore(); };
// décimo en la mano
const tick = (num = '07291') => () => { ctx.save(); ctx.rotate(-.25); ctx.fillStyle = '#fff4d6'; rrect(-70, -95, 140, 100, 10); ctx.fill(); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 5; ctx.stroke(); text('LOTERÍA', 0, -72, 17, '#2b8a3e', { weight: 900 }); text(num, 0, -40, 30, '#c92a2a', { weight: 900 }); text('20 €', 0, -12, 18, '#1d2340', { weight: 900 }); ctx.restore(); };

// ---------- objetos ----------
E.xmasTree(2.6, -1.3);
// décimo grande (tarjeta 3D)
const drawDecimo = (num, prize) => { ctx.fillStyle = '#fff4d6'; rrect(8, 8, 704, 404, 30); ctx.fill(); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 12; ctx.stroke(); ctx.fillStyle = '#2b8a3e'; rrect(8, 8, 704, 90, 30); ctx.fill(); text('LOTERÍA · NAVIDAD', 360, 56, 52, '#fff', { weight: 900 }); text(num, 360, 210, 150, '#c92a2a', { weight: 900 }); text(prize || '20 € · 1 DÉCIMO', 360, 340, 58, '#1d2340', { weight: 900 }); };
const decimo = E.auto(E.card(720, 420, () => drawDecimo('07291'), { ppu: 330, lit: true, shadow: true }));
// escudo de 40.000 €
const shield = E.auto(E.card(560, 640, () => { ctx.beginPath(); ctx.moveTo(280, 10); ctx.lineTo(540, 90); ctx.quadraticCurveTo(540, 470, 280, 630); ctx.quadraticCurveTo(20, 470, 20, 90); ctx.closePath(); ctx.fillStyle = '#fcc419'; ctx.fill(); ctx.strokeStyle = '#b08900'; ctx.lineWidth = 16; ctx.stroke(); text('40.000 €', 280, 250, 104, '#1d2340', { weight: 900 }); text('A SALVO', 280, 360, 76, '#2b8a3e', { weight: 900 }); text('🛡', 280, 480, 90, '#000', { weight: 400 }); }, { ppu: 300, lit: true }));
// tres décimos del cuarto
const tri = [0, 1, 2].map(i => E.auto(E.card(720, 420, () => drawDecimo('CUARTO', '20.000 €'), { ppu: 420, lit: true, shadow: true })));
// pizarra del Gordo
const board = E.auto(E.card(900, 760, () => { }, { ppu: 300, lit: true, shadow: true }));
board.mesh.position.copy(S.estudio).add(V3(0, 2.1, 0));
// calendario del Niño
const cal = E.auto(E.card(600, 640, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 580, 620, 40); ctx.fill(); ctx.fillStyle = '#c92a2a'; rrect(10, 10, 580, 170, 40); ctx.fill(); ctx.fillRect(10, 120, 580, 60); text('ENERO', 300, 100, 90, '#fff', { weight: 900 }); text('6', 300, 380, 280, '#1d2340', { weight: 900 }); text('EL NIÑO 👑', 300, 560, 64, '#c92a2a', { weight: 900 }); }, { ppu: 300, lit: true, shadow: true }));
cal.mesh.position.copy(S.estudio).add(V3(.75, 2.0, 0));
// monedas del Gordo: pila que se parte
const stackMe = E.stack(12, S.estudio.clone().add(V3(1.9, 0, 1.0)), { r: .3 }); stackMe.g.scale.setScalar(1.4); E.auto(stackMe.g);
// confeti en el salón
const confetti = []; { const r = E.rng(9), cols = ['#ff6b6b', '#ffd43b', '#4dabf7', '#51cf66', '#cc5de8']; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.09, .15), new THREE.MeshBasicMaterial({ color: cols[i % 5], side: THREE.DoubleSide })); E.scene.add(m); E.auto(m); confetti.push({ m, x: (r() - .5) * 4.5, z: -1.6 + r() * 3, y0: 4 + r() * 2, v: .9 + r() * .8, sp: 2 + r() * 5, ph: r() * 6 }); } }
const rain = (t, t0, set) => confetti.forEach(c => { const tt = t - t0; if (tt < 0) return; c.m.visible = true; c.m.position.set(S[set].x + c.x + Math.sin(tt * 2 + c.ph) * .2, Math.max(.02, c.y0 - tt * c.v * 1.4), S[set].z + c.z); c.m.rotation.set(tt * c.sp, tt * c.sp * .7, c.ph); });

// efectos de sonido
E.sfx.push(['party', .05], ['boing', T.duende], ['pop', T.ono], ['thud', T.cuarenta], ['boing', T.toca],
  ...['reintegro', 'pedrea', 'quinto', 'cuarto'].map(k => ['ding', T[k]]), ['coins', T.enteros],
  ['pop', T.tres], ['coins', T.sesenta], ['thud', T.uno - .2], ['boom', T.solo], ['whoosh', T.veinte], ['coins', T.setenta], ['ding', T.trescientos],
  ['pop', T.compartes], ['boing', T.regalo], ['pop', T.nino], ['ding', T.guardalo]);

let DU = null;
// ventana del salón (pared del fondo) por la que se asoma el duende
const WX = .5, WY = 3.2, WW = 1.3, WH = 1.0, WZ = -3.6;
const wall = E.salon.children.find(m => m.geometry && m.geometry.type === 'PlaneGeometry' && Math.abs(m.position.z - WZ) < .01 && Math.abs(m.position.y - 4.5) < .01);
const pic = E.salon.children.filter(m => Math.abs(m.position.x + .6) < .01 && Math.abs(m.position.y - 3.2) < .01);
const night = E.auto(E.card(520, 400, () => { const g = ctx.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#060a24'); g.addColorStop(1, '#1d2a6b'); ctx.fillStyle = g; ctx.fillRect(0, 0, 520, 400); const r = E.rng(4); for (let i = 0; i < 40; i++) ell(r() * 520, r() * 300, 3, 3, '#fff8d6'); ell(420, 80, 36, 36, '#fff3bf'); }, { ppu: 400 }));
night.mesh.position.copy(S.salon).add(V3(WX, WY, WZ + .03));
// trozo de pared bajo el alféizar que tapa el cuerpo del duende (misma textura que la pared)
// trozos de pared alrededor del cristal: solo se ve del duende lo que cae dentro de la ventana
const wallPiece = (x0, x1, y0, y1) => { const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0), uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) { const x = pos.getX(i) + (x0 + x1) / 2, y = pos.getY(i) + (y0 + y1) / 2; uv.setXY(i, (x + 8) / 16, y / 9); } uv.needsUpdate = true; const m = new THREE.Mesh(g, wall.material); m.position.copy(S.salon).add(V3((x0 + x1) / 2, (y0 + y1) / 2, WZ + .42)); E.scene.add(m); return E.auto(m); };
const L = WX - WW / 2 + .05, Rr = WX + WW / 2 - .05, B = WY - WH / 2 + .05, Tp = WY + WH / 2 - .05;
const covers = [wallPiece(L - 1.2, Rr + 1.2, .3, B), wallPiece(L - 1.2, Rr + 1.2, Tp, Tp + 1.6), wallPiece(L - 1.2, L, B, Tp), wallPiece(Rr, Rr + 1.2, B, Tp)];
const cover = { set visible(v) { covers.forEach(m => (m.visible = v)); } };
const frameW = E.auto(E.card(600, 480, () => { ctx.strokeStyle = '#f1f3f5'; ctx.lineWidth = 30; rrect(15, 15, 570, 450, 14); ctx.stroke(); ctx.fillStyle = 'rgba(165,216,255,.12)'; ctx.fillRect(30, 30, 540, 420); ctx.fillStyle = '#dee2e6'; rrect(0, 440, 600, 40, 8); ctx.fill(); }, { ppu: 600 / (WW + .2), lit: true }));
frameW.mesh.position.copy(S.salon).add(V3(WX, WY, WZ + .46));
// ---------- cada fotograma ----------
E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // SALÓN: ¡me ha tocado!
    if (sh === 0) {
      rain(t, .1, 'salon');
      const wv = WAVE(t);
      E.put('lucia', -.3, .5, { t, face: 'grin', talk: .8, look: 1, armR: UP[0], bendR: UP[1], holdR: tick(), armL: wv[0], bendL: wv[1] }, { set: 'salon' });
      const k = eOut(P(t, T.duende - .4, T.duende)), hide = t > T.ono ? eIO(P(t, T.ono, T.ono + .4)) : 0;
      E.put('duende', .9 + (1 - k) * 1.5 + hide * 3, -.6, { t, face: t > T.ono ? 'worried' : 'smile', look: -1, armR: .4, bendR: -1.8, armL: .4, bendL: -1.8, front: duendeFront }, { set: 'salon' });
    }
    // ESTUDIO: escudo de 40.000
    if (sh === 1) {
      decimo.mesh.position.copy(S.estudio).add(V3(-.75, 1.4, .3)); E.show(decimo, rise(t, T.primeros - .2), .7); decimo.mesh.rotation.y = .25;
      shield.mesh.position.copy(S.estudio).add(V3(.35, 2.0, 1.0)); E.show(shield, rise(t, T.cuarenta - .1), .85); shield.mesh.rotation.y = Math.sin(t * 1.5) * .08;
      const hit = P(t, T.toca - .35, T.toca), back = eOut(P(t, T.toca, T.toca + .5));
      E.put('duende', 1.45 - hit * .3 + back * .3, .6, { t, face: t > T.toca ? 'shock' : 'smile', look: -1, armR: POINT[0], bendR: POINT[1], front: duendeFront }, { set: 'estudio', y: Math.sin(back * Math.PI) * .5 });
    }
    // ESTUDIO: premios enteros
    if (sh === 2) {
      const mad = P(t, T.reintegro, T.cuarto + .4);
      E.put('duende', 1.0, .3, { t, face: mad > .5 ? 'sad' : 'worried', look: -1, armR: SCRATCH[0], bendR: SCRATCH[1], front: duendeFront }, { set: 'estudio', y: Math.abs(Math.sin(t * 9)) * .06 * mad });
      E.put('alex', -.9, .5, { t, face: 'grin', look: 1, armR: UP[0], bendR: UP[1], holdR: tick('QUINTO') }, { set: 'estudio' });
    }
    // ESTUDIO: tres décimos del cuarto
    if (sh === 3) {
      tri.forEach((c, i) => { const k = rise(t, T.tres + i * .12); c.mesh.position.copy(S.estudio).add(V3(-.55 + i * .33, 1.3 + i * .28, .3 + i * .05)); c.mesh.rotation.z = (i - 1) * .12; E.show(c, k, .72); });
      const fall = eIO(P(t, T.uno - .3, T.uno + .2));
      const c = E.put('duende', 1.05, .6, { t, face: t > T.duende2 ? 'shock' : 'worried', look: -1, armR: SHRUG[0], bendR: SHRUG[1], front: duendeFront }, { set: 'estudio' });
      c.mesh.rotation.z = -fall * 1.45; DU = c;
    } else if (DU) DU.mesh.rotation.z = 0;
    // OFICINA: el duende saca el saco
    if (sh === 4) {
      const k = P(t, T.veinte - .3, T.veinte + .2);
      E.put('duende', 0, -1.95, { t, face: 'grin', talk: .6, armR: .4 + k * .5, bendR: -1.8 + k * 1.2, holdR: k > 0 ? sack(.6 + .5 * eBack(k)) : null, armL: .4, bendL: -1.8, front: duendeFront }, { set: 'oficina' });
      E.put('alex', 1.0, .3, { t, face: 'worried', sweat: true, look: -1, armL: SCRATCH[0], bendL: SCRATCH[1] }, { set: 'oficina' });
    }
    // ESTUDIO: pizarra del Gordo
    if (sh === 5) {
      E.show(board, rise(t, T.gordo2 - .3), .95);
      board.redraw(() => {
        ctx.fillStyle = '#1f3d2b'; rrect(10, 10, 880, 740, 40); ctx.fill(); ctx.strokeStyle = '#8b5a2b'; ctx.lineWidth = 24; ctx.stroke();
        text('EL GORDO', 450, 110, 84, '#ffd43b', { weight: 900 }); text('400.000 € al décimo', 450, 220, 62, '#fff', { weight: 800 });
        const a = clamp((t - T.setenta) * 3), b = clamp((t - T.trescientos) * 3);
        if (a > 0) text('😈 Duende: −72.000 €', 450, 390, 70, '#ff8787', { weight: 900, alpha: a });
        if (b > 0) { text('🎉 Tú: 328.000 €', 450, 560, 86, '#8ce99a', { weight: 900, alpha: b }); }
        text('(20 % de 360.000)', 450, 680, 42, '#ced4da', { weight: 700, alpha: a });
      });
    }
    // SALÓN: décimo compartido
    if (sh === 6) {
      E.put('alex', .9, .6, { t, face: 'grin', look: -1, armL: HOLD[0], bendL: HOLD[1] }, { set: 'salon' });
      E.put('lucia', -.6, .6, { t, face: 'smile', talk: .6, look: 1, armR: HOLD[0], bendR: HOLD[1], holdR: tick() }, { set: 'salon' });
      const k = eOut(P(t, T.hacienda2 - .4, T.hacienda2));
      // el duende se asoma por la ventana del fondo, maquinando
      night.mesh.visible = frameW.mesh.visible = cover.visible = true; pic.forEach(m => (m.visible = false));
      const up = eOut(P(t, T.compartes - .3, T.compartes + .4)) + .15 * eBack(P(t, T.hacienda2 - .2, T.hacienda2 + .2)) - .15 * P(t, T.hacienda2 + .2, T.hacienda2 + .5);
      const rub = Math.sin(t * 14) * .12;
      E.put('duende', WX, WZ + .08, { t, face: t > T.hacienda2 - .2 ? 'grin' : 'smile', look: Math.sin(t * 1.7) * .8, armR: .12, bendR: 0, armL: .12, bendL: 0, front: duendeFront }, { set: 'salon', y: -.02 + up * .75 });
    }
    if (sh !== 6) pic.forEach(m => (m.visible = true));
    // ESTUDIO: el Niño
    if (sh === 7) {
      E.show(cal, rise(t, T.nino - .25), .9); cal.mesh.rotation.y = -.15 + Math.sin(t * 1.3) * .05;
      E.put('duende', -.85, .6, { t, face: 'smile', look: 1, armR: .4, bendR: -1.8, armL: .4, bendL: -1.8, holdR: sack(.6), front: duendeFront }, { set: 'estudio', y: Math.abs(Math.sin(t * 4)) * .05 });
    }
    // cierre
    if (sh === 8) {
      const wv = WAVE(t);
      E.put('alex', .6, .6, { t, face: 'grin', armR: wv[0], bendR: wv[1] }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .5, look: 1, armR: UP[0], bendR: UP[1], holdR: tick() }, { set: 'salon' });
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) { E.stamp(t, -1, '🎄 LOTERÍA DE NAVIDAD', 540, 470, { col: '#2f9e44', size: 62, rot: -.03 }); E.title(t, -1, ['¿CUÁNTO SE', 'LLEVA HACIENDA?'], { y: 610, size: 96, out: T.ono + .2 }); E.flash(t, .05, .3); }
    if (sh === 0) E.stamp(t, T.ono, '…O NO 😏', 540, 1380, { col: '#ffd43b', fg: '#1d2340', size: 80, rot: .05 });
    if (sh === 1) { E.stamp(t, T.decimo, 'POR CADA DÉCIMO', 540, 560, { col: '#ffd43b', fg: '#1d2340', size: 60 }); E.stamp(t, T.toca, '¡NO LOS TOCA! 🙅', 540, 1440, { col: '#2f9e44', size: 66, rot: .04 }); }
    if (sh === 2) {
      const items = [['reintegro', 'Reintegro · 20 €'], ['pedrea', 'Pedrea · 100 €'], ['quinto', 'Quinto · 6.000 €'], ['cuarto', 'Cuarto · 20.000 €']];
      const k0 = rise(t, T.reintegro - .15); if (k0 > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k0); ctx.fillStyle = 'rgba(255,255,255,.94)'; rrect(90, 1170, 900, 520, 40); ctx.fill(); ctx.restore(); }
      items.forEach(([w, s], i) => { const k = rise(t, T[w]); if (k > 0) { text('✅', 165, 1260 + i * 115, 62, '#000', { weight: 400, scale: k }); text(s, 225, 1260 + i * 115, 62, '#1d2340', { align: 'left', weight: 900, alpha: Math.min(1, k) }); } });
      E.stamp(t, T.enteros, 'ENTEROS PARA TI 💶', 540, 460, { col: '#2f9e44', size: 64, rot: -.04 });
    }
    if (sh === 3) { E.stamp(t, T.cuenta, 'CUENTA POR DÉCIMO', 540, 430, { col: '#4dabf7', size: 62 }); E.stamp(t, T.sesenta, '3 × 20.000 = 60.000 €', 540, 1380, { col: '#1d2340', size: 62, rot: .03 }); E.stamp(t, T.uno, '0 € PARA EL DUENDE', 540, 1520, { col: '#2f9e44', size: 58, rot: -.04 }); }
    if (sh === 4) { E.title(t, T.solo, ['SOLO PILLA CON:'], { y: 470, size: 80, cols: ['#ffffff'] }); [['gordo', 'EL GORDO'], ['segundo', '2.º PREMIO'], ['tercero', '3.º PREMIO']].forEach(([w, s], i) => E.stamp(t, T[w], s, 200 + i * 340, 610 + (i % 2) * 30, { col: '#e03131', size: 48, rot: (i - 1) * .06 })); E.stamp(t, T.veinte, '20 % DE LO QUE PASE DE 40.000 €', 540, 1420, { col: '#ffd43b', fg: '#1d2340', size: 46, rot: .03 }); }
    if (sh === 6) { E.stamp(t, T.compartes, '¿DÉCIMO COMPARTIDO?', 540, 1330, { col: '#cc5de8', size: 60 }); E.stamp(t, T.decidlo, 'DECIDLO AL COBRAR 🏦', 540, 1460, { col: '#2f9e44', size: 62, rot: .04 }); E.stamp(t, T.regalo, 'SI NO… ¿UN REGALO? 🎁', 540, 1590, { col: '#e03131', size: 58, rot: -.04 }); }
    if (sh === 7) { E.stamp(t, T.tocado2 - .1, '¿NO TE HA TOCADO?', 540, 520, { col: '#1d2340', size: 62 }); E.stamp(t, T.reglas, 'MISMAS REGLAS ✅', 540, 1460, { col: '#2f9e44', size: 64, rot: .04 }); }
    if (sh === 8) { E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y compártelo 🎟'], { y: 470, size: 96, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' }); E.stamp(t, T.comparta - .2, 'HASTA 40.000 € POR DÉCIMO: 0 € A HACIENDA', 540, 1440, { col: '#2f9e44', size: 38 }); }
  },
});
