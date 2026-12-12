// Vídeo: ¿1.000 € en oro, acciones o un ETF?
const { THREE, V3, w, mk, mat } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
const T = {
  tienes: w('tienes'), oro: w('oro'), acciones: w('acciones'), etf: w('etf'), casi: w('casi'), nadie: w('nadie'),
  el: w('el'), oro2: w('oro', 1), no: w('no'), nada: w('nada'), solo: w('solo'), sube: w('sube'), entre: w('entre'), perdio: w('perdio'),
  las: w('las'), acciones2: w('acciones', 1), compras: w('compras'), trocito: w('trocito'), sola: w('sola'), multiplicar: w('multiplicar'), quebrar: w('quebrar'), cero: w('cero'),
  etf2: w('etf', 1), cesta: w('cesta'), compra: w('compra', 1), poquito: w('poquito'), cientos: w('cientos'), miles: w('miles'), vez: w('vez'), quiebra: w('quiebra'), casi3: w('casi', 2), notas: w('notas'),
  entonces: w('entonces'), seguro: w('seguro'), verdad: w('verdad'), ninguno: w('ninguno'), todos: w('todos'), bajar: w('bajar'), pero: w('pero'), riesgo: w('riesgo'), sola3: w('sola', 2), arriesgado: w('arriesgado'), etf3: w('etf', 2), diversificado: w('diversificado'), reparte: w('reparte'),
  recuerda: w('recuerda'), reglas: w('reglas'), diversifica: w('diversifica', 1), piensa: w('piensa'), nunca: w('nunca'), necesitar: w('necesitar'), guardalo: w('guardalo'),
};
console.log(T);

E.shots([
  { t: 0, set: 'salon', p: [0, 2.6, 9.8], p2: [0, 2.5, 9.0], q: [0, 1.85, 0] },
  { t: T.casi - .1, set: 'salon', p: [-1.0, 2.7, 7.4], p2: [-.8, 2.6, 6.6], q: [-.3, 1.9, 0] },
  { t: T.el - .1, set: 'estudio', p: [0, 2.4, 7.6], p2: [-.1, 2.3, 7.1], q: [-.4, 1.3, 0] },
  { t: T.entre - .1, set: 'estudio', p: [-.1, 2.2, 6.6], p2: [-.2, 2.1, 6.0], q: [-.4, 1.3, 0] },
  { t: T.las - .1, set: 'estudio', p: [-.3, 2.5, 8.8], p2: [-.2, 2.4, 8.0], q: [-.1, 1.6, 0] },
  { t: T.sola - .1, set: 'estudio', p: [.9, 2.2, 6.6], p2: [.6, 2.2, 5.9], q: [.3, 1.5, 0] },
  { t: T.etf2 - .15, set: 'estudio', p: [-.3, 3.6, 7.4], p2: [-.3, 3.3, 6.6], q: [-.3, .9, 0] },
  { t: T.entonces - .1, set: 'salon', p: [1.2, 2.7, 5.6], p2: [1.0, 2.6, 4.8], q: [.5, 2.5, .6] },
  { t: T.verdad - .1, set: 'estudio', p: [0, 2.5, 8.0], p2: [0, 2.4, 7.3], q: [0, 1.0, 0] },
  { t: T.pero - .1, set: 'estudio', p: [0, 2.6, 8.0], p2: [0, 2.5, 7.3], q: [0, 1.35, 0] },
  { t: T.recuerda - .1, set: 'salon', p: [0, 2.9, 9.8], p2: [0, 2.9, 9.2], q: [0, 2.3, 0] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// ---------- objetos ----------
// lingote (tronco de pirámide de 4 caras)
function makeIngot() {
  const g = new THREE.Group(); E.scene.add(g);
  const gm = mat('#f0b429', .28, { metalness: .65, emissive: '#5a3a00', emissiveIntensity: .5 });
  const m = mk(new THREE.CylinderGeometry(.5, .7, .42, 4, 1), gm, [0, .21, 0], [0, Math.PI / 4, 0], g); m.scale.set(1.55, 1, .8);
  const c = E.card(200, 90, () => text('999', 100, 48, 64, '#a86f08', { weight: 900 }), { ppu: 330 }); c.mesh.position.set(0, .43, .05); c.mesh.rotation.x = -Math.PI / 2; g.add(c.mesh);
  return E.auto(g);
}
const ingot = makeIngot();
const pedestal = E.auto(E.box(1.6, .5, 1.1, '#2b3166', .05, .6));
// panadería (fachada 2D con cuerpo 3D)
const SHOP_W = 600, SHOP_H = 820; let shopK = -1;
const loaves = (x, y, ww, hh) => { for (let i = 0; i < 5; i++) { const cx = x + 50 + i * (ww - 100) / 4, cy = y + hh - 60; ell(cx, cy, 44, 26, '#d9893b'); ctx.strokeStyle = '#a85d1c'; ctx.lineWidth = 5; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(cx + k * 16 - 8, cy - 14); ctx.lineTo(cx + k * 16 + 8, cy + 10); ctx.stroke(); } } ctx.save(); ctx.translate(x + ww / 2, y + 90); ctx.scale(.55, .55); cake(); ctx.restore(); };
const shopCard = E.card(SHOP_W, SHOP_H, () => bakery(0, 0, SHOP_W, SHOP_H, 0, loaves), { ppu: 300, lit: true });
const shop = new THREE.Group(); E.scene.add(shop); shop.add(shopCard.mesh); shopCard.mesh.position.set(0, SHOP_H / 300 / 2, .01);
mk(E.rbox(SHOP_W / 300, SHOP_H / 300, .9, .04), mat('#c9a27a', .9), [0, SHOP_H / 600, -.46], [0, 0, 0], shop);
mk(E.rbox(SHOP_W / 300 + .1, .1, 1.0, .03), mat('#7a4a2a', .8), [0, SHOP_H / 300 + .05, -.45], [0, 0, 0], shop);
E.auto(shop);
const setShop = k => { k = Math.round(k * 40) / 40; if (k === shopK) return; shopK = k; shopCard.redraw(() => bakery(0, 0, SHOP_W, SHOP_H, k, loaves)); };
// trocito de tarta que vuela hacia Alex
const sliceCard = E.auto(E.card(200, 160, () => { ctx.translate(100, 90); slice(150); }, { ppu: 330, billboard: true }));
// monedas que salen de la tienda
const shopBurst = E.burst(16, S.estudio.clone().add(V3(.7, 1.6, .3)), { seed: 77, spread: 1.0, up: [4, 6], fwd: 1.0 }); shopBurst.coins.forEach(c => E.auto(c.m));
// cesta ETF (caja abierta con cubitos)
const CR = { w: 2.0, d: 1.2, h: .62 };
function makeCrate() {
  const g = new THREE.Group(); E.scene.add(g); const wood = mat('#b8783a', .8), wood2 = mat('#8a5a2b', .8);
  mk(E.rbox(CR.w, .08, CR.d, .02), wood2, [0, .04, 0], [0, 0, 0], g);
  mk(E.rbox(CR.w, CR.h, .08, .02), wood, [0, CR.h / 2, CR.d / 2], [0, 0, 0], g); mk(E.rbox(CR.w, CR.h, .08, .02), wood2, [0, CR.h / 2, -CR.d / 2], [0, 0, 0], g);
  for (const s of [-1, 1]) mk(E.rbox(.08, CR.h, CR.d, .02), wood, [s * CR.w / 2, CR.h / 2, 0], [0, 0, 0], g);
  for (const y of [.2, .42]) mk(new THREE.BoxGeometry(CR.w + .02, .035, .02), mat('#6b3f15'), [0, y, CR.d / 2 + .045], [0, 0, 0], g);
  const lab = E.card(260, 110, () => { ctx.fillStyle = '#fff'; rrect(4, 4, 252, 102, 20); ctx.fill(); text('ETF', 130, 58, 76, '#0e2c24', { weight: 900 }); }, { ppu: 420 }); lab.mesh.position.set(0, .32, CR.d / 2 + .06); g.add(lab.mesh);
  const cubes = []; const cols = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b', '#20c997', '#748ffc'];
  const geo = E.rbox(.3, .3, .3, .05); let i = 0;
  for (let L = 0; L < 3; L++) for (let b = 0; b < 3; b++) for (let a = 0; a < 6; a++) { const m = new THREE.Mesh(geo, mat(cols[(i * 5 + L) % 8], .55)); m.castShadow = true; m.userData.home = V3(-CR.w / 2 + .2 + a * .32 + (L % 2) * .06, .25 + L * .31, -CR.d / 2 + .25 + b * .35); m.rotation.y = (i * 1.7) % .5 - .25; g.add(m); cubes.push(m); i++; }
  return { g: E.auto(g), cubes };
}
const crate = makeCrate();
const GREY = 46; // cubito que "quiebra" (capa de arriba, delante)
const setCrate = (t, fill0, fill1, greyK = 0) => { const n = crate.cubes.length; crate.cubes.forEach((m, i) => { const t0 = lerp(fill0, fill1, i / n), k = P(t, t0, t0 + .35); m.visible = k > 0; if (!m.visible) return; m.position.copy(m.userData.home); m.position.y += (1 - eOut(k)) * 3.2; if (i === GREY && greyK > 0) { m.material.color.set(mix(['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b', '#20c997', '#748ffc'][(i * 5 + 2) % 8], '#6c717d', clamp(greyK * 3))); const s = 1 - clamp((greyK - .4) * 2); m.scale.setScalar(Math.max(.001, s)); m.visible = s > .01; } else { m.scale.setScalar(1); } }); };
const greyBase = crate.cubes[GREY].material.color.clone();
// medidores de riesgo
const bar = col => E.auto(E.box(.5, 1, .5, col, .05, .5));
const barA = bar('#e03131'), barB = bar('#94d82d');
barA.geometry.translate(0, .5, 0); barB.geometry.translate(0, .5, 0);
// tarjetas de las 3 reglas
const rules = [['🧺', 'Diversifica', ''], ['⏳', 'Largo plazo', ''], ['🚫', 'Solo dinero', 'que no necesites']].map(([e, a, b], i) => { const c = E.auto(E.card(380, 340, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 360, 320, 40); ctx.fill(); ctx.fillStyle = ['#4dabf7', '#20c997', '#ff922b'][i]; rrect(10, 10, 360, 60, [40, 40, 0, 0]); ctx.fill(); text(String(i + 1), 190, 42, 44, '#fff', { weight: 900 }); text(e, 190, 150, 96, '#000', { weight: 400 }); text(a, 190, b ? 252 : 270, 44, '#1d2340', { weight: 900 }); if (b) text(b, 190, 300, 34, '#1d2340', { weight: 800 }); }, { ppu: 420, billboard: true })); c.mesh.position.copy(S.salon).add(V3((i - 1) * 1.05, 3.35, 1.4)); return c; });

const place = (o, set, x, y, z, s = 1, ry = 0) => { const g = o.g || o.mesh || o; g.visible = true; g.position.copy(S[set]).add(V3(x, y, z)); g.scale.setScalar(s); g.rotation.y = ry; };

E.sfx.push(['pop', T.oro], ['pop', T.acciones2 > 0 ? T.acciones : T.acciones], ['pop', T.etf], ['boing', T.casi], ['ding', T.oro2], ['sad', T.nada], ['whoosh', T.sube], ['whoosh', T.entre], ['thud', T.perdio + .4], ['pop', T.acciones2], ['slurp', T.trocito], ['coins', T.multiplicar], ['boom', T.quebrar + .1], ['pop', T.cesta], ...Array.from({ length: 10 }, (_, i) => ['pop', lerp(T.poquito, T.vez, i / 10)]), ['sad', T.quiebra + .2], ['ding', T.notas], ['boing', T.entonces], ['boom', T.ninguno], ['thud', T.bajar], ['whoosh', T.pero], ['thud', T.arriesgado], ['ding', T.reparte], ['pop', T.diversifica], ['pop', T.piensa], ['pop', T.nunca], ['ding', T.guardalo]);
E.shake(T.quebrar + .1, .1);

const billsHold = () => { ctx.save(); ctx.rotate(-.2); bills(0, -10, 120); ctx.restore(); };
E.start({
  preview: 1.2,
  update(t) {
    const sh = E.shotAt(t);
    // gancho: Alex con 1.000 € y las tres opciones que aparecen delante
    if (sh === 0) {
      E.put('alex', 0, -1.2, { t, face: t > T.etf ? 'worried' : 'smile', look: 0, armR: HOLD[0], bendR: HOLD[1], holdR: billsHold }, { set: 'salon' });
      const ko = rise(t, T.oro - .15), ka = rise(t, T.acciones - .15), ke = rise(t, T.etf - .15);
      if (ko > 0) { place(ingot, 'salon', -1.0, 0, 1.4, .4 * ko, t * .6); }
      if (ka > 0) { setShop(0); place(shop, 'salon', 0, 0, 1.1, .3 * ka); }
      if (ke > 0) { place(crate.g, 'salon', 1.0, 0, 1.4, .4 * ke, -.25); setCrate(t, T.etf - .15, T.etf + .5); }
    }
    if (sh === 1) {
      E.put('lucia', -1.15, -.2, { t, face: 'smile', talk: .5, look: 1, armR: SHRUG[0], bendR: SHRUG[1], armL: SHRUG[0], bendL: SHRUG[1] }, { set: 'salon' });
      E.put('alex', .6, .6, { t, face: 'worried', look: -1, armR: HOLD[0], bendR: HOLD[1], holdR: billsHold }, { set: 'salon' });
    }
    // oro
    if (sh === 2 || sh === 3) {
      place(pedestal, 'estudio', 0, .25, 0); place(ingot, 'estudio', 0, .5, 0, 1.25, t * .5);
      E.put('alex', -1.3, .4, { t, face: sh === 3 ? (t > T.perdio ? 'shock' : 'worried') : t > T.solo ? 'smile' : (t > T.no ? 'worried' : 'grin'), look: 1, armL: t > T.no && sh === 2 ? SHRUG[0] : .1, bendL: t > T.no && sh === 2 ? SHRUG[1] : 0, armR: POINT[0], bendR: POINT[1], sweat: sh === 3 && t > T.perdio }, { set: 'estudio', s: .78 });
    }
    // acciones
    if (sh === 4 || sh === 5) {
      setShop(sh === 5 ? P(t, T.quebrar, T.quebrar + .7) : 0); place(shop, 'estudio', .7, 0, -.4);
      const got = t > T.trocito + .55;
      E.put('alex', -1.2, 1.0, { t, face: sh === 5 ? (t > T.quebrar + .1 ? 'shock' : (t > T.multiplicar ? 'grin' : 'smile')) : (got ? 'grin' : 'smile'), sweat: sh === 5 && t > T.quebrar + .1, look: 1, armR: got ? HOLD[0] : POINT[0], bendR: got ? HOLD[1] : POINT[1], holdR: got ? () => { ctx.save(); ctx.translate(0, -20); slice(90, sh === 5 ? P(t, T.quebrar, T.quebrar + .5) : 0); ctx.restore(); } : null }, { set: 'estudio' });
      if (sh === 4) { const k = eIO(P(t, T.trocito - .1, T.trocito + .55)); if (k > 0 && k < 1) { sliceCard.mesh.visible = true; const a = S.estudio.clone().add(V3(.7, 1.6, .2)), b = E.hand('alex'); const p = a.lerp(b, k); p.y += Math.sin(k * Math.PI) * .8; sliceCard.mesh.position.copy(p); } }
      if (sh === 5) shopBurst.update(t, T.multiplicar - .1, { hide: T.quebrar });
    }
    // ETF
    if (sh === 6) {
      place(crate.g, 'estudio', 0, 0, 0, 1); setCrate(t, T.poquito - .3, T.vez, P(t, T.quiebra - .1, T.quiebra + .9));
      E.put('alex', -1.45, 1.2, { t, face: t > T.notas - .3 ? 'grin' : (t > T.quiebra ? 'worried' : 'smile'), look: 1, armR: POINT[0], bendR: POINT[1] }, { set: 'estudio', s: .9 });
    }
    // ¿qué es lo más seguro?
    if (sh === 7) {
      E.put('alex', .6, .6, { t, face: 'worried', look: -.3, armR: SCRATCH[0], bendR: SCRATCH[1] }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'smile', talk: .4, look: 1 }, { set: 'salon' });
    }
    // ninguno es 100 % seguro: los tres bajan
    if (sh === 8) {
      const dip = i => { const t0 = T.todos + i * .15; return -.25 * Math.sin(P(t, t0, t0 + .5) * Math.PI) - .12 * P(t, t0 + .5, t0 + .8); };
      place(ingot, 'estudio', -1.0, .05 + dip(0) + .12, .3, .7, .4); setShop(0); place(shop, 'estudio', 0, Math.max(0, 0 + dip(1)), -.3, .42); place(crate.g, 'estudio', 1.0, Math.max(0, dip(2)) + (dip(2) < 0 ? 0 : 0), .3, .5, -.3); crate.g.position.y = S.estudio.y + Math.min(0, dip(2)) * .5; setCrate(t, -2, -1);
    }
    // el riesgo no es el mismo
    if (sh === 9) {
      setShop(0); place(shop, 'estudio', -.85, 0, .1, .45); place(crate.g, 'estudio', .9, 0, .4, .55, -.2); setCrate(t, -2, -1);
      const hA = 1.7 * eOut(P(t, T.sola3, T.arriesgado + .3)), hB = 1.0 * eOut(P(t, T.diversificado, T.reparte + .3));
      barA.visible = hA > .01; barA.position.copy(S.estudio).add(V3(-.85, 0, -.75)); barA.scale.set(1, Math.max(.001, hA), 1);
      barB.visible = hB > .01; barB.position.copy(S.estudio).add(V3(.9, 0, -.6)); barB.scale.set(1, Math.max(.001, hB), 1);
    }
    // 3 reglas
    if (sh === 10) {
      rules.forEach((c, i) => E.show(c, rise(t, [T.diversifica, T.piensa, T.nunca][i] - .1), .98));
      E.put('lucia', -1.0, -.4, { t, face: 'grin', talk: .5, look: 1, armR: UP[0], bendR: UP[1] }, { set: 'salon' });
      E.put('alex', 1.0, -.2, { t, face: 'smile', look: -1, armL: t > T.nunca ? UP[0] : .1, bendL: t > T.nunca ? UP[1] : 0 }, { set: 'salon' });
    }
    if (sh === 11) {
      const wv = WAVE(t), wv2 = WAVE(t + .3);
      E.put('alex', .6, .6, { t, face: 'grin', look: 0, armR: wv[0], bendR: wv[1] }, { set: 'salon' });
      E.put('lucia', -1.15, -.2, { t, face: 'grin', talk: .3, look: 1, armR: wv2[0], bendR: -wv2[1] + .4 }, { set: 'salon' });
    }
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) {
      E.title(t, -1, ['¿ORO, ACCIONES', 'O UN ETF? 🤔'], { y: 640, size: 98, out: T.casi - .35 });
      E.stamp(t, .25, '1.000 € 💶', 540, 1020, { col: '#2f9e44', size: 64, rot: .05, tOut: T.oro - .3 });
      const lab = [['ORO', T.oro, V3(-1.0, 0, 1.4)], ['ACCIONES', T.acciones, V3(0, 0, 1.1)], ['ETF', T.etf, V3(1.0, 0, 1.4)]];
      lab.forEach(([s, t0, v]) => E.tag(t, t0, s, S.salon.clone().add(v).add(V3(0, -.18, .35)), { size: 46, col: '#ffe066' }));
    }
    if (sh === 1) { E.stamp(t, T.nadie - .05, 'CASI NADIE SABE LA DIFERENCIA 🤷', 540, 600, { col: '#20c997', fg: '#0b2a22', size: 44 }); }
    if (sh === 2) {
      E.stamp(t, T.oro2 - .05, '🥇 EL ORO', 540, 560, { col: '#f0b429', fg: '#1d2340', size: 74 });
      E.tag(t, T.nada - .1, 'te paga: 0 €/mes', S.estudio.clone().add(V3(0, 1.75, 0)), { size: 52, col: '#ff8787' });
      E.stamp(t, T.sube - .05, 'SOLO GANAS SI SUBE 📈', 540, 1480, { col: '#2f9e44', size: 52, rot: .04 });
    }
    if (sh === 3) { E.dim(P(t, T.entre - .1, T.entre + .2), .6); goldChart(90, 520, 900, 640, eOut(P(t, T.entre - .1, T.entre + .25)), t, T.entre); E.stamp(t, T.perdio + .5, 'TAMBIÉN CAE ⚠️', 540, 1320, { size: 60, rot: .04 }); }
    if (sh === 4) { E.stamp(t, T.acciones2 - .05, '🏪 LAS ACCIONES', 540, 560, { col: '#4dabf7', size: 68 }); E.stamp(t, T.trocito + .3, 'UN TROCITO DE EMPRESA 🍰', 540, 1480, { col: '#1d2340', size: 50, rot: .04 }); }
    if (sh === 5) {
      E.stamp(t, T.multiplicar, 'x3 🚀', 760, 600, { col: '#2f9e44', size: 90, rot: -.1, tOut: T.quebrar - .2 });
      if (t > T.quebrar) { E.stamp(t, T.cero - .1, '0 € 💀', 540, 600, { size: 100, rot: .08 }); E.flash(t, T.quebrar + .1, .3); }
      E.stamp(t, T.sola - .05, 'UNA SOLA EMPRESA', 540, 1480, { col: '#1d2340', size: 54, rot: .03 });
    }
    if (sh === 6) {
      E.stamp(t, T.cesta - .1, 'ETF = UNA CESTA 🧺', 540, 560, { col: '#20c997', fg: '#0b2a22', size: 64 });
      E.tag(t, T.cientos, 'cientos de empresas', S.estudio.clone().add(V3(0, 1.45, 0)), { size: 50, col: '#ffe066', tOut: T.quiebra - .2 });
      E.tag(t, T.quiebra, '1 quiebra', S.estudio.clone().add(V3(.35, 1.4, .6)), { size: 46, col: '#ff8787', tOut: T.notas + .2 });
      E.stamp(t, T.casi3 - .05, 'CASI NI LO NOTAS 😌', 540, 1480, { col: '#2f9e44', size: 56, rot: .04 });
    }
    if (sh === 7) { const [x, y] = E.proj(E.head('alex')); qmarks(x, y - 240, t, P(t, T.entonces, T.entonces + .6)); E.stamp(t, T.seguro - .2, '¿LO MÁS SEGURO? 🤔', 540, 560, { col: '#ffd43b', fg: '#1d2340', size: 66 }); }
    if (sh === 8) {
      E.stamp(t, T.ninguno, 'NINGUNO ES 100 % SEGURO ⚠️', 540, 560, { col: '#e03131', size: 52 });
      [[-1.0, .3], [0, -.3], [1.0, .3]].forEach(([x, z], i) => E.tag(t, T.todos + i * .15, '▼', S.estudio.clone().add(V3(x, 1.5, z)), { size: 80, col: '#ff6b6b' }));
      E.stamp(t, T.bajar - .1, 'TODOS PUEDEN BAJAR', 540, 1480, { col: '#1d2340', size: 54, rot: .04 });
    }
    if (sh === 9) {
      E.stamp(t, T.riesgo - .05, 'EL RIESGO NO ES EL MISMO', 540, 560, { col: '#cc5de8', size: 54 });
      E.tag(t, T.arriesgado - .1, 'RIESGO ALTO', S.estudio.clone().add(V3(-.85, 1.95, -.75)), { size: 46, col: '#ff8787' });
      E.tag(t, T.reparte - .1, 'riesgo repartido', S.estudio.clone().add(V3(.9, 1.25, -.6)), { size: 42, col: '#c0eb75' });
      E.tag(t, T.sola3 - .1, '1 acción', S.estudio.clone().add(V3(-.85, -.05, .6)), { size: 40 });
      E.tag(t, T.etf3 - .1, 'ETF', S.estudio.clone().add(V3(.9, -.05, .9)), { size: 40 });
    }
    if (sh === 10) E.stamp(t, T.reglas - .1, '3 REGLAS 📌', 540, 1530, { col: '#ffd43b', fg: '#1d2340', size: 74 });
    if (sh === 11) { E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y sígueme 👆'], { y: 640, size: 100, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' }); E.stamp(t, T.guardalo + .5, 'Invertir siempre tiene riesgo ⚠️', 540, 1480, { col: '#1d2340', size: 40, rot: 0 }); }
  },
});
