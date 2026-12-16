// Vídeo: ¿Te da miedo invertir? Los tres fantasmas (2,5D)
const { THREE, V3, mat, mk } = E, S = E.SETS;
E.legalTop = true;
S.magia = V3(120, 0, 0);
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
// N('palabra') = momento de la siguiente aparición de esa palabra
let LAST = -1; const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const N = w => { const x = WORDS.find(([t, s]) => t > LAST && norm(s) === w); if (!x) { console.error('palabra no encontrada', w); return LAST; } return (LAST = x[0]); };
const T = {
  enhorabuena: N('enhorabuena'), m1: N('miedo'), perder: N('perder'),
  si1: N('si'), cosa: N('cosa'), pasar: N('pasar'), repartes: N('repartes'), dificil: N('dificil'), bajar: N('bajar'), baja: N('baja'),
  m2: N('miedo'), ricos: N('ricos'), pues: N('pues'), poco: N('poco'), mono: N('monoculo'), opcional: N('opcional'),
  m3: N('miedo'), entiendo: N('entiendo'), este: N('a'), caso: N('caso'), entiendes: N('entiendes'), metas: N('metas'), euro: N('euro'),
  aunque: N('aunque'), susto: N('susto'), tres: N('tres'), diez: N('diez'), mil: N('mil'), setecientos: N('setecientos'), hoy: N('hoy'),
  doctor: N('doctor'), miro: N('miro'), catorce: N('catorce'), solo: N('solo'), uno: N('uno'), y: N('y'), cunado: N('cunado'), bolsa: N('bolsa'), martes: N('martes'),
  primero: N('primero'), luego: N('luego'), decide: N('decide'), y2: N('y'), prisa: N('prisa'), corre: N('corre'), contraria: N('contraria'),
  sigueme: N('sigueme'), fantasmas: N('fantasmas'), alquiler: N('alquiler'),
};

// ---------- cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [.2, 2.5, 9.8], p2: [.05, 2.4, 8.9], q: [.05, 2.15, 0] },
  { t: T.m1 - .1, set: 'salon', p: [-.5, 2.5, 10.4], p2: [0, 2.4, 9.5], q: [0, 2.1, 0] },
  { t: T.si1 - .1, set: 'estudio', p: [0, 2.7, 10.0], p2: [0, 2.5, 9.3], q: [0, 1.95, 0] },
  { t: T.repartes - .25, set: 'estudio', p: [0, 4.2, 10.4], p2: [0, 3.9, 9.5], q: [0, 1.75, 0] },
  { t: T.m2 - .1, set: 'estudio', p: [-1.2, 2.2, 9.2], p2: [-.2, 2.2, 8.4], q: [0, 1.75, 0] },
  { t: T.m3 - .1, set: 'salon', p: [.8, 2.4, 9.4], p2: [.2, 2.3, 8.4], q: [0, 1.8, 0] },
  { t: T.este - .1, set: 'estudio', p: [0, 2.7, 10.8], p2: [0, 2.5, 10.0], q: [0, 2.15, 0] },
  { t: T.aunque - .1, set: 'salon', p: [.4, 2.9, 10.2], p2: [.05, 2.6, 9.4], q: [.05, 1.95, 0] },
  { t: T.doctor - .25, set: 'magia', p: [0, 2.0, 9.8], p2: [0, 2.1, 8.2], q: [0, 2.05, 0] },
  { t: T.y - .1, set: 'salon', p: [-.5, 2.4, 8.8], p2: [0, 2.3, 7.8], q: [0, 1.65, 0] },
  { t: T.primero - .1, set: 'estudio', p: [0, 2.5, 10.6], p2: [0, 2.4, 10.0], q: [0, 2.2, 0] },
  { t: T.y2 - .1, set: 'oficina', p: [0, 2.6, 10.4], p2: [0, 2.5, 9.8], q: [0, 2.05, 0] },
  { t: T.sigueme - .1, set: 'salon', p: [0, 2.5, 9.6], p2: [0, 2.5, 10.8], q: [0, 2.35, 0], ease: eOut },
]);

// ---------- personajes ----------
CAST.cunado = { skin: '#e8b08a', hair: '#6b4423', style: 'bald', top: '#fcc419', pants: '#34406b', shoes: '#f1f3f5', apron: '#e03131', mustache: true };
CAST.vendedor = { skin: '#f0b48f', hair: '#2b1b14', style: 'short', top: '#7048e8', pants: '#3b2a7a', shoes: '#212529', tie: '#ffd43b' };
CAST.nino = { skin: '#f5c9a6', hair: '#d9962b', style: 'short', top: '#4dabf7', pants: '#34406b', shoes: '#e03131' };
// mago: caricatura propia, sin copiar la cara de ningún actor (decisión del usuario, 16/12/2026)
CAST.mago = { skin: '#eebd98', hair: '#33231c', style: 'short', top: '#2f4a7c', pants: 'rgba(0,0,0,0)', shoes: 'rgba(0,0,0,0)' };
function blanket() { // manta con hueco para la cara
  ctx.beginPath(); ctx.moveTo(0, -718); ctx.bezierCurveTo(130, -720, 150, -560, 160, -420); ctx.bezierCurveTo(185, -300, 190, -180, 200, -70);
  for (let i = 0; i < 5; i++) ctx.quadraticCurveTo(200 - i * 80 - 40, i % 2 ? -95 : -30, 200 - (i + 1) * 80, -66);
  ctx.bezierCurveTo(-190, -180, -185, -300, -160, -420); ctx.bezierCurveTo(-150, -560, -130, -720, 0, -718); ctx.closePath();
  ctx.moveTo(86, -520); ctx.ellipse(0, -520, 86, 92, 0, 0, Math.PI * 2, true);
  ctx.fillStyle = '#845ef7'; ctx.fill('evenodd'); ctx.strokeStyle = '#5f3dc4'; ctx.lineWidth = 7; ctx.stroke();
  for (const [x, y] of [[-110, -340], [90, -300], [-40, -230], [120, -160], [-130, -150], [20, -370], [30, -130]]) text('★', x, y, 44, '#ffd43b', { weight: 400 });
}
// capa del mago: se pinta detrás del cuerpo (en el momento en que el motor pinta la sombra)
const shadow0 = window.shadow;
function cape(t) {
  const w = Math.sin(t * 2.2) * 14;
  ctx.beginPath(); ctx.moveTo(-60, -415); ctx.bezierCurveTo(-150, -380, -190, -200, -205 + w, -70); ctx.quadraticCurveTo(-150, -110, -100, -60); ctx.quadraticCurveTo(-40, -100, 0, -50); ctx.quadraticCurveTo(40, -100, 100, -60); ctx.quadraticCurveTo(150, -110, 205 + w, -70); ctx.bezierCurveTo(190, -200, 150, -380, 60, -415); ctx.closePath();
  ctx.fillStyle = '#c92a2a'; ctx.fill(); ctx.strokeStyle = '#7d1414'; ctx.lineWidth = 7; ctx.stroke();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 20, -395); ctx.lineTo(s * 108, -415); ctx.quadraticCurveTo(s * 150, -480, s * 158, -585); ctx.quadraticCurveTo(s * 110, -540, s * 70, -440); ctx.closePath(); ctx.fillStyle = '#e03131'; ctx.fill(); ctx.stroke(); }
}
function magoFront(t) {
  // túnica cruzada, cinturón y colgante de dibujos
  ctx.strokeStyle = '#1d2f52'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-46, -396); ctx.lineTo(34, -270); ctx.moveTo(46, -396); ctx.lineTo(8, -336); ctx.stroke();
  ctx.fillStyle = '#6b4423'; rrect(-98, -262, 196, 34, 10); ctx.fill();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 40, -404); ctx.lineTo(s * 104, -392); ctx.lineTo(s * 88, -352); ctx.closePath(); ctx.fillStyle = '#c92a2a'; ctx.fill(); }
  const g = .6 + .4 * Math.sin(t * 5); ctx.save(); ctx.shadowColor = '#51ff7a'; ctx.shadowBlur = 40 * g; ell(0, -318, 32, 32, '#e0a526'); ell(0, -318, 20, 20, '#51ff7a'); ctx.restore(); ell(-6, -325, 6, 6, '#eaffef');
  // piernas cruzadas
  ctx.lineJoin = 'round'; for (const s of [-1, 1]) for (const [c, w] of [['#131c33', 70], ['#24365e', 58]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(s * 45, -205); ctx.lineTo(s * 150, -150); ctx.lineTo(-s * 26, -112); ctx.stroke(); }
  for (const s of [-1, 1]) ell(s * 62, -104, 44, 22, '#5b3920', s * .15);
  // canas, bigote y perilla
  ctx.save(); ctx.translate(0, -530); for (const s of [-1, 1]) ell(s * 82, -34, 11, 27, '#ced4da', s * -.15);
  ctx.strokeStyle = '#33231c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-3, 43); ctx.quadraticCurveTo(-20, 42, -30, 58); ctx.moveTo(3, 43); ctx.quadraticCurveTo(20, 42, 30, 58); ctx.stroke();
  poly([[-20, 80], [20, 80], [12, 108], [0, 116], [-12, 108]], '#33231c'); ctx.restore();
}
const spell = (t, d) => () => { // círculo de magia verde
  ctx.save(); ctx.rotate(t * 1.6 * d); ctx.shadowColor = '#51ff7a'; ctx.shadowBlur = 22; ctx.strokeStyle = '#51ff7a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); ctx.stroke();
  ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; ctx.moveTo(Math.cos(a) * 36, Math.sin(a) * 36); ctx.lineTo(Math.cos(a) * 50, Math.sin(a) * 50); } ctx.stroke(); ctx.strokeRect(-25, -25, 50, 50); ctx.restore(); ell(0, 0, 22, 22, '#eebd98');
};

// ---------- fantasmas ----------
function ghost(t, { label = [], col = '#f8f9fa', face = 'boo', hat = false, mono = -1, cup = false, ph = 0, fs = 62 } = {}) {
  ctx.save(); ctx.translate(300, 60);
  const w = i => Math.sin(t * 4 + i * 1.4 + ph) * 12;
  ctx.beginPath(); ctx.moveTo(-210, 590 + w(0)); ctx.bezierCurveTo(-200, 420, -190, 330, -180, 250); ctx.bezierCurveTo(-180, 60, 180, 60, 180, 250); ctx.bezierCurveTo(190, 330, 200, 420, 210, 590 + w(6));
  for (let i = 0; i < 6; i++) ctx.quadraticCurveTo(210 - i * 70 - 35, (i % 2 ? 640 : 540) + w(i), 210 - (i + 1) * 70, 590 + w(5 - i));
  ctx.closePath(); const g = ctx.createLinearGradient(0, 80, 0, 620); g.addColorStop(0, col); g.addColorStop(1, shade(col, .8)); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.stroke();
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 196, 340 + Math.sin(t * 3 + s + ph) * 10); ctx.rotate(s * -.6); ell(0, 0, 34, 56, col); ctx.stroke(); ctx.restore(); }
  if (face === 'boo') { for (const s of [-1, 1]) { ell(s * 62, 220, 30, 42, '#1d2340'); ell(s * 62 + 8, 206, 10, 13, '#fff'); } ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-106, 148); ctx.lineTo(-40, 172); ctx.moveTo(106, 148); ctx.lineTo(40, 172); ctx.stroke(); ell(0, 312, 32, 26 + 12 * Math.abs(Math.sin(t * 6)), '#1d2340'); }
  else { for (const s of [-1, 1]) { ell(s * 62, 220, 22, 28, '#1d2340'); ell(s * 62 + 6, 210, 8, 10, '#fff'); ell(s * 108, 272, 24, 14, 'rgba(255,110,140,.5)'); } ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 268, 38, .2 * Math.PI, .8 * Math.PI); ctx.stroke(); }
  label.forEach((s, i) => text(s, 0, 430 + (i - (label.length - 1) / 2) * fs * 1.08, fs, '#c92a2a', { weight: 900 }));
  if (hat) { ctx.fillStyle = '#212529'; rrect(-150, 70, 300, 34, 16); ctx.fill(); rrect(-96, -56, 192, 140, 14); ctx.fill(); ctx.fillStyle = '#c92a2a'; ctx.fillRect(-96, 34, 192, 32); }
  if (mono >= 0) { const y = 218, x = 62; ctx.strokeStyle = '#e0a526'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 54, 0, 7); ctx.stroke(); ell(x, y, 48, 48, 'rgba(165,216,255,.4)'); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 50, y + 20); ctx.quadraticCurveTo(190, y + 90, 176, 330); ctx.stroke(); }
  if (cup) { ctx.translate(190, 330); ctx.fillStyle = '#ff6b6b'; rrect(-36, -46, 72, 76, 12); ctx.fill(); ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(42, -8, 20, -1.4, 1.4); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 7; ctx.beginPath(); for (const d of [-14, 14]) { ctx.moveTo(d, -58); ctx.quadraticCurveTo(d + 12 * Math.sin(t * 4 + d), -80, d, -100); } ctx.stroke(); }
  ctx.restore();
}
const mkGhost = () => E.auto(E.card(600, 740, () => ghost(0), { ppu: 300, lit: true, shadow: true, billboard: true }));
const G = [mkGhost(), mkGhost(), mkGhost()];
const putG = (i, t, set, x, y, z, k, o) => { const c = G[i]; c.mesh.position.copy(S[set]).add(V3(x, y + Math.sin(t * 2.4 + i * 2) * .07, z)); c.redraw(() => ghost(t, { ph: i * 2, ...o })); E.show(c, k); };
const card = (w, h, draw, o = {}) => E.auto(E.card(w, h, draw, { lit: true, shadow: true, ...o }));

// ---------- objetos ----------
// gráfica que asusta
const chart = card(760, 620, () => { });
const drawChart = t => {
  ctx.fillStyle = '#fff'; rrect(10, 10, 740, 600, 40); ctx.fill(); ctx.strokeStyle = '#dee2e6'; ctx.lineWidth = 4;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(40, 110 * i + 20); ctx.lineTo(720, 110 * i + 20); ctx.stroke(); }
  const p = [[60, 260], [150, 190], [230, 300], [310, 180], [400, 340], [480, 290], [580, 470], [690, 530]];
  ctx.strokeStyle = '#e03131'; ctx.lineWidth = 20; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); p.forEach(([x, y], i) => { const yy = y + Math.sin(t * 5 + i) * 8; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }); ctx.stroke();
  for (const s of [0, 1]) { ell(520 + s * 110, 150, 40, 48, '#1d2340'); ell(530 + s * 110, 138, 13, 16, '#fff'); }
  ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(470, 70); ctx.lineTo(550, 100); ctx.moveTo(680, 70); ctx.lineTo(600, 100); ctx.stroke(); text('BUUU', 250, 520, 90, '#e03131', { weight: 900 });
};
// armario
const wardrobe = new THREE.Group(); wardrobe.position.set(.75, 0, -1.9); E.scene.add(wardrobe); E.auto(wardrobe);
mk(E.rbox(2.3, 3.3, .12, .04), mat('#2a1a12'), [0, 1.65, -.4], [0, 0, 0], wardrobe);
for (const s of [-1, 1]) mk(E.rbox(.12, 3.3, .9, .04), mat('#8a5a34', .7), [s * 1.15, 1.65, 0], [0, 0, 0], wardrobe);
mk(E.rbox(2.6, .18, 1.0, .05), mat('#a06a3c', .7), [0, 3.36, 0], [0, 0, 0], wardrobe);
const doors = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(s * 1.12, 1.65, .45); wardrobe.add(h); mk(E.rbox(1.1, 3.2, .08, .03), mat('#a06a3c', .7), [-s * .55, 0, 0], [0, 0, 0], h); mk(new THREE.SphereGeometry(.06, 12, 10), mat('#ffd43b', .3), [-s * .98, 0, .08], [0, 0, 0], h); return h; });
// cestas de huevos
const basketG = () => {
  const g = new THREE.Group(), b = new THREE.Group(); E.scene.add(g); g.add(b);
  mk(new THREE.CylinderGeometry(.75, .55, .6, 28, 1, true), mat('#b9803f', .9, { side: THREE.DoubleSide }), [0, .3, 0], [0, 0, 0], b); mk(new THREE.CylinderGeometry(.55, .55, .04, 28), mat('#9c6a33'), [0, .03, 0], [0, 0, 0], b);
  for (const y of [.12, .32, .58]) mk(new THREE.TorusGeometry(.56 + y * .34, .04, 8, 32), mat('#8a5a2b'), [0, y, 0], [Math.PI / 2, 0, 0], b);
  mk(new THREE.TorusGeometry(.7, .045, 8, 28, Math.PI), mat('#8a5a2b'), [0, .58, 0], [0, 0, 0], b);
  const eggs = [[-.32, .12], [.32, .1], [0, .34], [-.02, -.3], [.02, .02]].map(([x, z], i) => { const m = mk(new THREE.SphereGeometry(.23, 20, 16), mat('#fff4e0', .5), [x, .6 + (i === 4 ? .18 : 0), z], [0, 0, 0], b); m.scale.y = 1.28; return m; });
  const sp = new THREE.Group(); g.add(sp);
  for (const [x, z, r] of [[0, 0, .55], [.6, .25, .38], [1.1, -.1, .3]]) { mk(new THREE.CylinderGeometry(r, r, .02, 28), mat('#ffffff', .4), [x + .6, .015, z + .3], [0, 0, 0], sp); mk(new THREE.SphereGeometry(r * .45, 18, 12), mat('#ffb700', .35), [x + .6, .04, z + .3], [0, 0, 0], sp).scale.y = .45; }
  return E.auto(Object.assign(g, { b, eggs, sp }));
};
const tip = (g, k) => { g.b.rotation.z = -1.5 * k; g.b.position.set(k * .15, k * .45, 0); g.eggs.forEach((e, i) => (e.visible = k < .75 || i > 2)); g.sp.visible = k > .7; };
const big = basketG(), ten = Array.from({ length: 10 }, basketG);
// pedestal con botón gigante
const btn = new THREE.Group(); btn.position.copy(S.estudio).add(V3(0, 0, .2)); E.scene.add(btn); E.auto(btn);
mk(new THREE.CylinderGeometry(.62, .78, 1.15, 40), mat('#495057', .6), [0, .58, 0], [0, 0, 0], btn); mk(new THREE.CylinderGeometry(.66, .66, .12, 40), mat('#ffd43b', .5), [0, 1.2, 0], [0, 0, 0], btn);
mk(new THREE.CylinderGeometry(.5, .54, .26, 40), mat('#e03131', .35, { emissive: '#8f0d0d', emissiveIntensity: .6 }), [0, 1.36, 0], [0, 0, 0], btn);
const btnL = E.card(460, 130, () => { ctx.fillStyle = '#1d2340'; rrect(4, 4, 452, 122, 24); ctx.fill(); text('INVERTIR', 230, 68, 84, '#ffd43b', { weight: 900 }); }, { ppu: 360 }); btnL.mesh.position.set(0, .7, .8); btn.add(btnL.mesh);
// cama con colchón
const bed = new THREE.Group(); bed.position.set(.55, 0, .2); E.scene.add(bed); E.auto(bed);
mk(E.rbox(2.5, .5, 1.5, .08), mat('#8a5a34', .7), [0, .3, 0], [0, 0, 0], bed);
const hinge = new THREE.Group(); hinge.position.set(1.2, .58, 0); bed.add(hinge); mk(E.rbox(2.4, .42, 1.45, .16), mat('#f1f3f5', .9), [-1.2, .2, 0], [0, 0, 0], hinge);
for (let i = 0; i < 6; i++) mk(E.rbox(.12, .44, 1.47, .05), mat('#74c0fc', .9), [-2.2 + i * .4, .2, 0], [0, 0, 0], hinge);
const bill = card(800, 420, () => { }, { ppu: 330 });
const drawBill = (n, sad) => {
  ctx.fillStyle = '#8ce99a'; rrect(10, 10, 780, 400, 30); ctx.fill(); ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 14; ctx.stroke(); ctx.lineWidth = 5; rrect(36, 36, 728, 348, 18); ctx.stroke(); ell(190, 210, 110, 120, '#d3f9d8');
  for (const s of [-1, 1]) ell(190 + s * 38, 190, 13, 18, '#1d2340'); ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); sad ? ctx.arc(190, 278, 34, 1.2 * Math.PI, 1.8 * Math.PI) : ctx.arc(190, 222, 34, .2 * Math.PI, .8 * Math.PI); ctx.stroke(); if (sad) drop(248, 220, 13);
  text((n >= 1000 ? '1.000' : n) + ' €', 530, 215, 124, '#1b5e2a', { weight: 900 });
};
// magia: fondo, aros y futuros
{
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), q = x.createRadialGradient(512, 512, 20, 512, 512, 560); [[0, '#2fa35a'], [.3, '#14603a'], [.65, '#16224d'], [1, '#0a0b20']].forEach(([k, v]) => q.addColorStop(k, v)); x.fillStyle = q; x.fillRect(0, 0, 1024, 1024);
  x.strokeStyle = 'rgba(140,255,170,.16)'; x.lineWidth = 12; for (let a = 0; a < 7; a++) { x.beginPath(); for (let r = 30; r < 720; r += 8) { const an = a * .9 + r * .009; x.lineTo(512 + Math.cos(an) * r, 512 + Math.sin(an) * r); } x.stroke(); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshBasicMaterial({ map: tx, fog: false })); m.position.copy(S.magia).add(V3(0, 2.2, -6)); E.scene.add(m); E.swirl = m;
}
const gl = new THREE.PointLight('#d8ffe2', 7, 10, 1.5); gl.position.copy(S.magia).add(V3(0, .6, 2)); E.scene.add(gl);
const rings = [1.9, 2.35].map((r, i) => { const m = mk(new THREE.TorusGeometry(r, .03, 8, 72), mat('#51ff7a', .4, { emissive: '#2bd95a', emissiveIntensity: 1.6, fog: false }), [0, 0, 0]); m.position.copy(S.magia).add(V3(0, 2.1, -1.2 - i * .4)); m.castShadow = false; return m; });
const fut = Array.from({ length: 26 }, () => card(190, 230, () => { ctx.fillStyle = '#f1f3f5'; rrect(5, 5, 180, 220, 24); ctx.fill(); text('✕', 95, 112, 150, '#e03131', { weight: 900 }); }, { ppu: 330, lit: false, shadow: false, billboard: true }));
const win = card(330, 400, () => { ctx.fillStyle = '#fff'; rrect(8, 8, 314, 384, 38); ctx.fill(); ctx.strokeStyle = '#2f9e44'; ctx.lineWidth = 18; ctx.stroke(); text('✓', 165, 165, 240, '#2f9e44', { weight: 900 }); text('1', 165, 320, 90, '#1d2340', { weight: 900 }); }, { ppu: 330, lit: false, shadow: false, billboard: true });
// bola de cristal que acaba siendo una lámpara
const ball = new THREE.Group(); ball.position.set(.62, 0, .9); E.scene.add(ball); E.auto(ball);
mk(new THREE.CylinderGeometry(.62, .62, .08, 36), mat('#8a5a34', .7), [0, 1.0, 0], [0, 0, 0], ball); mk(new THREE.CylinderGeometry(.09, .3, 1.0, 20), mat('#6b4423'), [0, .5, 0], [0, 0, 0], ball); mk(new THREE.CylinderGeometry(.2, .3, .16, 28), mat('#e0a526', .4), [0, 1.12, 0], [0, 0, 0], ball);
const orbM = mat('#b197fc', .15, { emissive: '#7048e8', emissiveIntensity: .8 }); mk(new THREE.SphereGeometry(.4, 36, 28), orbM, [0, 1.54, 0], [0, 0, 0], ball);
const lampS = mk(new THREE.CylinderGeometry(.36, .66, .62, 36, 1, true), mat('#ffe8a3', .7, { emissive: '#ffcf70', emissiveIntensity: .9, side: THREE.DoubleSide }), [0, 1.9, 0], [0, 0, 0], ball);
// recibo del alquiler, libro y lo que llevan en la mano
const rent = card(420, 520, () => { ctx.fillStyle = '#fffaf0'; rrect(8, 8, 404, 504, 24); ctx.fill(); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 10; ctx.stroke(); text('ALQUILER', 210, 80, 68, '#1d2340', { weight: 900 }); ['👻 Perderlo todo', '👻 Es para ricos', '👻 No entiendo'].forEach((s, i) => text(s, 40, 185 + i * 74, 38, '#343a40', { align: 'left', weight: 700 })); text('PAGADO', 210, 435, 70, '#2f9e44', { weight: 900 }); }, { ppu: 380 });
const book = () => { ctx.save(); ctx.translate(0, -30); ctx.rotate(-.1); ctx.fillStyle = '#1c7ed6'; rrect(-92, -62, 184, 126, 12); ctx.fill(); ctx.fillStyle = '#fff'; rrect(-82, -56, 78, 112, 6); ctx.fill(); rrect(4, -56, 78, 112, 6); ctx.fill(); ctx.fillStyle = '#adb5bd'; for (let i = 0; i < 5; i++) { ctx.fillRect(-72, -42 + i * 20, 58, 6); ctx.fillRect(14, -42 + i * 20, 58, 6); } ctx.restore(); };
const soloHoy = () => { ctx.save(); ctx.rotate(.08); ctx.fillStyle = '#8a5a34'; ctx.fillRect(-7, -60, 14, 80); ctx.fillStyle = '#ffd43b'; rrect(-118, -180, 236, 130, 16); ctx.fill(); ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 9; ctx.stroke(); text('¡SOLO', 0, -142, 52, '#c92a2a', { weight: 900 }); text('HOY!', 0, -90, 56, '#c92a2a', { weight: 900 }); ctx.restore(); };
const spatula = () => { ctx.strokeStyle = '#343a40'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -80); ctx.stroke(); ctx.fillStyle = '#adb5bd'; rrect(-30, -140, 60, 70, 8); ctx.fill(); };
const coinH = () => { ctx.save(); ctx.translate(0, -46); ell(0, 0, 40, 40, '#e09b0b'); ell(0, 0, 32, 32, '#ffd43b'); text('€', 0, 3, 46, '#b8790a', { weight: 900 }); ctx.restore(); };
const richL = E.stack(9, S.estudio.clone().add(V3(1.35, 0, .6)), { r: .34 }), richR = E.stack(6, S.estudio.clone().add(V3(-1.3, 0, .9)), { r: .34 }); E.auto(richL.g); E.auto(richR.g);

// ---------- sonidos ----------
E.sfx.push(['boom', .05], ['ding', T.enhorabuena], ['whoosh', T.m1 + .5], ['boom', T.perder], ['thud', T.pasar - .1], ['sad', T.pasar + .05], ['pop', T.repartes], ['pop', T.dificil], ['sad', T.bajar],
  ['coins', T.ricos], ['whoosh', T.poco - .1], ['ding', T.mono + .35], ['boing', T.opcional], ['boom', T.entiendo], ['boing', T.metas], ['thud', T.euro], ['whoosh', T.aunque + .2], ['slurp', T.diez], ['sad', T.setecientos],
  ['whoosh', T.doctor], ['party', T.catorce], ['ding', T.uno], ['pop', T.cunado], ['ding', T.bolsa], ['boing', T.martes], ['pop', T.primero], ['ding', T.decide], ['boom', T.prisa], ['whoosh', T.corre], ['whoosh', T.contraria], ['party', T.sigueme], ['coins', T.alquiler]);

// ---------- cada fotograma ----------
const at = (o, set, x, y, z) => (o.mesh || o).position.copy(S[set]).add(V3(x, y, z));
E.start({
  preview: 1,
  update(t) {
    const sh = E.shotAt(t); E.swirl.rotation.z = -t * .25;
    if (sh === 0) { // Alex bajo la manta y la gráfica fantasma
      const calm = t > T.enhorabuena, j = calm ? 0 : Math.sin(t * 38) * .018;
      E.put('alex', -.66 + j, .7, { t: t + .6, face: calm ? 'smile' : 'shock', look: 1, front: blanket }, { set: 'salon' });
      at(chart, 'salon', .72, 1.95 + Math.sin(t * 2) * .05, -.2); chart.redraw(() => drawChart(t)); chart.mesh.rotation.z = Math.sin(t * 3) * .04; E.show(chart, 1, .74);
    }
    if (sh === 1) { // sale del armario: perderlo todo
      wardrobe.visible = true; const op = eOut(P(t, T.m1 + .4, T.m1 + .9)); doors[0].rotation.y = -op * 1.9; doors[1].rotation.y = op * 1.9;
      const k = eOut(P(t, T.m1 + .5, T.m1 + 1.2)); putG(0, t, 'salon', .72, 1.65 + k * .1, -1.6 + k * 2.0, .7 + .3 * k, { label: ['PERDERLO', 'TODO'], fs: 64 });
      E.put('alex', -.8, .8, { t, face: k > .3 ? 'shock' : 'worried', sweat: true, look: 1, armR: UP[0], bendR: UP[1], armL: UP[0], bendL: UP[1] }, { set: 'salon' });
    }
    if (sh === 2) { // una sola cesta
      big.visible = true; at(big, 'estudio', .15, .02, .9); big.scale.setScalar(1.05); tip(big, eIO(P(t, T.cosa + .1, T.pasar)));
      const oh = t > T.cosa + .3;
      E.put('alex', -.95, .1, { t, face: oh ? 'shock' : 'grin', look: 1, armR: oh ? UP[0] : REACH[0], bendR: oh ? UP[1] : 0 }, { set: 'estudio' });
    }
    if (sh === 3) { // diez cestas
      ten.forEach((g, i) => { const k = rise(t, T.repartes - .2 + i * .05, .3); g.visible = k > .01; at(g, 'estudio', (i % 5 - 2) * .78, .02, i < 5 ? -.5 : .8); g.scale.setScalar(Math.max(.01, k * .46)); tip(g, i === 8 ? eIO(P(t, T.dificil - .1, T.dificil + .25)) : 0); });
      E.put('lucia', 0, -1.7, { t, face: 'smile', talk: .5, armR: SHRUG[0], bendR: SHRUG[1], armL: SHRUG[0], bendL: SHRUG[1] }, { set: 'estudio' });
    }
    if (sh === 4) { // eso es para ricos: debajo de la sábana hay un niño
      const off = eIO(P(t, T.poco - .25, T.poco + .3)), mo = P(t, T.mono + .1, T.mono + .55);
      if (off < .99) putG(1, t, 'estudio', .1 + off * .9, 1.7 + off * 3.2, .5, 1 - .3 * off, { label: ['ES PARA', 'RICOS'], col: '#fff3bf', hat: true, mono: 0, face: t > T.pues ? 'nice' : 'boo' });
      richL.g.visible = richR.g.visible = t < T.poco; const n = P(t, T.m2, T.ricos) * 9; richL.set(n); richR.set(n);
      if (off > .15) E.put('nino', .1, .4, { t, face: t > T.mono ? 'grin' : 'smile', armR: UP[0], bendR: UP[1], holdR: coinH, front: () => { if (mo >= 1) return; const y = -522 + mo * mo * 470, x = 34 + mo * 70; ctx.strokeStyle = '#e0a526'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, 34, 0, 7); ctx.stroke(); ell(x, y, 30, 30, 'rgba(165,216,255,.4)'); } }, { set: 'estudio', s: .78 });
    }
    if (sh === 5) { // no entiendo nada
      putG(2, t, 'salon', .7, 1.8, .1, rise(t, T.m3, .4), { label: ['NO', 'ENTIENDO', 'NADA'], col: '#d0bfff', fs: 54 });
      E.put('alex', -.95, .7, { t, face: 'worried', sweat: true, look: 1, armL: SCRATCH[0], bendL: SCRATCH[1] }, { set: 'salon' });
    }
    if (sh === 6) { // el botón
      btn.visible = true; const stop = t > T.metas - .1;
      E.put('alex', -1.2, .5, { t, face: stop ? 'worried' : 'grin', look: 1, armR: stop ? .5 : 1.35 + Math.sin(t * 7) * .06, bendR: stop ? -.2 : 0 }, { set: 'estudio' });
      E.put('lucia', 1.2, .5, { t, face: 'neutral', talk: .7, look: -1, armL: stop ? 1.5 : .35, bendL: stop ? .1 : -1.9, armR: .5, bendR: -1.7 }, { set: 'estudio' });
    }
    if (sh === 7) { // colchón
      bed.visible = true; const up = eBack(P(t, T.aunque + .2, T.aunque + .7)); hinge.rotation.z = -up * .42;
      const k = eIO(P(t, T.diez, T.setecientos + .9)), n = Math.round(1000 - 256 * k), a = rise(t, T.aunque + .5, .4);
      at(bill, 'salon', .55, 2.35, 1.0); bill.redraw(() => drawBill(n, k > .3)); bill.mesh.rotation.z = Math.sin(t * 2.2) * .04; E.show(bill, a, lerp(.82, .6, k));
      E.put('alex', -1.15, .5, { t, face: k > .3 ? 'shock' : 'worried', look: 1, armR: 1.2, bendR: .2 }, { set: 'salon' });
    }
    rings.forEach((m, i) => { m.visible = sh === 8; m.rotation.set(Math.sin(t * .8 + i) * .25, Math.cos(t * .9 + i * 2) * .3, t); });
    if (sh === 8) { // el mago mira los futuros
      const won = t > T.uno - .1, look = Math.sin(t * 9);
      window.shadow = () => cape(t);
      try { E.put('mago', 0, 0, { t, face: won ? 'smile' : 'neutral', look: won ? 0 : look, armR: 1.0, bendR: 1.2, armL: 1.0, bendL: 1.2, holdR: spell(t, 1), holdL: spell(t, -1), front: () => magoFront(t) }, { set: 'magia', y: .55 + Math.sin(t * 2) * .09 }); } finally { window.shadow = shadow0; }
      fut.forEach((c, i) => { const r0 = i % 2, a = (-212 + i / 25 * 244 + Math.sin(t * 1.2) * 4) * Math.PI / 180, k = rise(t, T.miro + i * .035, .3) * (1 - .75 * P(t, T.uno - .2, T.uno + .1)); at(c, 'magia', Math.cos(a) * (1.75 + r0 * .5), 2.15 + Math.sin(a) * (1.95 + r0 * .55), -.9 - r0 * .5); E.show(c, k, .8); });
      at(win, 'magia', 0, 1.15, 1.6); E.show(win, rise(t, T.uno - .12, .35), .85);
    }
    if (sh === 9) { // el cuñado vidente
      ball.visible = true; const lit = t > T.bolsa, l = eOut(P(t, T.martes - .05, T.martes + .25)); orbM.emissive.set(l > .5 ? '#ffcf70' : lit ? '#b197fc' : '#7048e8'); orbM.emissiveIntensity = l > .5 ? 1.2 : lit ? 1.1 : .6 + .2 * Math.sin(t * 8); lampS.visible = l > 0; lampS.position.y = 1.72 + (1 - l) * 1.6;
      E.put('cunado', -.5, .2, { t, face: l > .5 ? 'shock' : 'neutral', talk: l > .5 ? 0 : .7, look: 1, armR: 1.15, bendR: .5 + Math.sin(t * 5) * .15, armL: UP[0], bendL: UP[1], holdL: spatula }, { set: 'salon' });
    }
    if (sh === 10) { // aprende y decide
      E.put('alex', -.75, .5, { t, face: t > T.decide ? 'grin' : 'smile', look: 1, armR: HOLD[0], bendR: HOLD[1], holdR: book }, { set: 'estudio' });
      E.put('lucia', .85, .5, { t, face: 'smile', talk: .6, look: -1, armR: UP[0], bendR: UP[1] }, { set: 'estudio' });
    }
    if (sh === 11) { // vendedor con prisas
      const r = P(t, T.corre - .05, T.contraria + .5), run = r > 0;
      E.put('vendedor', .65, .3, { t, face: r > .3 ? 'shock' : 'grin', talk: r > .3 ? 0 : 1, look: -1, armL: 2.75, bendL: .25, holdL: soloHoy, armR: 1.2, bendR: 1.2 }, { set: 'oficina', y: run ? 0 : Math.abs(Math.sin(t * 9)) * .08 });
      E.put('alex', -.95 - r * r * 3.2, .9, { t, face: run ? 'grin' : 'worried', sweat: !run, look: run ? -1 : 1, walk: run ? t * 22 : 0, tilt: run ? -.12 : 0, armR: run ? .9 + Math.sin(t * 22) * .6 : .2, bendR: run ? -1.3 : 0, armL: run ? .9 - Math.sin(t * 22) * .6 : .2, bendL: run ? -1.3 : 0 }, { set: 'oficina' });
    }
    if (sh === 12) { // conviviendo con los fantasmas
      [-1.35, 0, 1.35].forEach((x, i) => putG(i, t, 'salon', x, 2.35 + (i === 1 ? .35 : 0), -.9, .85, { face: 'nice', cup: true, col: ['#f8f9fa', '#fff3bf', '#d0bfff'][i], hat: i === 1 }));
      const wv = WAVE(t); E.put('alex', -.75, .8, { t, face: 'grin', armL: wv[0], bendL: wv[1] }, { set: 'salon' });
      E.put('lucia', .75, .8, { t, face: 'grin', talk: .4 }, { set: 'salon' });
      at(rent, 'salon', 0, 1.15, 1.7); E.show(rent, rise(t, T.alquiler - .35, .35), .9); rent.mesh.rotation.z = -.06;
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t), G1 = '#2f9e44', Y = { col: '#ffd43b', fg: '#1d2340' };
    if (sh === 0) { E.title(t, -1, ['¿MIEDO A', 'INVERTIR?'], { y: 560, size: 124, out: T.enhorabuena - .1 }); E.stamp(t, T.enhorabuena, 'ENHORABUENA 👏', 540, 520, { col: G1, size: 78, rot: -.04 }); }
    if (sh === 1) E.stamp(t, T.m1, 'MIEDO N.º 1', 540, 500, { size: 76, rot: -.04 });
    if (sh === 2) E.stamp(t, T.si1, 'TODO EN UNA COSA', 540, 500, { ...Y, size: 66, rot: -.03 });
    if (sh === 3) { E.stamp(t, T.repartes, 'SI REPARTES…', 540, 500, { col: G1, size: 72, rot: -.03, tOut: T.bajar - .15 }); E.stamp(t, T.bajar, 'PERO PUEDE BAJAR 📉', 540, 500, { size: 66, rot: .03 }); }
    if (sh === 4) { E.stamp(t, T.m2, 'MIEDO N.º 2', 540, 490, { size: 76, rot: -.04, tOut: T.pues - .1 }); E.stamp(t, T.poco - .2, 'SE PUEDE EMPEZAR CON POCO', 540, 500, { col: G1, size: 50, rot: -.03 }); }
    if (sh === 5) { E.stamp(t, T.m3, 'MIEDO N.º 3', 540, 500, { size: 76, rot: -.04 }); [['TAE', 640, 690], ['ETF', 880, 640], ['PER', 950, 790], ['ISIN', 560, 1370], ['TER', 830, 1410]].forEach(([s, x, y], i) => E.stamp(t, T.entiendo + i * .07, s + '?', x, y + Math.sin(t * 3 + i) * 12, { col: '#7048e8', size: 46, rot: (i % 3 - 1) * .12 })); }
    if (sh === 6) { E.stamp(t, T.caso, '¿LO ENTIENDES?', 540, 500, { ...Y, size: 72, rot: -.03 }); E.stamp(t, T.metas, 'SI NO: 0 €', 540, 660, { size: 88, rot: .04 }); }
    if (sh === 7) { E.stamp(t, T.tres, 'PRECIOS: +3 % AL AÑO', 540, 490, { ...Y, size: 60, rot: -.03 }); E.stamp(t, T.diez, 'EN 10 AÑOS', 640, 1330, { size: 70, rot: .03 }); E.stamp(t, T.tres + .3, 'Ejemplo, no previsión', 540, 1500, { col: '#1d2340', size: 40, rot: 0 }); }
    if (sh === 8) { const k = P(t, T.catorce, T.catorce + .9); if (k > 0) E.stamp(t, T.catorce, Math.round(14e6 * eOut(k)).toLocaleString('es-ES') + ' FUTUROS', 540, 500, { col: '#1d2340', size: 58, rot: -.02 }); E.stamp(t, T.uno - .05, 'GANAN EN 1', 540, 1570, { col: G1, size: 72, rot: .03 }); E.flash(t, T.doctor - .25, .4, .3); }
    if (sh === 9) { E.stamp(t, T.cunado, 'TU CUÑADO', 540, 490, { ...Y, size: 72, rot: -.04 }); E.stamp(t, T.martes + .15, 'ERA UNA LÁMPARA 💡', 540, 1470, { size: 58, rot: .03 }); }
    if (sh === 10) { E.stamp(t, T.primero, '1. APRENDE 📖', 540, 500, { col: '#1c7ed6', size: 72, rot: -.03 }); E.stamp(t, T.luego, '2. DECIDE', 540, 640, { col: G1, size: 72, rot: .03 }); }
    if (sh === 11) { E.stamp(t, T.prisa - .2, '¿TE METEN PRISA? 🚩', 540, 500, { size: 62, rot: -.03 }); E.stamp(t, T.corre, '¡CORRE!', 400, 1440, { ...Y, size: 100, rot: -.06 }); }
    if (sh === 12) E.title(t, T.sigueme - .05, ['SÍGUEME 👻'], { y: 500, size: 112, cols: ['#ffd43b'], shadowCol: '#1d2340' });
  },
});
