// Vídeo: Rebajas, ¿70 % sobre qué precio? (7 de enero de 2027) (2,5D + corte anime)
import { animeRebajas, ANIME } from './anime_rebajas.js';
const { THREE, V3, mat, mk } = E, S = E.SETS;
E.legalTop = true;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
let LAST = -1; const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const N = w => { const x = WORDS.find(([t, s]) => t > LAST && norm(s) === w); if (!x) { console.error('palabra no encontrada', w); return LAST; } return (LAST = x[0]); };
const T = {
  setenta: N('70'), pero: N('pero'), precio: N('precio'), abrigo: N('abrigo'), antes: N('antes'), cien: N('100'), ahora: N('ahora'), treinta: N('30'),
  pero2: N('pero'), semanas: N('semanas'), cuarenta: N('40'), tu: N('tu'), chollo: N('chollo'), setenta2: N('70'), es: N('es'), veinticinco: N('25'),
  habian: N('habian'), luffy: N('luffy'), y: N('y'), vale: N('vale'), ley: N('ley'), antes2: N('antes'), bajo: N('bajo'), dias: N('dias'),
  el: N('el'), truco: N('truco'), foto: N('foto'), compara: N('compara'), rebajen: N('rebajen'), y2: N('y'), necesitas: N('necesitas'), ahorras: N('ahorras'), gastas: N('gastas'), treinta3: N('30'),
  te: N('te'), colado: N('colado'), sigueme: N('sigueme'), mas: N('mas'),
};
console.log(T);
const A0 = T.habian - .1, INK = '#1d2340';

// ---------- cámara ----------
E.shots([
  { t: 0, set: 'estudio', p: [.3, 2.5, 11.2], p2: [.05, 2.4, 10.5], q: [.05, 2.0, 0] },
  { t: T.abrigo - .12, set: 'estudio', p: [1.5, 2.2, 6.4], p2: [1.2, 2.1, 5.7], q: [.75, 1.75, 0] },
  { t: T.pero2 - .1, set: 'estudio', p: [-.2, 2.4, 10.4], p2: [0, 2.3, 9.8], q: [.05, 1.95, 0] },
  { t: T.tu - .1, set: 'salon', p: [0, 2.5, 9.6], p2: [0, 2.4, 9.0], q: [0, 2.1, 0] },
  { t: A0, set: 'salon', p: [0, 2.6, 8], q: [0, 2.3, 0] },
  { t: T.y - .12, set: 'estudio', p: [.2, 2.6, 11.2], p2: [.08, 2.5, 10.7], q: [.08, 1.95, 0] },
  { t: T.el - .1, set: 'estudio', p: [-.1, 2.4, 10.4], p2: [.05, 2.3, 9.8], q: [.05, 1.95, 0] },
  { t: T.y2 - .08, set: 'salon', p: [.2, 2.5, 11.2], p2: [.1, 2.4, 10.7], q: [.1, 2.05, 0] },
  { t: T.te - .12, set: 'salon', p: [0, 2.5, 9.4], p2: [0, 2.6, 10.2], q: [0, 2.15, 0], ease: eOut },
]);

// ---------- objetos ----------
// abrigo en su percha (dibujo 2D dentro del mundo 3D)
const coatDraw = (col = '#e8a33a') => () => {
  const D = shade(col, .72), K = '#3b2417'; ctx.lineJoin = ctx.lineCap = 'round';
  ctx.strokeStyle = '#5c6270'; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(300, 48, 26, Math.PI * .95, Math.PI * 2.4); ctx.lineTo(300, 104); ctx.stroke();
  const sleeve = s => { ctx.beginPath(); ctx.moveTo(300 + s * 130, 150); ctx.quadraticCurveTo(300 + s * 226, 190, 300 + s * 236, 520); ctx.lineTo(300 + s * 156, 536); ctx.lineTo(300 + s * 126, 300); ctx.closePath(); ctx.fillStyle = s > 0 ? D : shade(col, .88); ctx.fill(); ctx.strokeStyle = K; ctx.lineWidth = 9; ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(300 + s * 153, 494); ctx.lineTo(300 + s * 235, 480); ctx.stroke(); }; sleeve(-1); sleeve(1);
  const g = ctx.createLinearGradient(140, 0, 470, 0); g.addColorStop(0, shade(col, 1.1)); g.addColorStop(.55, col); g.addColorStop(1, D);
  ctx.beginPath(); ctx.moveTo(228, 108); ctx.lineTo(372, 108); ctx.quadraticCurveTo(440, 126, 446, 190); ctx.quadraticCurveTo(436, 420, 474, 700); ctx.quadraticCurveTo(300, 736, 126, 700); ctx.quadraticCurveTo(164, 420, 154, 190); ctx.quadraticCurveTo(160, 126, 228, 108); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = K; ctx.lineWidth = 10; ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(300, 270); ctx.lineTo(304, 718); ctx.stroke();
  poly([[228, 106], [186, 200], [250, 222], [236, 260], [300, 330], [300, 190]], shade(col, .85)); poly([[372, 106], [414, 200], [350, 222], [364, 260], [300, 330], [300, 190]], shade(col, .78)); ctx.lineWidth = 7; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(300 + s * 72, 106); ctx.lineTo(300 + s * 114, 200); ctx.lineTo(300 + s * 50, 222); ctx.lineTo(300 + s * 64, 260); ctx.lineTo(300, 330); ctx.stroke(); }
  poly([[250, 106], [350, 106], [300, 190]], '#7a3b2a');
  for (const y of [390, 480, 570]) for (const x of [262, 342]) { ell(x, y, 13, 13, K); ell(x - 3, y - 3, 5, 5, '#a9744f'); }
  ctx.lineWidth = 7; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(300 + s * 76, 540); ctx.lineTo(300 + s * 140, 526); ctx.lineTo(300 + s * 144, 560); ctx.lineTo(300 + s * 78, 574); ctx.closePath(); ctx.stroke(); }
};
const coat = (set, x, z, col, y = 1.42) => { const c = E.auto(E.card(600, 750, coatDraw(col), { ppu: 330, lit: true, shadow: true })); c.at = S[set].clone().add(V3(x, y, z)); c.mesh.position.copy(c.at); return c; };
// perchero
const rack = (set, x, w, z = 0) => { const g = new THREE.Group(); g.position.copy(S[set]).add(V3(x, 0, z)); E.scene.add(g); const m = mat('#8d99ae', .35, { metalness: .5 }); for (const s of [-1, 1]) { mk(new THREE.CylinderGeometry(.045, .045, 2.62, 20), m, [s * w / 2, 1.31, 0], [0, 0, 0], g); mk(E.rbox(.12, .1, .9, .04), m, [s * w / 2, .05, 0], [0, 0, 0], g); } mk(new THREE.CylinderGeometry(.045, .045, w, 20), m, [0, 2.6, 0], [0, 0, Math.PI / 2], g); return E.auto(g); };
const R1 = rack('estudio', 1.05, 2.3), coat1 = coat('estudio', 1.05, .06, '#e8a33a');
const R2 = rack('salon', .85, 2.3, -.2), coats2 = [['#4c6ef5', .2], ['#2f9e44', .85], ['#e64980', 1.5]].map(([c, x], i) => coat('salon', x, -.14 + i * .05, c, 1.76));
// etiqueta de cartón con agujero
const tagShape = (w, h, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(w / 2 - 70, 12); ctx.lineTo(w / 2 + 70, 12); ctx.lineTo(w - 14, 92); ctx.lineTo(w - 14, h - 14); ctx.lineTo(14, h - 14); ctx.lineTo(14, 92); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.lineJoin = 'round'; ctx.stroke(); ell(w / 2, 48, 17, 17, INK); };
const drawTag = (a, b) => () => { tagShape(520, 470, '#fff9db'); if (a > 0) { text('ANTES', 128, 170, 46, '#868e96', { weight: 900, scale: a }); text('100 €', 358, 168, 84, '#495057', { weight: 900, scale: a }); } if (b > 0) { ctx.strokeStyle = '#e03131'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(236, 190); ctx.lineTo(lerp(236, 476, Math.min(1, b)), lerp(190, 144, Math.min(1, b))); ctx.stroke(); ctx.fillStyle = '#e03131'; rrect(40, 262, 440, 164, 26); ctx.fill(); text('30 €', 260, 346, 132, '#ffffff', { weight: 900, scale: b }); } };
const TAG = V3(1.05, 1.3, .32);
const tagA = E.auto(E.card(520, 470, drawTag(1, 1), { ppu: 420, shadow: true })), tagB = E.auto(E.card(520, 470, () => { tagShape(520, 470, '#d3f9d8'); text('HACE 2 SEMANAS', 260, 172, 50, '#2b8a3e', { weight: 900 }); text('40 €', 260, 318, 170, '#1d2340', { weight: 900 }); }, { ppu: 420, shadow: true }));
// cartel de rebajas
const sign = E.auto(E.card(620, 340, () => { ctx.fillStyle = '#e03131'; rrect(10, 10, 600, 320, 44); ctx.fill(); ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 14; rrect(28, 28, 564, 284, 32); ctx.stroke(); text('REBAJAS', 310, 96, 66, '#ffffff', { weight: 900 }); text('-70 %', 310, 216, 160, '#ffd43b', { weight: 900 }); }, { ppu: 330, shadow: true }));
// calendario de 30 días
const calDraw = k => () => { ctx.fillStyle = '#ffffff'; rrect(8, 8, 804, 744, 40); ctx.fill(); ctx.fillStyle = '#e03131'; rrect(8, 8, 804, 132, 40); ctx.fill(); ctx.fillRect(8, 90, 804, 50); text('ÚLTIMOS 30 DÍAS', 410, 76, 72, '#fff', { weight: 900 }); for (let i = 0; i < 30; i++) { const x = 84 + (i % 6) * 130, y = 204 + Math.floor(i / 6) * 112, low = i === 15; ctx.fillStyle = low && k > .02 ? '#b2f2bb' : '#f1f3f5'; rrect(x - 57, y - 46, 114, 92, 16); ctx.fill(); if (!low) text(i > 21 ? '100' : '40', x, y + 2, 42, '#adb5bd', { weight: 800 }); else text('40 €', x, y + 2, 50, '#2b8a3e', { weight: 900, scale: 1 + .25 * k }); } if (k > .02) { ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(84 + 3 * 130, 204 + 2 * 112, 82, 64, -.08, -1.2, -1.2 + Math.PI * 2 * Math.min(1, k)); ctx.stroke(); } };
const cal = E.auto(E.card(820, 760, calDraw(0), { ppu: 330, shadow: true }));

// ---------- sonidos ----------
E.sfx.push(['party', .05], ['pop', T.pero], ['pop', T.cien], ['coins', T.treinta], ['whoosh', T.semanas - .1], ['ding', T.cuarenta], ['thud', T.setenta2 + .15], ['boing', T.veinticinco],
  ['whoosh', A0], ...ANIME.golpes.map(g => ['pop', A0 + g]), ['ding', A0 + ANIME.TPIN], ['boom', A0 + ANIME.TPOP], ['whoosh', A0 + ANIME.TFLY], ['sad', A0 + ANIME.TEND],
  ['thud', T.vale], ['pop', T.ley], ['ding', T.bajo], ['pop', T.truco], ['ding', T.foto + .1], ['pop', T.compara], ['boing', T.ahorras], ['coins', T.gastas], ['pop', T.te], ['party', T.sigueme]);

const phone = (flash) => () => { ctx.save(); ctx.rotate(-.12); ctx.fillStyle = '#1b1e2b'; rrect(-40, -104, 80, 142, 15); ctx.fill(); ctx.fillStyle = flash ? '#ffffff' : '#d0ebff'; rrect(-33, -96, 66, 124, 10); ctx.fill(); if (!flash) { text('40 €', 0, -36, 27, INK, { weight: 900 }); ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 4; rrect(-27, -60, 54, 48, 6); ctx.stroke(); } ctx.restore(); };
let tagKey = '', calKey = -1;

// ---------- cada fotograma ----------
E.start({
  preview: .6,
  update(t) {
    const sh = E.shotAt(t), wv = WAVE(t);
    const shop = () => { R1.visible = true; coat1.mesh.visible = true; coat1.mesh.rotation.z = Math.sin(t * 1.8) * .018; };
    if (sh === 0) {
      shop(); sign.mesh.visible = true; sign.mesh.position.copy(S.estudio).add(V3(1.05, 1.35, .5)); sign.mesh.rotation.z = -.07 + Math.sin(t * 5) * .025; sign.mesh.scale.setScalar(.92 + .04 * Math.sin(t * 8));
      const q = t > T.pero - .05; E.put('alex', -1.05, .4, { t, face: q ? 'think' : 'grin', look: 1, armR: q ? POINT[0] : UP[0], bendR: q ? POINT[1] : UP[1], armL: q ? SCRATCH[0] : UP[0], bendL: q ? SCRATCH[1] : UP[1] }, { set: 'estudio' });
    }
    if (sh === 1 || sh === 2) {
      shop();
      const a = rise(t, T.antes - .08), b = rise(t, T.ahora - .02), key = a.toFixed(2) + b.toFixed(2); if (key !== tagKey) { tagA.redraw(drawTag(a, b)); tagKey = key; }
      const f = P(t, T.semanas - .15, T.semanas + .45); tagA.mesh.visible = f < 1 && a > .01; tagA.mesh.scale.setScalar(Math.max(.001, a)); tagA.mesh.position.copy(S.estudio).add(TAG).add(V3(f * 1.1, -f * f * 2.6 + f * .5, f * .5)); tagA.mesh.rotation.z = Math.sin(t * 2.4) * .04 - f * 2.4;
      if (sh === 2) { tagB.mesh.visible = f > 0; tagB.mesh.position.copy(S.estudio).add(TAG).add(V3(0, 0, -.06)); tagB.mesh.rotation.z = Math.sin(t * 2.4) * .04; tagB.mesh.scale.setScalar(1 + .16 * rise(t, T.cuarenta - .05));
        E.put('lucia', -1.15, .5, { t, face: t > T.cuarenta ? 'grin' : 'smile', talk: .7, look: 1, armR: POINT[0], bendR: POINT[1] }, { set: 'estudio' }); }
    }
    if (sh === 3) { const s = t > T.setenta2 + .1; E.put('alex', 0, .6, { t, face: s ? 'shock' : 'worried', sweat: s, look: 0, armR: s ? UP[0] : .2, bendR: s ? UP[1] : 0, armL: s ? UP[0] : .2, bendL: s ? UP[1] : 0 }, { set: 'salon' }); }
    if (sh === 5) {
      const k = Math.round(P(t, T.bajo - .1, T.bajo + .5) * 20) / 20; if (k !== calKey) { cal.redraw(calDraw(k)); calKey = k; }
      E.show(cal, rise(t, T.y - .1), .84); cal.mesh.position.copy(S.estudio).add(V3(1.0, 1.6, .1)); cal.mesh.rotation.z = .015;
      E.put('lucia', -1.38, .5, { t, face: t < T.ley - .1 ? 'neutral' : 'smile', talk: .7, look: 1, armR: POINT[0], bendR: POINT[1] }, { set: 'estudio' });
    }
    if (sh === 6) {
      shop(); tagB.mesh.visible = true; tagB.mesh.scale.setScalar(1); tagB.mesh.rotation.z = Math.sin(t * 2.4) * .04; tagB.mesh.position.copy(S.estudio).add(TAG);
      E.put('alex', -.95, .55, { t, face: t > T.compara ? 'grin' : 'smile', look: 1, armR: 1.35, bendR: .55, holdR: phone(t > T.foto && t < T.foto + .14) }, { set: 'estudio' });
    }
    if (sh === 7) {
      R2.visible = true; coats2.forEach((c, i) => { c.mesh.visible = true; c.mesh.scale.setScalar(.74); c.mesh.rotation.z = Math.sin(t * 1.8 + i) * .02; });
      const s = t > T.ahorras - .05; E.put('alex', -1.12, .5, { t, face: t > T.gastas ? 'sad' : s ? 'worried' : 'think', look: 1, sweat: t > T.gastas, armR: s ? SHRUG[0] : .2, bendR: s ? SHRUG[1] : 0, armL: s ? SHRUG[0] : SCRATCH[0], bendL: s ? SHRUG[1] : SCRATCH[1] }, { set: 'salon' });
    }
    if (sh === 8) {
      const f = t > T.sigueme; E.put('lucia', .85, .4, { t, face: 'grin', talk: .7, look: f ? 0 : -1, armL: f ? UP[0] : POINT[0], bendL: f ? UP[1] : POINT[1] }, { set: 'salon' });
      E.put('alex', -.85, .5, { t, face: f ? 'grin' : 'worried', look: f ? 0 : 1, armR: f ? wv[0] : SCRATCH[0], bendR: f ? wv[1] : SCRATCH[1] }, { set: 'salon' });
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t), G = '#2f9e44', Y = { col: '#ffd43b', fg: INK };
    if (sh === 0) { E.title(t, -1, ['¿70 % DE', 'DESCUENTO?'], { y: 560, size: 128, out: T.pero - .1 }); E.title(t, T.pero - .05, ['¿SOBRE QUÉ', 'PRECIO? 🤨'], { y: 560, size: 118, cols: ['#ffffff', '#ffd43b'] }); }
    if (sh === 2) E.stamp(t, T.cuarenta - .05, '¡COSTABA 40 €!', 540, 560, { col: G, size: 74, rot: -.04 });
    if (sh === 3) {
      const d = P(t, T.setenta2 + .1, T.setenta2 + .8); if (d < 1) { ctx.save(); ctx.translate(540 + d * 260, 590 + d * d * 1500 - d * 120); ctx.rotate(-.05 + d * 1.6); ctx.fillStyle = '#e03131'; rrect(-270, -115, 540, 230, 44); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; rrect(-252, -97, 504, 194, 32); ctx.stroke(); text('-70 %', 0, 6, 164, '#fff', { weight: 900 }); ctx.restore(); }
      E.title(t, T.es - .02, ['-25 %'], { y: 590, size: 230, cols: ['#ffd43b'], shadowCol: '#7a4b00' });
    }
    if (sh === 4) { animeRebajas(t - A0); return; }
    if (sh === 5) { if (t < T.ley - .1) E.stamp(t, T.vale - .3, '🚫 ESO NO VALE', 540, 570, { size: 86, rot: -.05 }); else E.stamp(t, T.ley - .1, '📜 LO DICE LA LEY', 540, 570, { ...Y, size: 74, rot: -.03 }); E.stamp(t, T.bajo - .05, 'EL PRECIO MÁS BAJO', 540, 1450, { col: G, size: 64, rot: .03 }); }
    if (sh === 6) { E.flash(t, T.foto, .85, .3); if (t < T.compara - .1) E.stamp(t, T.truco - .1, '📸 EL TRUCO: HAZLE UNA FOTO', 540, 570, { ...Y, size: 56, rot: -.03 }); else E.stamp(t, T.compara - .08, '🔍 Y LUEGO COMPARA', 540, 570, { col: G, size: 66, rot: -.03 }); }
    if (sh === 7) { E.stamp(t, T.ahorras - .05, 'NO AHORRAS 70 €', 540, 560, { col: '#868e96', size: 70, rot: -.04 }); E.stamp(t, T.gastas - .05, 'GASTAS 30 € 💸', 540, 700, { size: 82, rot: .03 }); }
    if (sh === 8) { if (t < T.sigueme - .08) E.title(t, T.te - .05, ['¿TE LA HAN', 'COLADO? 👇'], { y: 580, size: 112, cols: ['#ffffff', '#ffd43b'] }); else E.title(t, T.sigueme - .05, ['➕ SÍGUEME', 'y que no te la cuelen'], { y: 580, size: 88, cols: ['#ffd43b', '#ffffff'], shadowCol: INK }); }
  },
});
