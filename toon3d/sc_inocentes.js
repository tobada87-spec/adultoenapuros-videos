// Vídeo: Santos Inocentes, tres bromas que te vacían la cuenta (2,5D)
const { THREE, V3, mat, mk } = E, S = E.SETS;
E.legalTop = true;
S.despacho = V3(160, 0, 0);
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
let LAST = -1; const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const N = w => { const x = WORDS.find(([t, s]) => t > LAST && norm(s) === w); if (!x) { console.error('palabra no encontrada', w); return LAST; } return (LAST = x[0]); };
const T = {
  vacian: N('vacian'), m1: N('broma'), hola: N('hola'), dime: N('dime'), tu: N('tu'), pedir: N('pedir'), esa: N('esa'), dumble: N('dumbledore'),
  n2: N('numero'), centro: N('centro'), terraza: N('terraza'), cuatro: N('cuatrocientos'), solo: N('solo'), pagar: N('pagar'), antes: N('antes'), que: N('que'), nada: N('nada'), existe: N('existe'),
  n3: N('numero'), diez: N('diez'), riesgo: N('riesgo'), gar: N('garantizado'), g2: N('garantizado'), gana: N('gana'), es: N('el'), truco: N('el'), mismo: N('mismo'), prisa: N('prisa'),
  dudas: N('dudas'), cuelga: N('cuelga'), respira: N('respira'), y: N('y'), llama: N('llama'), oficial: N('oficial'), manda: N('mandaselo'), inocente: N('inocente'), mirate: N('mirate'), espalda: N('espalda'),
};
const OFF = T.dumble + .55, LU = T.espalda + .75; // el mago se ofende · Lucía se gira

// ---------- cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [.2, 2.5, 10.2], p2: [0, 2.4, 9.3], q: [0, 2.15, 0] },
  { t: T.m1 - .1, set: 'oficina', p: [-.5, 2.5, 9.8], p2: [0, 2.4, 8.9], q: [.05, 2.15, 0] },
  { t: T.tu - .1, set: 'salon', p: [.3, 2.5, 9.9], p2: [0, 2.4, 9.3], q: [0, 2.15, 0] },
  { t: T.esa - .1, set: 'despacho', p: [.2, 2.4, 9.9], p2: [.05, 2.4, 9.3], q: [0, 2.05, 0] },
  { t: OFF, set: 'despacho', p: [.1, 2.4, 9.4], p2: [.08, 2.4, 9.1], q: [.05, 2.3, 0] },
  { t: T.n2 - .1, set: 'estudio', p: [.3, 2.5, 10.2], p2: [0, 2.5, 9.6], q: [0, 2.15, 0] },
  { t: T.solo - .1, set: 'estudio', p: [-.6, 2.6, 11.2], p2: [0, 2.6, 10.6], q: [0, 2.25, 0] },
  { t: T.que - .1, set: 'estudio', p: [.4, 2.7, 10.8], p2: [.1, 2.6, 10.2], q: [0, 2.2, 0] },
  { t: T.n3 - .1, set: 'estudio', p: [-.4, 2.5, 10.6], p2: [0, 2.4, 9.8], q: [0, 2.1, 0] },
  { t: T.g2 - .1, set: 'estudio', p: [.3, 2.5, 10.4], p2: [0, 2.4, 9.8], q: [0, 2.15, 0] },
  { t: T.truco - .1, set: 'estudio', p: [0, 2.5, 10.2], p2: [0, 2.4, 9.2], q: [0, 2.1, 0] },
  { t: T.dudas - .1, set: 'salon', p: [.2, 2.5, 10.2], p2: [0, 2.4, 9.7], q: [0, 2.15, 0] },
  { t: T.respira - .05, set: 'oficina', p: [.2, 2.5, 9.6], p2: [0, 2.4, 9.2], q: [0, 2.15, 0] },
  { t: T.y - .05, set: 'salon', p: [0, 2.4, 9.8], p2: [0, 2.4, 9.4], q: [0, 2.15, 0] },
  { t: T.manda - .1, set: 'salon', p: [0, 2.5, 10.4], p2: [0, 2.4, 9.4], q: [0, 2.15, 0] },
]);

// ---------- despacho del mago: torre propia, sin nada de las películas ----------
{
  const g = new THREE.Group(); g.position.copy(S.despacho); E.scene.add(g);
  const canv = (w, h, d) => { const c = document.createElement('canvas'); c.width = w; c.height = h; d(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  // pared redonda de piedra
  const stone = canv(2048, 1024, x => { x.fillStyle = '#4b3a63'; x.fillRect(0, 0, 2048, 1024); for (let r = 0; r < 12; r++) for (let i = -1; i < 17; i++) { x.fillStyle = ['#5d4a7a', '#57446f', '#654f84', '#513f69'][(r * 5 + i * 3 + 8) % 4]; x.beginPath(); x.roundRect(i * 128 + (r % 2) * 64 + 5, r * 86 + 5, 118, 76, 14); x.fill(); } });
  mk(new THREE.CylinderGeometry(4.2, 4.2, 8, 64, 1, true, Math.PI * .5, Math.PI), new THREE.MeshStandardMaterial({ map: stone, side: THREE.BackSide, roughness: .95 }), [0, 4, 1], [0, 0, 0], g);
  const wood = canv(1024, 1024, x => { for (let i = 0; i < 12; i++) { x.fillStyle = ['#6b4226', '#744a2c', '#5f3a20'][i % 3]; x.fillRect(i * 86, 0, 84, 1024); x.fillStyle = '#3d2413'; x.fillRect(i * 86 + 84, 0, 3, 1024); } });
  mk(new THREE.PlaneGeometry(18, 18), new THREE.MeshStandardMaterial({ map: wood, roughness: .8 }), [0, 0, 2], [-Math.PI / 2, 0, 0], g);
  mk(new THREE.CylinderGeometry(2.5, 2.5, .03, 64), mat('#e0a526', .9), [0, .015, .6], [0, 0, 0], g); mk(new THREE.CylinderGeometry(2.36, 2.36, .04, 64), mat('#7b2d5b', .95), [0, .02, .6], [0, 0, 0], g);
  // ventana con luna
  const win = canv(512, 768, x => { x.beginPath(); x.moveTo(0, 768); x.lineTo(0, 256); x.arc(256, 256, 256, Math.PI, 0); x.lineTo(512, 768); x.closePath(); x.fillStyle = '#c98a3a'; x.fill(); x.save(); x.beginPath(); x.moveTo(34, 734); x.lineTo(34, 256); x.arc(256, 256, 222, Math.PI, 0); x.lineTo(478, 734); x.closePath(); x.clip(); const q = x.createLinearGradient(0, 0, 0, 768); q.addColorStop(0, '#16245c'); q.addColorStop(1, '#4b6cc9'); x.fillStyle = q; x.fillRect(0, 0, 512, 768); x.fillStyle = '#fff3bf'; x.beginPath(); x.arc(320, 250, 84, 0, 7); x.fill(); x.fillStyle = '#ffe08a'; for (const [a, b, r] of [[300, 230, 14], [350, 280, 18], [335, 205, 9]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.fillStyle = '#fff'; for (const [a, b] of [[110, 200], [170, 110], [90, 380], [200, 420], [420, 430], [300, 540], [130, 560]]) { x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); } x.fillStyle = '#22315f'; x.beginPath(); x.moveTo(0, 768); x.lineTo(0, 640); x.lineTo(140, 560); x.lineTo(270, 650); x.lineTo(400, 580); x.lineTo(512, 660); x.lineTo(512, 768); x.fill(); x.restore(); x.fillStyle = '#c98a3a'; x.fillRect(247, 30, 18, 710); x.fillRect(30, 400, 452, 18); });
  mk(new THREE.PlaneGeometry(1.9, 2.85), new THREE.MeshBasicMaterial({ map: win, transparent: true }), [-.15, 3.75, -3.05], [0, 0, 0], g).castShadow = false;
  // estanterías con libros
  const cols = ['#c92a2a', '#1c7ed6', '#e0a526', '#2f9e44', '#ae3ec9', '#f76707', '#0b7285'];
  for (const sd of [-1, 1]) {
    const b = new THREE.Group(); b.position.set(sd * 2.25, 0, -1.9); b.rotation.y = -sd * .5; g.add(b);
    mk(E.rbox(1.5, 4.6, .1, .03), mat('#3d2413', .9), [0, 2.3, -.25], [0, 0, 0], b); for (const e of [-1, 1]) mk(E.rbox(.1, 4.7, .6, .03), mat('#7a4a28', .7), [e * .76, 2.35, 0], [0, 0, 0], b);
    for (let r = 0; r < 6; r++) { mk(E.rbox(1.5, .08, .58, .02), mat('#7a4a28', .7), [0, .12 + r * .9, 0], [0, 0, 0], b); if (r === 5) break; let x = -.64, i = 0; while (x < .6) { const w = .1 + ((r * 7 + i * 5) % 4) * .03, h = .5 + ((r * 3 + i * 7) % 5) * .06; mk(E.rbox(w, h, .4, .02), mat(cols[(r * 2 + i * 3 + (sd > 0 ? 1 : 0)) % 7], .7), [x + w / 2, .16 + r * .9 + h / 2, .02], [0, 0, (i + r) % 6 === 5 ? .12 : 0], b); x += w + .025; i++; } }
  }
  // mesa con pociones y vela
  mk(E.rbox(2.3, .14, .8, .05), mat('#8a5a34', .6), [0, 1.25, -1.7], [0, 0, 0], g); mk(E.rbox(2.0, 1.2, .6, .05), mat('#5f3a20', .8), [0, .6, -1.75], [0, 0, 0], g);
  [['#51cf66', -.28], ['#f06595', .08]].forEach(([c, x]) => { const m = mat(c, .2, { emissive: c, emissiveIntensity: .55 }); mk(new THREE.SphereGeometry(.17, 24, 18), m, [x, 1.48, -1.55], [0, 0, 0], g); mk(new THREE.CylinderGeometry(.05, .06, .22, 16), mat('#d0ebff', .2), [x, 1.7, -1.55], [0, 0, 0], g); mk(new THREE.CylinderGeometry(.055, .055, .07, 12), mat('#8a5a34'), [x, 1.83, -1.55], [0, 0, 0], g); });
  mk(new THREE.CylinderGeometry(.07, .07, .4, 16), mat('#fff4e0', .6), [-.02 - .62, 1.52, -1.6], [0, 0, 0], g); const fl = mk(new THREE.SphereGeometry(.06, 14, 12), mat('#ffd43b', .4, { emissive: '#ff922b', emissiveIntensity: 2 }), [-.64, 1.81, -1.6], [0, 0, 0], g); fl.scale.y = 1.8; E.flame = fl;
  const l = new THREE.PointLight('#ffb866', 14, 9, 1.6); l.position.set(0, 3.2, 1.2); g.add(l);
  // la broma: el mago también apunta su contraseña en un papelito
  const note = E.card(300, 260, () => { ctx.fillStyle = '#ffe066'; rrect(6, 6, 288, 248, 8); ctx.fill(); text('MI CLAVE:', 150, 80, 46, '#1d2340', { weight: 900 }); text('1234', 150, 170, 96, '#c92a2a', { weight: 900 }); }, { ppu: 420 }); note.mesh.position.set(0, .82, -1.4); note.mesh.rotation.z = -.07; g.add(note.mesh);
}
// mago de cuento, diseño propio: sin gafas de media luna, varita, escudos ni cara de actores
CAST.hechicero = { skin: '#f3cdb0', hair: '#f1f3f5', style: 'long', top: '#2b8a3e', pants: '#1d5c2a', shoes: '#8a5a34' };
const stars = l => { for (const [x, y, s] of l) text('★', x, y, s, '#ffd43b', { weight: 400 }); };
function robe(t) {
  const w = Math.sin(t * 2) * 5;
  ctx.beginPath(); ctx.moveTo(-92, -262); ctx.bezierCurveTo(-104, -170, -124, -90, -134 + w, -34); ctx.quadraticCurveTo(0, 4, 134 + w, -34); ctx.bezierCurveTo(124, -90, 104, -170, 92, -262); ctx.closePath();
  const g = ctx.createLinearGradient(-130, 0, 130, 0); g.addColorStop(0, '#2f9443'); g.addColorStop(1, '#216e31'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-131 + w, -42); ctx.quadraticCurveTo(0, -4, 131 + w, -42); ctx.stroke();
  ctx.fillStyle = '#e0a526'; rrect(-97, -268, 194, 26, 10); ctx.fill();
  stars([[-70, -190, 40], [66, -170, 46], [-18, -110, 38], [-92, -86, 30], [94, -84, 32], [38, -66, 28]]);
}
function beard(t, k) { // k: 0 digno, 1 de punta
  ctx.lineJoin = 'round'; ctx.strokeStyle = '#ced4da'; ctx.lineWidth = 6; ctx.fillStyle = '#f8f9fa'; ctx.beginPath();
  if (k) {
    ctx.moveTo(-86, -526); const n = 15;
    for (let i = 0; i <= n; i++) { const a = Math.PI * (.99 - .98 * i / n), r = i % 2 ? 112 : 196 + 18 * Math.sin(i * 2.1) + 6 * Math.sin(t * 30 + i); ctx.lineTo(Math.cos(a) * r * .95, -478 + Math.sin(a) * r); }
    ctx.lineTo(86, -526);
  } else {
    const s = Math.sin(t * 2.2) * 7; ctx.moveTo(-88, -530); ctx.bezierCurveTo(-112, -440, -84, -350, -46, -296); ctx.quadraticCurveTo(-30, -270, s, -226); ctx.quadraticCurveTo(34, -272, 48, -296); ctx.bezierCurveTo(84, -350, 112, -440, 88, -530);
  }
  ctx.quadraticCurveTo(66, -484, 0, -492); ctx.quadraticCurveTo(-66, -484, -88, -530); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (!k) { ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); for (const x of [-36, 0, 36]) { ctx.moveTo(x, -430); ctx.quadraticCurveTo(x * .9 + 8, -370, x * .45, -310); } ctx.stroke(); }
  if (k) { ell(0, -446, 25, 36, '#5a1f1f'); ell(0, -424, 15, 11, '#e8788a'); } else { ctx.strokeStyle = '#5a1f1f'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -478, 18, .25 * Math.PI, .75 * Math.PI); ctx.stroke(); }
  const my = k ? -490 : -484; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, my - 8); ctx.quadraticCurveTo(s * 44, my - 20, s * 82, my + (k ? 4 : 20)); ctx.quadraticCurveTo(s * 36, my + 24, 0, my + 6); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#ced4da'; ctx.lineWidth = 4; ctx.stroke(); }
  for (const s of [-1, 1]) ell(s * 36, k ? -584 : -562, 30, 12, '#fff', s * (k ? .3 : .16));
}
const hat = E.auto(E.card(520, 480, () => {
  const sh = () => { ctx.beginPath(); ctx.moveTo(140, 400); ctx.quadraticCurveTo(190, 250, 220, 150); ctx.quadraticCurveTo(250, 50, 372, 62); ctx.quadraticCurveTo(318, 110, 322, 190); ctx.quadraticCurveTo(340, 300, 380, 400); ctx.closePath(); };
  ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 22; sh(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(260, 402, 200, 44, 0, 0, 7); ctx.stroke();
  ell(260, 402, 200, 44, '#216e31'); sh(); const g = ctx.createLinearGradient(140, 0, 380, 0); g.addColorStop(0, '#37a24c'); g.addColorStop(1, '#216e31'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(146, 376); ctx.quadraticCurveTo(260, 410, 372, 376); ctx.stroke();
  stars([[236, 290, 62], [306, 220, 44], [268, 150, 34], [320, 320, 36]]); ell(374, 62, 17, 17, '#ffd43b');
}, { ppu: 270, lit: true, shadow: true }));
const spark = Array.from({ length: 10 }, (_, i) => E.auto(E.card(120, 120, () => text('✦', 60, 62, 110, i % 2 ? '#ffd43b' : '#b2f2bb', { weight: 400, glow: 18 }), { ppu: 420 })));
const phone = () => { ctx.save(); ctx.rotate(-.12); ctx.translate(0, -30); ctx.fillStyle = '#212529'; rrect(-46, -78, 92, 156, 16); ctx.fill(); ctx.fillStyle = '#e7f5ff'; rrect(-37, -66, 74, 130, 8); ctx.fill(); text('CLAVE', 0, -28, 24, '#1d2340', { weight: 900 }); text('••••', 0, 8, 34, '#c92a2a', { weight: 900 }); ctx.restore(); };
const phone2 = () => { ctx.save(); ctx.rotate(.35); ctx.fillStyle = '#212529'; rrect(-34, -70, 68, 130, 14); ctx.fill(); ctx.restore(); };

// ---------- monigote de papel ----------
function doll(x, y, s, r, face = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); ctx.lineJoin = ctx.lineCap = 'round';
  for (const [c, w] of [['#495057', 46], ['#ffffff', 36]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 46); ctx.moveTo(-66, 0); ctx.lineTo(66, 0); ctx.moveTo(-36, 108); ctx.lineTo(0, 46); ctx.lineTo(36, 108); ctx.stroke(); ell(0, -62, 36 + (w > 40 ? 5 : 0), 36 + (w > 40 ? 5 : 0), c); }
  for (const d of [-1, 1]) ell(d * 12, -68, 5, 7, '#1d2340'); ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -58, 14, .15 * Math.PI, .85 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255,224,102,.9)'; ctx.fillRect(-22, -118, 44, 24); ctx.restore();
}
const dolls = [0, 1, 2].map(() => E.auto(E.card(220, 290, () => doll(110, 140, 1, 0), { ppu: 330, lit: true, shadow: true })));
// monigotes asomando por detrás de Alex: i-ésimo monigote; t0 = cuándo se pega (viene volando desde fx)
const SPOT = [[-.5, 1.95, .55], [.5, 2.0, -.5], [-.56, 1.25, 1.0]];
function stick(t, i, set, ax, az, t0 = -9, fx = 2) {
  const [dx, dy, r] = SPOT[i], k = eIO(P(t, t0, t0 + .45)); if (t < t0) return;
  dolls[i].mesh.position.copy(S[set]).add(V3(ax + dx + (1 - k) * fx, dy + Math.sin(k * Math.PI) * .9, az - .14)); dolls[i].mesh.rotation.z = r + (1 - k) * 5; E.show(dolls[i], 1, .85);
}

// ---------- el ladrón y sus disfraces ----------
CAST.ladron = { skin: '#e8b08a', hair: '#212529', style: 'short', top: '#343a40', pants: '#212529', shoes: '#495057' };
const thief = ({ tie = false, shades = false, chain = false } = {}) => () => {
  ctx.save(); rrect(-60, -384, 120, 190, 20); ctx.clip(); ctx.fillStyle = '#f1f3f5'; for (let i = 0; i < 4; i++) ctx.fillRect(-60, -372 + i * 48, 120, 22); ctx.restore();
  if (tie) { ctx.strokeStyle = '#e03131'; ctx.lineWidth = 8; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-16, -388); ctx.lineTo(17, -385); ctx.lineTo(8, -358); ctx.lineTo(25, -262); ctx.lineTo(-2, -226); ctx.lineTo(-24, -266); ctx.lineTo(-8, -358); ctx.closePath(); ctx.stroke(); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-12, -330); ctx.lineTo(16, -312); ctx.lineTo(-16, -290); ctx.lineTo(18, -270); ctx.lineTo(-10, -250); ctx.stroke(); }
  if (chain) { ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 13; ctx.beginPath(); ctx.arc(0, -398, 54, .12 * Math.PI, .88 * Math.PI); ctx.stroke(); ell(0, -330, 30, 30, '#ffd43b'); text('€', 0, -328, 38, '#8a5a00', { weight: 900 }); }
  // gorro
  ctx.fillStyle = '#495057'; ctx.beginPath(); ctx.ellipse(0, -576, 98, 84, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#343a40'; rrect(-104, -594, 208, 34, 16); ctx.fill(); ell(0, -662, 22, 22, '#343a40');
  if (shades) { ctx.fillStyle = '#111'; rrect(-72, -550, 64, 46, 16); ctx.fill(); rrect(8, -550, 64, 46, 16); ctx.fill(); ctx.fillRect(-12, -544, 24, 9); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-58, -538); ctx.lineTo(-44, -520); ctx.moveTo(22, -538); ctx.lineTo(36, -520); ctx.stroke(); }
  else { ctx.fillStyle = '#16181b'; ctx.beginPath(); ctx.moveTo(-90, -548); ctx.quadraticCurveTo(0, -568, 90, -548); ctx.lineTo(90, -506); ctx.quadraticCurveTo(40, -486, 0, -506); ctx.quadraticCurveTo(-40, -486, -90, -506); ctx.closePath(); for (const s of [-1, 1]) { ctx.moveTo(s * 34 + 21, -524); ctx.ellipse(s * 34, -524, 21, 18, 0, 0, Math.PI * 2, true); } ctx.fill('evenodd'); ell(-34, -524, 21, 18, '#fff'); ell(34, -524, 21, 18, '#fff'); const l = thief.look * 8; ell(-34 + l, -522, 9, 11, '#16181b'); ell(34 + l, -522, 9, 11, '#16181b'); }
};
thief.look = 0;
// móvil del ladrón, visto por detrás (claro, para que destaque sobre el gorro y la ropa negra)
const phone3 = () => { ctx.save(); ctx.translate(-4, -14); ctx.rotate(.16); ctx.fillStyle = '#212529'; rrect(-43, -82, 86, 164, 18); ctx.fill(); ctx.fillStyle = '#74c0fc'; rrect(-36, -75, 72, 150, 13); ctx.fill(); ctx.fillStyle = '#1c7ed6'; rrect(-28, -67, 30, 48, 10); ctx.fill(); ell(-13, -55, 8, 8, '#212529'); ell(-13, -32, 8, 8, '#212529'); ctx.restore(); };

// ---------- objetos ----------
const sign = E.auto(E.card(680, 300, () => { ctx.fillStyle = '#c99b63'; poly([[10, 20], [664, 6], [672, 284], [16, 294]], '#c99b63'); ctx.strokeStyle = '#9c7040'; ctx.lineWidth = 8; ctx.stroke(); text('BANCO', 335, 112, 142, '#1d2340', { weight: 900 }); text('(de verdad)', 350, 232, 74, '#c92a2a', { weight: 800 }); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(20, 0, 90, 34); ctx.fillRect(570, 0, 90, 34); }, { ppu: 300, lit: true, shadow: true }));
const wallet = E.auto(E.card(560, 460, () => { }, { ppu: 320, lit: true, shadow: true }));
const drawWallet = k => {
  ctx.lineJoin = 'round'; ctx.fillStyle = '#5c3620'; ctx.save(); ctx.translate(280, 230); ctx.scale(1, lerp(-.06, 1, k)); rrect(-240, -190, 480, 195, 26); ctx.fill(); ctx.strokeStyle = '#e0b080'; ctx.setLineDash([16, 12]); ctx.lineWidth = 5; rrect(-224, -174, 448, 170, 18); ctx.stroke(); ctx.restore();
  ctx.setLineDash([]); ctx.fillStyle = '#2b170c'; ell(280, 232, 226, 20 + 16 * k, '#2b170c'); ctx.fillStyle = '#8a5a34'; rrect(40, 232, 480, 210, 28); ctx.fill(); ctx.strokeStyle = '#e0b080'; ctx.setLineDash([16, 12]); ctx.lineWidth = 5; rrect(56, 248, 448, 178, 20); ctx.stroke(); ctx.setLineDash([]);
  text(k > .4 ? '0 €' : '1.000 €', 280, 342, 104, '#ffe8cc', { weight: 900 });
};
const moth = E.auto(E.card(260, 220, () => { }, { ppu: 360 }));
const drawMoth = t => { const w = .45 + .55 * Math.abs(Math.sin(t * 22)); ctx.translate(130, 110); for (const s of [-1, 1]) { ell(s * 48 * w, -22, 52 * w, 46, '#ced4da', s * .4); ell(s * 38 * w, 30, 36 * w, 32, '#adb5bd', s * -.3); ell(s * 50 * w, -22, 17 * w, 16, '#868e96'); } ell(0, 4, 13, 46, '#6c757d'); ctx.strokeStyle = '#6c757d'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, -38); ctx.lineTo(-22, -70); ctx.moveTo(4, -38); ctx.lineTo(22, -70); ctx.stroke(); };
// anuncio del piso
const ad = E.auto(E.card(860, 1080, () => {
  ctx.fillStyle = '#fff'; rrect(10, 10, 840, 1060, 40); ctx.fill();
  ctx.save(); rrect(40, 40, 780, 620, 26); ctx.clip(); const g = ctx.createLinearGradient(0, 40, 0, 660); g.addColorStop(0, '#74c0fc'); g.addColorStop(1, '#e7f5ff'); ctx.fillStyle = g; ctx.fillRect(40, 40, 780, 620); ell(700, 140, 58, 58, '#ffd43b');
  ctx.fillStyle = '#1c7ed6'; ctx.fillRect(40, 480, 780, 180); ctx.strokeStyle = '#a5d8ff'; ctx.lineWidth = 8; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(80 + i * 92, 520 + (i % 3) * 40, 26, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
  ctx.fillStyle = '#ffe8cc'; ctx.fillRect(190, 180, 400, 480); ctx.fillStyle = '#d9480f'; poly([[165, 186], [390, 80], [615, 186]], '#d9480f'); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { ctx.fillStyle = '#4dabf7'; rrect(222 + c * 124, 215 + r * 128, 86, 84, 8); ctx.fill(); } ctx.fillStyle = '#7a4a28'; rrect(345, 590, 90, 80, 8); ctx.fill();
  poly([[640, 660], [670, 400], [690, 400], [690, 660]], '#8a5a34'); for (const a of [-2.7, -2.1, -1.2, -.5]) ell(680 + Math.cos(a) * 56, 400 + Math.sin(a) * 40, 66, 19, '#2f9e44', a); ctx.restore();
  text('PISAZO EN MADRID', 430, 728, 78, '#1d2340', { weight: 900 }); text('Terraza · Vistas al mar', 430, 806, 56, '#1c7ed6', { weight: 800 }); ctx.fillStyle = '#2f9e44'; rrect(180, 866, 500, 160, 30); ctx.fill(); text('400 €/mes', 430, 950, 92, '#fff', { weight: 900 });
}, { ppu: 375, lit: true, shadow: true }));
// edificio de cartón: bisagra en el suelo
const house = new THREE.Group(); E.scene.add(house); E.auto(house);
{
  const c = E.card(960, 1080, () => {
    ctx.fillStyle = '#ffd8a8'; ctx.fillRect(60, 200, 840, 880); poly([[10, 214], [480, 14], [950, 214]], '#d9480f'); ctx.fillStyle = '#e8590c'; ctx.fillRect(10, 206, 940, 30);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const x = 130 + k * 255, y = 290 + r * 240; if (r === 2 && k === 1) continue; ctx.fillStyle = '#fff'; rrect(x - 10, y - 10, 210, 180, 10); ctx.fill(); ctx.fillStyle = '#4dabf7'; ctx.fillRect(x, y, 190, 160); ctx.fillStyle = '#fff'; ctx.fillRect(x + 90, y, 10, 160); ctx.fillStyle = '#e03131'; ctx.fillRect(x - 16, y + 166, 222, 22); for (let f = 0; f < 5; f++) ell(x + 14 + f * 40, y + 162, 17, 15, ['#ff8fab', '#ffd43b'][f % 2]); }
    ctx.fillStyle = '#7a4a28'; rrect(390, 800, 180, 280, 16); ctx.fill(); ell(540, 950, 11, 11, '#ffd43b'); ctx.fillStyle = '#fff'; rrect(300, 150, 360, 80, 14); ctx.fill(); text('SE ALQUILA', 480, 192, 58, '#c92a2a', { weight: 900 });
  }, { ppu: 330, lit: true, shadow: true }); c.mesh.position.set(0, 1080 / 330 / 2, 0); house.add(c.mesh); house.userData.c = c;
}
const pigeon = E.auto(E.card(420, 420, () => {
  ctx.fillStyle = '#c99b63'; rrect(60, 270, 300, 140, 10); ctx.fill(); ctx.strokeStyle = '#9c7040'; ctx.lineWidth = 7; ctx.stroke(); text('CASA', 210, 345, 66, '#5c3d2e', { weight: 900 });
  ctx.strokeStyle = '#f76707'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(190, 235); ctx.lineTo(190, 272); ctx.moveTo(228, 235); ctx.lineTo(228, 272); ctx.stroke(); poly([[270, 180], [372, 150], [350, 220], [270, 226]], '#868e96'); ell(212, 188, 88, 60, '#adb5bd', -.12); ell(236, 188, 56, 34, '#868e96', .1); ell(138, 112, 44, 46, '#748ffc'); ell(150, 150, 40, 30, '#63c7a5'); ell(124, 102, 13, 15, '#fff'); ell(121, 103, 7, 9, '#1d2340'); poly([[100, 108], [62, 120], [100, 130]], '#f76707');
}, { ppu: 330, lit: true, shadow: true }));
const note = E.card(300, 170, () => { ctx.fillStyle = '#8ce99a'; rrect(6, 6, 288, 158, 16); ctx.fill(); ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 9; ctx.stroke(); text('50 €', 150, 88, 82, '#1b5e2a', { weight: 900 }); }, { ppu: 420, lit: true, shadow: true });
E.auto(note); const notes = [note, ...Array.from({ length: 7 }, () => { const m = new THREE.Mesh(note.mesh.geometry, note.mesh.material); m.castShadow = true; m.customDepthMaterial = note.mesh.customDepthMaterial; E.scene.add(m); return E.auto({ mesh: m }); })];
const fly = (t, t0, n, set, a, b) => { for (let i = 0; i < n; i++) { const k = P(t, t0 + i * .11, t0 + i * .11 + .6); if (k <= 0 || k >= 1) continue; const m = notes[i].mesh; m.visible = true; m.scale.setScalar(1 - .35 * k); m.position.copy(S[set]).add(V3(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * (.7 + (i % 3) * .25), lerp(a[2], b[2], k) + .02 * i)); m.rotation.z = Math.sin(t * 7 + i * 2) * .5; } };
// cochazo hinchable
const car = E.auto(E.card(1062, 504, () => {
  ctx.scale(.9, .9);
  const g = ctx.createLinearGradient(0, 90, 0, 480); g.addColorStop(0, '#ff8787'); g.addColorStop(.5, '#e03131'); g.addColorStop(1, '#a61e1e'); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(70, 400); ctx.bezierCurveTo(10, 250, 150, 220, 330, 215); ctx.lineTo(420, 90); ctx.quadraticCurveTo(440, 70, 456, 100); ctx.lineTo(480, 220); ctx.lineTo(800, 220); ctx.bezierCurveTo(990, 190, 1140, 230, 1130, 390); ctx.quadraticCurveTo(1120, 460, 1030, 455); ctx.lineTo(150, 455); ctx.quadraticCurveTo(80, 455, 70, 400); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#7d1414'; ctx.lineWidth = 9; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(160, 290); ctx.quadraticCurveTo(230, 252, 330, 252); ctx.moveTo(840, 256); ctx.quadraticCurveTo(960, 240, 1040, 280); ctx.stroke(); ctx.strokeStyle = '#7d1414'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(500, 240); ctx.quadraticCurveTo(480, 340, 500, 450); ctx.moveTo(780, 240); ctx.quadraticCurveTo(800, 340, 780, 450); ctx.stroke();
  for (const x of [270, 900]) { ell(x, 450, 96, 96, '#212529'); ell(x, 450, 54, 54, '#dee2e6'); ell(x, 450, 20, 20, '#868e96'); } ell(108, 320, 30, 24, '#fff3bf'); ctx.fillStyle = '#fff'; rrect(1112, 296, 52, 30, 8); ctx.fill(); text('PLAYA FUN', 640, 345, 46, '#ffd43b', { weight: 900 });
}, { ppu: 297, lit: true, shadow: true }));
const clock = E.auto(E.card(760, 760, () => { }, { ppu: 330, lit: true, shadow: true }));
const drawClock = t => { ctx.translate(380, 400); for (const s of [-1, 1]) ell(s * 190, -290, 86, 66, '#e0a526', s * .6); ell(0, 0, 320, 320, '#e03131'); ell(0, 0, 270, 270, '#fff'); ctx.lineCap = 'round'; ctx.strokeStyle = '#1d2340'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.lineWidth = i % 3 ? 9 : 18; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 212, Math.sin(a) * 212); ctx.lineTo(Math.cos(a) * 244, Math.sin(a) * 244); ctx.stroke(); } for (const [v, l, w] of [[9, 175, 18], [2.2, 115, 26]]) { ctx.save(); ctx.rotate(t * v); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -l); ctx.stroke(); ctx.restore(); } ell(0, 0, 24, 24, '#e03131'); };

// ---------- de espaldas ----------
function backOf(who, n) {
  const c = CAST[who]; ell(0, -530, 92, 104, c.hair); if (who === 'alex') { ctx.save(); ctx.translate(0, -530); poly(SPIKY, c.hair); ctx.restore(); poly([[-70, -450], [-40, -418], [-16, -444], [12, -414], [38, -442], [70, -450], [60, -500], [-60, -500]], c.hair); }
  const g = ctx.createLinearGradient(-95, 0, 95, 0); g.addColorStop(0, shade(c.top, 1.0)); g.addColorStop(1, shade(c.top, .84)); ctx.fillStyle = g; rrect(-66, -396, 132, 200, 30); ctx.fill();
  if (who === 'alex') { ell(0, -386, 78, 42, shade(c.top, .8)); ell(0, -398, 54, 24, shade(c.top, .62)); } else { ctx.fillStyle = c.hair; rrect(-112, -600, 224, 262, 90); ctx.fill(); ctx.strokeStyle = shade(c.hair, .75); ctx.lineWidth = 6; ctx.beginPath(); for (const x of [-50, 0, 50]) { ctx.moveTo(x, -560); ctx.quadraticCurveTo(x + 8, -460, x, -370); } ctx.stroke(); }
  if (n === 3) { doll(-38, -300, .62, -.2); doll(44, -270, .62, .25); doll(-4, -205, .62, -.05); } else if (n) doll(0, -262, .74, .12);
}
// gira un personaje: k 0 de frente → 1 de espaldas
const turn = (who, k, x, z, o, n) => { const c = E.put(who, x, z, k > .5 ? { t: o.t, armL: .15, armR: .15, front: () => backOf(who, n) } : o, { set: 'salon' }); c.mesh.scale.x = Math.max(.04, Math.abs(Math.cos(k * Math.PI))); return c; };

// ---------- sonidos ----------
E.sfx.push(['boom', .05], ['whoosh', T.vacian], ['sad', T.vacian + .35], ['pop', T.hola], ['ding', T.dime], ['boing', T.tu + .5], ['whoosh', T.esa - .05], ['ding', T.esa + .3], ['boom', OFF], ['boing', OFF + .2],
  ['pop', T.centro], ['pop', T.terraza], ['ding', T.cuatro], ['coins', T.pagar], ['whoosh', T.nada], ['thud', T.nada + .75], ['sad', T.existe + .1], ['ding', T.diez], ['slurp', T.riesgo], ['coins', T.g2 + .2], ['ding', T.es],
  ['boing', T.mismo], ['boom', T.prisa], ['pop', T.cuelga], ['sad', T.respira + .1], ['ding', T.llama], ['ding', T.oficial], ['pop', T.manda], ['whoosh', T.mirate + .1], ['boing', T.mirate + .55], ['whoosh', LU], ['party', LU + .35]);

// ---------- cada fotograma ----------
const at = (o, set, x, y, z) => (o.mesh || o).position.copy(S[set]).add(V3(x, y, z));
E.start({
  preview: 1,
  update(t) {
    const sh = E.shotAt(t); thief.look = 0;
    if (sh === 0) { // gancho
      const bad = t > T.vacian + .3, k = eOut(P(t, T.vacian, T.vacian + .4));
      E.put('alex', -.68, .5, { t, face: bad ? 'shock' : 'grin', look: bad ? 1 : 0, armL: UP[0], bendL: UP[1] + (bad ? 0 : Math.sin(t * 8) * .15), holdL: () => doll(0, -50, .7, -.1), armR: bad ? 1.0 : .2, bendR: bad ? .5 : 0 }, { set: 'salon' });
      at(wallet, 'salon', .82, 1.35 + Math.sin(t * 2.5) * .04, .7); wallet.redraw(() => drawWallet(k)); E.show(wallet, 1, .86);
      const m = P(t, T.vacian + .15, T.m1 + .1); if (m > 0) { at(moth, 'salon', .8 + Math.sin(m * 9) * .4, 1.5 + m * 1.9, 1.1); moth.redraw(() => drawMoth(t)); E.show(moth, 1, .85); }
    }
    if (sh === 1) { // «soy tu banco»
      thief.look = Math.sin(t * 2.5); E.put('ladron', -.35, .9, { t, face: 'smile', talk: t > T.hola ? 1 : 0, armR: 1.9, bendR: 1.75, holdR: phone3, armL: 1.0, bendL: .9 + Math.sin(t * 5) * .2, front: thief({ tie: true }) }, { set: 'oficina' });
      at(sign, 'oficina', .95, 3.02, -1.6); sign.mesh.rotation.z = -.05 + Math.sin(t * 3) * .015; E.show(sign, 1, .92);
    }
    if (sh === 2) { // Lucía lo para
      const stop = t > T.tu + .35;
      E.put('alex', -.75, .5, { t, face: stop ? 'worried' : 'smile', look: 1, armR: HOLD[0], bendR: HOLD[1], holdR: phone }, { set: 'salon' });
      E.put('lucia', .8, .55, { t, face: 'neutral', talk: .8, look: -1, armL: stop ? 1.5 : .3, bendL: stop ? .1 : 0, armR: .1 }, { set: 'salon' });
      stick(t, 0, 'salon', -.75, .5, T.pedir - .25, -1.6);
    }
    if (sh === 3 || sh === 4) { // el mago
      const off = t >= OFF, k = P(t, OFF, OFF + .8), X = .74;
      E.put('alex', -.92, .5, { t, face: off ? 'worried' : 'neutral', look: off ? 1 : Math.sin(t * 8), armR: HOLD[0], bendR: HOLD[1], armL: .45, bendL: -1.75, holdR: phone }, { set: 'despacho' });
      E.put('hechicero', X, .4, { t, face: off ? 'shock' : 'smile', look: off ? 0 : -1, armL: off ? 1.15 : .75, bendL: off ? 1.35 : .95, armR: off ? 1.15 : .75, bendR: off ? 1.35 : -2.1, front: () => { robe(t); beard(t, off ? 1 : 0); } }, { set: 'despacho' });
      stick(t, 0, 'despacho', -.92, .5);
      const h = off ? Math.sin(Math.min(1, k * 1.3) * Math.PI * .62) : 0;
      at(hat, 'despacho', X + .05 + h * .3, 2.56 + .6 + h * .42, .62); hat.mesh.rotation.z = -h * .42; E.show(hat, 1, .92);
      spark.forEach((c, i) => { const a = i * 2.4 + t * .5, r = 1.0 + .35 * Math.sin(i * 5), big = 1 + 1.2 * (1 - P(t, T.esa, T.esa + .6)); at(c, 'despacho', X + Math.cos(a) * r * .95 * big, 1.9 + Math.sin(a) * r * 1.35, -.3); E.show(c, off ? 0 : .5 + .5 * Math.sin(t * 6 + i * 1.7), .8 * big); });
      E.flame.scale.set(1, 1.8 + Math.sin(t * 17) * .25, 1);
    }
    if (sh === 5) { // anuncio
      thief.look = 1; at(ad, 'estudio', .62, 1.95, .1); ad.mesh.rotation.z = Math.sin(t * 2) * .02 + .03; E.show(ad, rise(t, T.n2, .4), .92);
      E.put('ladron', -1.05, .7, { t, face: 'grin', talk: 1, armR: 1.95, bendR: .15 + Math.sin(t * 6) * .06, armL: .75, bendL: -2.0, front: thief({}) }, { set: 'estudio' });
    }
    if (sh === 6 || sh === 7) { // paga la señal · el piso era de cartón
      const fall = P(t, T.nada, T.nada + .8), f = fall * fall, gone = sh === 7;
      house.visible = true; at(house, 'estudio', .35, .02, -1.0); house.rotation.x = -f * 1.5; house.rotation.z = fall > 0 && fall < 1 ? Math.sin(t * 40) * .012 : 0;
      E.put('alex', gone ? -.95 : -1.0, .9, { t, face: gone ? (f > .3 ? 'shock' : 'smile') : 'grin', look: 1, armR: gone ? (f > .3 ? UP[0] : .2) : 1.35, bendR: gone && f > .3 ? UP[1] : 0, armL: f > .3 ? UP[0] : .1, bendL: f > .3 ? UP[1] : 0 }, { set: 'estudio' });
      if (!gone) { thief.look = -1; E.put('ladron', 1.0, .9, { t, face: 'grin', armL: 1.35, bendL: 0, armR: .3, front: thief({}) }, { set: 'estudio' }); fly(t, T.pagar - .05, 6, 'estudio', [-.45, 1.5, 1.2], [.6, 1.5, 1.2]); }
      stick(t, 0, 'estudio', gone ? -.95 : -1.0, .9); stick(t, 1, 'estudio', gone ? -.95 : -1.0, .9, gone ? -9 : T.antes + .1, 1.5);
      at(pigeon, 'estudio', .75, .64 + Math.abs(Math.sin(t * 5)) * .02, -1.9); E.show(pigeon, rise(t, T.nada + .72, .3), 1.15);
    }
    if (sh === 8) { // cochazo hinchable
      const d = P(t, T.diez, T.g2 - .1); E.put('ladron', .12, -.1, { t, face: 'grin', talk: 1, armL: UP[0], bendL: UP[1] + Math.sin(t * 6) * .1, armR: 1.2, bendR: -.3, front: thief({ shades: true, chain: true }) }, { set: 'estudio', y: .32 - d * .22 });
      const sy = lerp(1, .5, eIO(d)); E.show(car, 1, 1); car.mesh.scale.set(1 + d * .05, sy * (1 + Math.sin(t * 15) * .015 * d), 1); at(car, 'estudio', 0, .05 + 560 / 330 / 2 * sy, .75); car.mesh.rotation.z = Math.sin(t * 9) * .02 * d;
    }
    if (sh === 9) { // gana él
      const w = t > T.gana - .1; E.put('alex', -.85, .6, { t, face: w ? 'sad' : 'shock', look: 1, armR: 1.2, bendR: .3, armL: w ? .1 : UP[0], bendL: w ? 0 : UP[1] }, { set: 'estudio' });
      E.put('ladron', .9, .6, { t, face: 'grin', armL: 1.15, bendL: .5, armR: UP[0], bendR: UP[1] + Math.sin(t * 8) * .15, front: thief({ shades: true, chain: true }) }, { set: 'estudio', y: w ? Math.abs(Math.sin(t * 9)) * .12 : 0 });
      fly(t, T.g2, 8, 'estudio', [-.5, 1.5, 1], [.8, 1.35, 1]); stick(t, 0, 'estudio', -.85, .6); stick(t, 1, 'estudio', -.85, .6); stick(t, 2, 'estudio', -.85, .6, T.gana, 2);
    }
    if (sh === 10) { // el reloj
      thief.look = -1; at(clock, 'estudio', .7, 1.55 + Math.abs(Math.sin(t * 12)) * .08, .5); clock.redraw(() => drawClock(t)); clock.mesh.rotation.z = Math.sin(t * 26) * .05; E.show(clock, rise(t, T.truco - .05, .35), .82);
      E.put('ladron', -.8, .6, { t, face: 'shock', talk: 1, walk: t * 18, armR: 1.35, bendR: .25 + Math.sin(t * 16) * .2, armL: UP[0], bendL: UP[1] + Math.sin(t * 16) * .35, front: thief({}) }, { set: 'estudio', y: Math.abs(Math.sin(t * 9)) * .08 });
    }
    if (sh === 11 || sh === 13) { // cuelga · llama tú
      const c = sh === 11 && t > T.cuelga, L = sh === 13;
      E.put('alex', -.75, .5, { t, face: L ? 'smile' : c ? 'grin' : 'worried', talk: L ? .5 : 0, look: L ? 0 : 1, armR: L ? SCRATCH[0] : HOLD[0], bendR: L ? SCRATCH[1] : HOLD[1], holdR: L ? phone2 : phone }, { set: 'salon' });
      E.put('lucia', .8, .5, { t, face: L ? 'grin' : 'smile', talk: L ? 0 : .7, look: -1 }, { set: 'salon' }); for (let i = 0; i < 3; i++) stick(t, i, 'salon', -.75, .5);
    }
    if (sh === 12) { // ¿hola? ¿hola?
      E.put('ladron', -.2, .9, { t, face: 'sad', look: 0, armR: 1.9, bendR: 1.75, holdR: phone3, armL: SHRUG[0], bendL: SHRUG[1], front: thief({ tie: true }) }, { set: 'oficina' });
      at(sign, 'oficina', .95, 2.95, -1.6); sign.mesh.rotation.z = -.32; E.show(sign, 1, .92);
    }
    if (sh === 14) { // mírate la espalda
      const a = eIO(P(t, T.mirate + .05, T.mirate + .55)), l = eIO(P(t, LU, LU + .5));
      turn('alex', a, -.75, .6, { t, face: t > T.inocente ? 'worried' : 'grin', look: t > T.inocente ? 1 : 0, armR: .2 }, 3);
      turn('lucia', l, .78, .6, { t, face: 'grin', talk: a > .9 ? 0 : .4, look: -1, armL: a > .5 ? 1.45 : .2, bendL: 0 }, 1);
      if (a < .5) for (let i = 0; i < 3; i++) stick(t, i, 'salon', -.75, .6);
    }
  },
  overlay(t) {
    const sh = E.shotAt(t), G1 = '#2f9e44', Y = { col: '#ffd43b', fg: '#1d2340' };
    if (sh === 0) E.title(t, -1, ['BROMAS QUE TE', 'VACÍAN LA CUENTA'], { y: 545, size: 100 });
    if (sh === 1) { E.stamp(t, T.m1, 'BROMA N.º 1', 540, 490, { size: 76, rot: -.04 }); E.stamp(t, T.dime, '«DIME LA CLAVE»', 540, 1480, { ...Y, size: 70, rot: .03 }); }
    if (sh === 2) E.stamp(t, T.tu + .25, 'TU BANCO NO LA PIDE', 540, 500, { col: G1, size: 64, rot: -.03 });
    if (sh === 4) E.stamp(t, OFF + .1, '¡NI A ÉL!', 330, 500, { size: 84, rot: -.06 });
    if (sh === 3) E.flash(t, T.esa - .1, .35, .5);
    if (sh === 5) E.stamp(t, T.n2, 'BROMA N.º 2', 540, 490, { size: 76, rot: -.04 });
    if (sh === 6) E.stamp(t, T.pagar, 'PAGAR ANTES DE VERLO 🚩', 540, 490, { size: 58, rot: -.03 });
    if (sh === 7) E.stamp(t, T.existe - .1, '¡NO EXISTE!', 540, 500, { size: 96, rot: -.04 });
    if (sh === 8) { E.stamp(t, T.n3, 'BROMA N.º 3', 540, 480, { size: 76, rot: -.04, tOut: T.riesgo - .1 }); E.stamp(t, T.diez, '+10 % AL MES', 540, 1590, { ...Y, size: 76, rot: .03 }); E.stamp(t, T.riesgo, '¿SIN RIESGO? 🚩', 540, 490, { size: 72, rot: -.03 }); }
    if (sh === 9) E.stamp(t, T.gana, 'EL QUE GANA ES ÉL', 540, 500, { size: 70, rot: -.03 });
    if (sh === 10) { E.stamp(t, T.truco + .1, '¡CORRE, CORRE!', 540, 490, { ...Y, size: 78, rot: -.05 }); E.stamp(t, T.prisa, 'PRISA = ALERTA 🚩', 540, 1470, { size: 74, rot: .03 }); }
    if (sh === 11) E.stamp(t, T.cuelga, '1. CUELGA', 540, 500, { size: 84, rot: -.03 });
    if (sh === 12) E.stamp(t, T.respira, '¿HOLA? ¿HOLAAA?', 540, 490, { ...Y, size: 70, rot: .04 });
    if (sh === 13) { E.stamp(t, T.llama, '2. LLAMA TÚ', 540, 480, { col: G1, size: 80, rot: -.03 }); E.stamp(t, T.oficial - .3, 'AL NÚMERO OFICIAL', 540, 1470, { col: G1, size: 66, rot: .03 }); }
    if (sh === 14) { E.stamp(t, T.manda, 'MÁNDASELO 📲', 540, 500, { col: '#1c7ed6', size: 78, rot: -.03, tOut: T.mirate - .1 }); E.title(t, T.mirate, ['MÍRATE', 'LA ESPALDA'], { y: 545, size: 112 }); }
  },
});
