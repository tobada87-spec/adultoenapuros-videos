// Motor 2,5D de @adultoenapuros: personajes 2D (recortes) dentro de escenarios 3D (Three.js)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildSalon, makeDof } from './salon2.js';
import { usarPersonajes } from './personajes2.js';
import { buildOficina, buildEstudio } from './sets2.js';

const RW = 1080, RH = 1920;
const out = document.getElementById('c');
const E = window.E = { THREE, sfx: [] };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
E.V3 = V3;

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#0d1030'); scene.fog = new THREE.Fog('#0d1030', 11, 26);
const camera = new THREE.PerspectiveCamera(40, RW / RH, .1, 80);
E.scene = scene; E.camera = camera; E.renderer = renderer;

scene.add(new THREE.HemisphereLight('#aab6ff', '#30264a', .95));
const key = new THREE.DirectionalLight('#fff1dc', 1.9); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -4 }); key.shadow.radius = 5; key.shadow.bias = -.0006;
scene.add(key); scene.add(key.target);
const rim = new THREE.DirectionalLight('#7d8bff', 1.1); scene.add(rim); scene.add(rim.target);
E.flashLight = new THREE.PointLight('#ffd04a', 0, 8, 1.5); scene.add(E.flashLight);

const mat = (c, r = .85, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...extra });
E.mat = mat;
const mk = (geo, m, p, r = [0, 0, 0], parent = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.rotation.set(...r); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
E.mk = mk;
E.rbox = (w, h, d, r = .08) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
function gradTex(a, b) { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

// ---------- escenarios ----------
const SETS = { salon: V3(0, 0, 0), oficina: V3(-60, 0, 0), estudio: V3(60, 0, 0) };
E.SETS = SETS;
function group(at) { const g = new THREE.Group(); g.position.copy(at); scene.add(g); return g; }
// colores del sofá: [asiento, respaldo, brazos, cojín 1, cojín 2] (?sofa=x para probar)
const SOFAS = {
  azul: ['#3c4a80', '#35427a', '#33407a', '#ffb02e', '#ff6b6b'],
  mostaza: ['#d9982a', '#cc8b22', '#c4831f', '#4dabf7', '#ff6b6b'],
  crema: ['#e6dac4', '#dccfb6', '#d4c6ab', '#ffb02e', '#ff6b6b'],
  salvia: ['#93b38e', '#88a883', '#80a07b', '#ffb02e', '#ff6b6b'],
};
const SC = SOFAS[new URLSearchParams(location.search).get('sofa')] || SOFAS.crema; // crema elegido el 21/12/2026 (el azul se perdía con la pared)
const SALON2 = new URLSearchParams(location.search).get('salon') !== 'viejo' && !/loteria/.test(location.pathname); // decorado mejorado, fijo desde el 22/12/2026 (?salon=viejo para el anterior; la lotería usa piezas del anterior)
E.salon = group(SETS.salon);
if (SALON2) buildSalon(E.salon, { mk, rbox: E.rbox, renderer, sofaCols: SC });
else { // salón
  const g = E.salon;
  mk(new THREE.PlaneGeometry(16, 16), mat('#262d5c', .95), [0, 0, 0], [-Math.PI / 2, 0, 0], g);
  for (let i = 0; i < 9; i++) mk(new THREE.BoxGeometry(16, .005, .02), mat('#1d2349'), [0, .003, -3.5 + i * 1.1], [0, 0, 0], g);
  mk(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: gradTex('#161c3a', '#3a4790'), roughness: 1 }), [0, 4.5, -3.6], [0, 0, 0], g);
  mk(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: gradTex('#11163a', '#2c3672'), roughness: 1 }), [-4.6, 4.5, 2], [0, Math.PI / 2, 0], g);
  mk(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: gradTex('#11163a', '#2c3672'), roughness: 1 }), [4.6, 4.5, 2], [0, -Math.PI / 2, 0], g);
  mk(new THREE.BoxGeometry(16, .18, .08), mat('#1a2046'), [0, .09, -3.55], [0, 0, 0], g);
  mk(new THREE.CylinderGeometry(2.3, 2.3, .03, 64), mat('#1f8f78', .95), [.1, .016, .2], [0, 0, 0], g);
  const sofa = new THREE.Group(); sofa.position.set(-.6, 0, -2.75); g.add(sofa);
  mk(E.rbox(3.6, .55, 1.1, .18), mat(SC[0]), [0, .55, 0], [0, 0, 0], sofa);
  mk(E.rbox(3.6, 1.0, .35, .16), mat(SC[1]), [0, 1.1, -.4], [0, 0, 0], sofa);
  for (const s of [-1, 1]) mk(E.rbox(.4, .85, 1.15, .16), mat(SC[2]), [s * 1.85, .7, 0], [0, 0, 0], sofa);
  mk(E.rbox(.75, .6, .22, .1), mat(SC[3]), [-1.1, 1.05, -.18], [-.2, .15, .1], sofa);
  mk(E.rbox(.7, .55, .2, .1), mat(SC[4]), [1.15, 1.0, -.2], [-.2, -.2, -.08], sofa);
  mk(new THREE.CylinderGeometry(.3, .35, .06, 32), mat('#1c2036'), [2.5, .03, -2.6], [0, 0, 0], g);
  mk(new THREE.CylinderGeometry(.035, .035, 3.0, 12), mat('#1c2036'), [2.5, 1.5, -2.6], [0, 0, 0], g);
  mk(new THREE.CylinderGeometry(.32, .5, .55, 32, 1, true), mat('#ffe8a3', .6, { emissive: '#ffcf70', emissiveIntensity: 1.2, side: THREE.DoubleSide }), [2.5, 3.15, -2.6], [0, 0, 0], g);
  const lampL = new THREE.PointLight('#ffcf80', 14, 9, 1.6); lampL.position.set(2.5, 3.1, -2.6); g.add(lampL);
  mk(new THREE.CylinderGeometry(.32, .25, .55, 24), mat('#c9733d'), [-3.4, .28, -2.8], [0, 0, 0], g);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; mk(new THREE.SphereGeometry(.32, 20, 14), mat('#2f9e44'), [-3.4 + Math.cos(a) * .3, .85 + (i % 3) * .28, -2.8 + Math.sin(a) * .3], [0, 0, 0], g).scale.set(1, 1.4, .6); }
  mk(E.rbox(1.4, 1.0, .06, .03), mat('#ffe066'), [-.6, 3.2, -3.55], [0, 0, 0], g);
  mk(new THREE.PlaneGeometry(1.2, .8), mat('#4dabf7'), [-.6, 3.2, -3.51], [0, 0, 0], g);
  // ventana con noche (pared derecha)
  mk(E.rbox(.08, 1.9, 1.6, .03), mat('#e9ecef'), [4.56, 2.7, -.6], [0, 0, 0], g);
  mk(new THREE.PlaneGeometry(1.4, 1.7), new THREE.MeshBasicMaterial({ map: gradTex('#0a0e2a', '#25317a') }), [4.5, 2.7, -.6], [0, -Math.PI / 2, 0], g);
  mk(new THREE.BoxGeometry(.06, .06, 1.5), mat('#e9ecef'), [4.5, 2.7, -.6], [0, 0, 0], g); mk(new THREE.BoxGeometry(.06, 1.8, .06), mat('#e9ecef'), [4.5, 2.7, -.6], [0, 0, 0], g);
}
E.xmasTree = (x, z) => { // árbol de Navidad en el salón
  const g = new THREE.Group(); g.position.set(x, 0, z); E.salon.add(g);
  mk(new THREE.CylinderGeometry(.18, .2, .4, 12), mat('#8a5a2b'), [0, .2, 0], [0, 0, 0], g);
  [[1.0, 1.1, .7], [.8, .95, 1.4], [.55, .8, 2.0]].forEach(([r, h, y]) => mk(new THREE.ConeGeometry(r, h, 24), mat('#2b8a3e', .8), [0, y, 0], [0, 0, 0], g));
  mk(new THREE.OctahedronGeometry(.16), mat('#ffd43b', .3, { emissive: '#ffb000', emissiveIntensity: 1.5 }), [0, 2.55, 0], [0, 0, 0], g);
  const cols = ['#ff6b6b', '#ffd43b', '#4dabf7', '#ffffff'];
  for (let i = 0; i < 18; i++) { const y = .55 + (i / 18) * 1.8, r = 1.0 - (i / 18) * .82, a = i * 2.4; mk(new THREE.SphereGeometry(.06, 10, 8), mat(cols[i % 4], .3, { emissive: cols[i % 4], emissiveIntensity: 1.2 }), [Math.cos(a) * r * .8, y, Math.sin(a) * r * .8], [0, 0, 0], g); }
  return g;
};
const SETS2 = new URLSearchParams(location.search).get('sets') !== 'viejo'; // oficina y estudio mejorados, fijos desde el 22/12/2026 (?sets=viejo para los anteriores)
E.oficina = group(SETS.oficina); E.estudio = group(SETS.estudio);
if (SETS2) { buildOficina(E.oficina, { mk, rbox: E.rbox, renderer }); buildEstudio(E.estudio, { mk, rbox: E.rbox, renderer }); }
// oficina
if (!SETS2) {
  const g = E.oficina;
  mk(new THREE.PlaneGeometry(16, 16), mat('#2c3550', .95), [0, 0, 0], [-Math.PI / 2, 0, 0], g);
  mk(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: gradTex('#1a2238', '#43557e'), roughness: 1 }), [0, 4.5, -3.6], [0, 0, 0], g);
  mk(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: gradTex('#151b30', '#38476b'), roughness: 1 }), [-4.6, 4.5, 2], [0, Math.PI / 2, 0], g);
  mk(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: gradTex('#151b30', '#38476b'), roughness: 1 }), [4.6, 4.5, 2], [0, -Math.PI / 2, 0], g);
  // ventana con persianas
  mk(new THREE.PlaneGeometry(2.6, 1.9), new THREE.MeshBasicMaterial({ map: gradTex('#9fd0ff', '#e7f5ff') }), [2.2, 2.9, -3.58], [0, 0, 0], g);
  for (let i = 0; i < 10; i++) mk(new THREE.BoxGeometry(2.7, .06, .05), mat('#dee2e6', .6), [2.2, 2.05 + i * .19, -3.52], [.5, 0, 0], g);
  // mesa
  mk(E.rbox(3.4, .12, 1.3, .04), mat('#c98a4b', .7), [0, 1.15, -1.3], [0, 0, 0], g);
  mk(E.rbox(3.3, 1.05, .08, .03), mat('#a86d35', .7), [0, .6, -.68], [0, 0, 0], g);
  for (const s of [-1, 1]) mk(E.rbox(.1, 1.1, 1.2, .03), mat('#a86d35', .7), [s * 1.6, .55, -1.3], [0, 0, 0], g);
  mk(E.rbox(1.0, .62, .06, .03), mat('#1b1e2b', .4), [-.9, 1.62, -1.6], [-.08, .35, 0], g);
  mk(new THREE.PlaneGeometry(.9, .52), new THREE.MeshBasicMaterial({ color: '#74c0fc' }), [-.89, 1.62, -1.565], [-.08, .35, 0], g);
  mk(new THREE.CylinderGeometry(.05, .12, .32, 12), mat('#1b1e2b'), [-.9, 1.35, -1.68], [0, 0, 0], g);
  for (let i = 0; i < 6; i++) mk(new THREE.BoxGeometry(.55, .035, .75), mat(i % 2 ? '#f8f9fa' : '#e9ecef', .9), [1.05, 1.23 + i * .036, -1.25], [0, (i % 3 - 1) * .08, 0], g);
  mk(new THREE.CylinderGeometry(.08, .07, .2, 16), mat('#ff6b6b'), [.35, 1.31, -1.0], [0, 0, 0], g);
  // archivador, planta, reloj
  mk(E.rbox(.9, 1.9, .8, .05), mat('#6c7a96', .6), [-3.4, .95, -3.0], [0, 0, 0], g);
  for (let i = 0; i < 3; i++) mk(E.rbox(.3, .06, .04, .02), mat('#dee2e6', .4), [-3.4, .5 + i * .55, -2.58], [0, 0, 0], g);
  mk(new THREE.CylinderGeometry(.3, .24, .5, 24), mat('#c9733d'), [3.6, .25, -2.9], [0, 0, 0], g);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mk(new THREE.SphereGeometry(.3, 18, 12), mat('#2f9e44'), [3.6 + Math.cos(a) * .28, .8 + (i % 3) * .26, -2.9 + Math.sin(a) * .28], [0, 0, 0], g).scale.set(1, 1.4, .6); }
  mk(new THREE.CylinderGeometry(.42, .42, .06, 40), mat('#f8f9fa', .5), [-1.6, 3.6, -3.56], [Math.PI / 2, 0, 0], g);
}
// estudio (plató infinito)
if (!SETS2) {
  const g = E.estudio;
  const floorTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); const gr = x.createRadialGradient(256, 256, 10, 256, 256, 256); gr.addColorStop(0, '#3a4596'); gr.addColorStop(1, '#141938'); x.fillStyle = gr; x.fillRect(0, 0, 512, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  mk(new THREE.CircleGeometry(14, 64), new THREE.MeshStandardMaterial({ map: floorTex, roughness: .9 }), [0, 0, 0], [-Math.PI / 2, 0, 0], g);
  const back = mk(new THREE.CylinderGeometry(14, 14, 16, 64, 1, true, Math.PI * .5, Math.PI), new THREE.MeshStandardMaterial({ map: gradTex('#090b1e', '#20285c'), side: THREE.BackSide, roughness: 1 }), [0, 8, 0], [0, 0, 0], g);
  back.receiveShadow = false;
  const spot = new THREE.SpotLight('#cdd5ff', 60, 22, .5, .6, 1.2); spot.position.set(0, 9, 4); spot.target.position.set(0, 0, 0); g.add(spot); g.add(spot.target);
}
E.officeSign = (txt, bg = '#ffd43b', fg = '#1d2340') => { const c = E.card(560, 150, () => { ctx.fillStyle = bg; rrect(6, 6, 548, 138, 26); ctx.fill(); text(txt, 280, 78, 76, fg, { weight: 900 }); }, { ppu: 340 }); c.mesh.position.set(1.0, 3.35, -3.55).add(SETS.oficina); return c; };

let curSet = 'salon';
E.useSet = name => { curSet = name; const o = SETS[name]; key.position.copy(o).add(V3(3, 7, 6)); key.target.position.copy(o); rim.position.copy(o).add(V3(-4, 4, -5)); rim.target.position.copy(o); };
E.useSet('salon');

// ---------- recortes 2D (personajes) ----------
const CW = 1040, CHh = 1250, FEET = 1210, PXU = 340, TS = 1.45;
const sil = document.createElement('canvas'); sil.width = CW; sil.height = CHh; const sg = sil.getContext('2d');
const CUTS = {};
const TOON2 = new URLSearchParams(location.search).get('personajes') !== 'viejo'; // personajes mejorados (los de antes: ?personajes=viejo)
const VOICE = TOON2 ? usarPersonajes() : null;
const footTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(4,6,20,.75)'); g.addColorStop(.5, 'rgba(4,6,20,.4)'); g.addColorStop(1, 'rgba(4,6,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
function makeCut(who) {
  const cv2 = document.createElement('canvas'); cv2.width = CW; cv2.height = CHh;
  const tex = new THREE.CanvasTexture(cv2); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(CW / PXU, CHh / PXU); geo.translate(0, CHh / PXU / 2 - (CHh - FEET) / PXU, 0);
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .5, roughness: .9, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, m); mesh.castShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  if (TOON2) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.25, .62), new THREE.MeshBasicMaterial({ map: footTex, transparent: true, depthWrite: false })); f.rotation.x = -Math.PI / 2; f.position.set(0, .045, .02); f.renderOrder = -1; mesh.add(f); } // sombra bajo los pies
  scene.add(mesh); return CUTS[who] = { who, cv2, g2: cv2.getContext('2d'), tex, mesh };
}
function paintCut(c, o) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, CW, CHh);
  toon(c.who, CW / 2, FEET, TS, o);
  sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, CW, CHh); sg.drawImage(out, 0, 0, CW, CHh, 0, 0, CW, CHh);
  sg.globalCompositeOperation = 'source-in'; sg.fillStyle = '#fbf7ee'; sg.fillRect(0, 0, CW, CHh); sg.globalCompositeOperation = 'source-over';
  c.g2.clearRect(0, 0, CW, CHh);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; c.g2.drawImage(sil, Math.cos(a) * 9, Math.sin(a) * 9); }
  c.g2.drawImage(out, 0, 0, CW, CHh, 0, 0, CW, CHh);
  c.tex.needsUpdate = true;
}
// coloca un personaje: x,z relativos al escenario; o = opciones de toon (cara, brazos…)
E.put = (who, x, z, o = {}, { set = curSet, s = 1, y = 0 } = {}) => {
  const c = CUTS[who] || makeCut(who); c.mesh.visible = true; c.mesh.position.copy(SETS[set]).add(V3(x, y, z)); c.mesh.scale.setScalar(s); c.o = o; paintCut(c, o); return c;
};
// posición 3D de la mano de un personaje (para enganchar objetos)
E.hand = (who, side = 1) => { const c = CUTS[who], o = c.o; const a = side > 0 ? (o.armR ?? .1) : (o.armL ?? .1), b = side > 0 ? (o.bendR ?? 0) : (o.bendL ?? 0); const [px, py] = handPos(CW / 2, FEET, TS, side, a, b, o.t || 0, o); c.mesh.updateMatrixWorld(); return c.mesh.localToWorld(V3((px - CW / 2) / PXU, (FEET - py) / PXU, .05)); };
E.head = who => { const c = CUTS[who]; c.mesh.updateMatrixWorld(); return c.mesh.localToWorld(V3(0, (FEET - (FEET - 530 * TS)) / PXU, .05)); };

// ---------- tarjetas 2D dentro del mundo 3D ----------
const CARDS = [];
E.card = (wpx, hpx, draw, { ppu = 300, lit = false, shadow = false, billboard = false, set = null, pos = null } = {}) => {
  const cv2 = document.createElement('canvas'); cv2.width = wpx; cv2.height = hpx; const g2 = cv2.getContext('2d');
  const tex = new THREE.CanvasTexture(cv2); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = lit ? new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .02, roughness: .8, side: THREE.DoubleSide }) : new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: .02, side: THREE.DoubleSide, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wpx / ppu, hpx / ppu), m); mesh.castShadow = shadow;
  if (shadow) mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  scene.add(mesh); if (pos) mesh.position.copy(SETS[set || 'salon']).add(V3(...pos));
  const card = { mesh, tex, billboard, base: 1, redraw(fn = draw, ...args) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, wpx + 2, hpx + 2); ctx.save(); fn(...args); ctx.restore(); g2.clearRect(0, 0, wpx, hpx); g2.drawImage(out, 0, 0, wpx, hpx, 0, 0, wpx, hpx); tex.needsUpdate = true; } };
  card.redraw(); CARDS.push(card); return card;
};
// objetos que se ocultan solos en cada fotograma (el guion los enciende)
E.auto = o => { const x = o.mesh || o.g || o; x.userData.auto = true; x.visible = false; return o; };
// visibilidad + escala animada
E.show = (obj, k, base = 1) => { const o = obj.mesh || obj; o.visible = k > .005; o.scale.setScalar(Math.max(.001, k * base)); };

// ---------- monedas ----------
const euroTex = (() => { const cv2 = document.createElement('canvas'); cv2.width = cv2.height = 256; const g = cv2.getContext('2d'); g.fillStyle = '#ffd43b'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#e09b0b'; g.lineWidth = 16; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.stroke(); g.fillStyle = '#b8790a'; g.font = '900 140px "Segoe UI"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('€', 128, 136); const t = new THREE.CanvasTexture(cv2); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const coinGeo = new THREE.CylinderGeometry(.16, .16, .045, 36);
const faceM = new THREE.MeshStandardMaterial({ map: euroTex, roughness: .35, metalness: .35, emissive: '#2a1a00' });
const coinMats = [mat('#d99a1c', .35, { metalness: .45, emissive: '#2a1a00' }), faceM, faceM];
E.coin = () => { const m = new THREE.Mesh(coinGeo, coinMats); m.castShadow = true; scene.add(m); return m; };
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
E.rng = rng;
// explosión de monedas con física (precalculada). update(t, t0)
E.burst = (n, origin, { seed = 5, spread = 2.4, up = [4, 7.5], fwd = 1.2, floor = .08 } = {}) => {
  const r = rng(seed), C = [];
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, v = [Math.cos(a) * (.8 + r() * spread), up[0] + r() * (up[1] - up[0]), Math.sin(a) * (.6 + r() * spread * .7) + fwd];
    const path = []; let [x, y, z] = [origin.x, origin.y, origin.z], [vx, vy, vz] = v; const dt = 1 / 120;
    for (let s = 0; s < 360; s++) { for (let q = 0; q < 2; q++) { vy -= 9.8 * dt / 2; x += vx * dt / 2; y += vy * dt / 2; z += vz * dt / 2; if (y < floor) { y = floor; vy = -vy * .42; vx *= .7; vz *= .7; } } path.push([x, y, z]); }
    C.push({ m: E.coin(), path, ax: V3(r() - .5, r() - .5, r() - .5).normalize(), w: 8 + r() * 10, dl: r() * .1, sd: r() });
  }
  const pos = (c, tau) => { const k = Math.min(c.path.length - 1, Math.max(0, tau * 120)); const i = Math.floor(k), f = k - i, a = c.path[i], b = c.path[Math.min(i + 1, c.path.length - 1)]; return V3(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); };
  return {
    coins: C,
    update(t, t0, { suck = null, hide = 1e9 } = {}) { // suck = [tStart, fn(i) → destino Vector3]
      C.forEach((c, i) => {
        const tau = t - t0 - c.dl; c.m.visible = tau > 0 && t < hide; if (!c.m.visible) return;
        let p = pos(c, tau), k = 0;
        if (suck) { const ts = suck[0] + c.sd * .5; k = eIO(P(t, ts, ts + .7)); if (k > 0) { const ps = pos(c, ts - t0 - c.dl), d = suck[1](i), mid = ps.clone().lerp(d, .5); mid.y += 1.6; p = new THREE.QuadraticBezierCurve3(ps, mid, d).getPoint(k); } }
        c.m.position.copy(p); c.m.quaternion.setFromAxisAngle(c.ax, c.w * Math.min(tau, 3 + tau * .2)); c.m.rotateX(.95); c.m.scale.setScalar(Math.max(.001, 1 - .8 * k)); if (k > .98) c.m.visible = false;
      });
    },
    hideAll() { C.forEach(c => c.m.visible = false); },
  };
};
// pila de monedas; set(n) muestra n monedas (con caída)
E.stack = (max, at, { r = .3 } = {}) => {
  const g = new THREE.Group(); g.position.copy(at); scene.add(g); const geo = new THREE.CylinderGeometry(r, r, .08, 40), L = [];
  for (let i = 0; i < max; i++) { const m = new THREE.Mesh(geo, coinMats); m.castShadow = m.receiveShadow = true; m.position.y = .04 + i * .085; m.rotation.y = i * .7; g.add(m); L.push(m); }
  return { g, set(k) { L.forEach((m, i) => { const kk = clamp(k - i); m.visible = kk > .02; m.position.y = .04 + i * .085 + (1 - eOut(kk)) * 1.2; }); } };
};

// ---------- objetos 3D ----------
E.box = (w, h, d, col, r = .06, rough = .8) => { const m = new THREE.Mesh(E.rbox(w, h, d, r), mat(col, rough)); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
E.stairs = (n, at, { w = .9, h = .55, d = 1.4, cols = ['#51cf66', '#94d82d', '#fcc419', '#ff922b', '#ff6b6b'] } = {}) => {
  const g = new THREE.Group(); g.position.copy(at); scene.add(g); const steps = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(E.rbox(w, h * (i + 1), d, .07), mat(cols[i % cols.length], .7)); m.castShadow = m.receiveShadow = true; g.add(m); m.geometry.translate(0, h * (i + 1) / 2, 0); m.position.x = (i - (n - 1) / 2) * w; steps.push(m); }
  return { g, steps, top: i => g.localToWorld(V3((i - (n - 1) / 2) * w, h * (i + 1), 0)) };
};
E.glass = (at, { r = .7, h = 2.2 } = {}) => {
  const g = new THREE.Group(); g.position.copy(at); scene.add(g);
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .8, h, 48, 1, true), new THREE.MeshStandardMaterial({ color: '#dff3ff', transparent: true, opacity: .28, roughness: .1, side: THREE.DoubleSide, depthWrite: false }));
  shell.position.y = h / 2; g.add(shell);
  const rimM = new THREE.Mesh(new THREE.TorusGeometry(r, .035, 10, 48), mat('#ffffff', .2)); rimM.rotation.x = Math.PI / 2; rimM.position.y = h; g.add(rimM);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(r * .8, r * .8, .06, 48), new THREE.MeshStandardMaterial({ color: '#dff3ff', transparent: true, opacity: .5 })); base.position.y = .03; g.add(base);
  const layers = [];
  return {
    g, h, r,
    set(list) { // list: [[altura 0..1, color], ...] de abajo arriba
      while (layers.length < list.length) { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48), mat('#fff', .5)); m.castShadow = false; g.add(m); layers.push(m); }
      let y = .06; layers.forEach((m, i) => { const L = list[i]; if (!L || L[0] <= .001) { m.visible = false; return; } m.visible = true; const hh = L[0] * (h - .12); const rr = (rr0 => rr0)(r * .8 + (r * .2) * ((y + hh / 2) / h)) * .94; m.scale.set(rr, hh, rr); m.position.y = y + hh / 2; m.material.color.set(L[1]); y += hh; });
    },
  };
};
E.gift = (at, col = '#e03131', s = 1) => { const g = new THREE.Group(); g.position.copy(at); g.scale.setScalar(s); scene.add(g); mk(E.rbox(.9, .7, .9, .06), mat(col, .6), [0, .35, 0], [0, 0, 0], g); mk(E.rbox(.98, .18, .98, .05), mat(col, .55), [0, .76, 0], [0, 0, 0], g); mk(new THREE.BoxGeometry(.16, .9, .92), mat('#ffd43b', .4), [0, .44, 0], [0, 0, 0], g); mk(new THREE.BoxGeometry(.92, .9, .16), mat('#ffd43b', .4), [0, .44, 0], [0, 0, 0], g); for (const s2 of [-1, 1]) mk(new THREE.TorusGeometry(.14, .05, 8, 20), mat('#ffd43b', .4), [s2 * .14, .95, 0], [0, 0, s2 * .5], g); return g; };
E.piggy = (at, s = 1) => { const g = new THREE.Group(); g.position.copy(at); g.scale.setScalar(s); scene.add(g); const pk = mat('#ff8fab', .55), pk2 = mat('#ff6b8f', .55); mk(new THREE.SphereGeometry(.6, 32, 24), pk, [0, .75, 0], [0, 0, 0], g).scale.set(1.25, 1, 1); mk(new THREE.CylinderGeometry(.2, .22, .18, 24), pk2, [.78, .78, 0], [0, 0, Math.PI / 2], g); for (const [x, z] of [[-.4, -.3], [-.4, .3], [.4, -.3], [.4, .3]]) mk(new THREE.CylinderGeometry(.11, .1, .35, 14), pk2, [x, .17, z], [0, 0, 0], g); for (const z of [-.22, .22]) { mk(new THREE.ConeGeometry(.13, .22, 12), pk2, [.38, 1.32, z], [0, 0, -.3], g); mk(new THREE.SphereGeometry(.05, 10, 8), mat('#2b1d1a', .4), [.62, .95, z * .9], [0, 0, 0], g); } mk(E.rbox(.4, .05, .08, .02), mat('#7a2b40'), [0, 1.35, 0], [0, 0, 0], g); return g; };
E.building = (at, label = 'HACIENDA', s = 1) => {
  const g = new THREE.Group(); g.position.copy(at); g.scale.setScalar(s); scene.add(g);
  mk(E.rbox(3.2, .25, 2, .04), mat('#ced4da', .7), [0, .12, 0], [0, 0, 0], g); mk(E.rbox(3.0, .2, 1.8, .04), mat('#dee2e6', .7), [0, .33, 0], [0, 0, 0], g);
  for (let i = 0; i < 5; i++) mk(new THREE.CylinderGeometry(.16, .18, 2.2, 20), mat('#f1f3f5', .6), [-1.2 + i * .6, 1.53, .6], [0, 0, 0], g);
  mk(E.rbox(2.8, 2.2, 1.0, .03), mat('#adb5bd', .8), [0, 1.53, -.3], [0, 0, 0], g);
  mk(E.rbox(3.2, .3, 2, .04), mat('#dee2e6', .7), [0, 2.78, 0], [0, 0, 0], g);
  const tri = new THREE.Shape(); tri.moveTo(-1.6, 0); tri.lineTo(1.6, 0); tri.lineTo(0, .85); tri.closePath();
  mk(new THREE.ExtrudeGeometry(tri, { depth: 1.9, bevelEnabled: false }), mat('#e9ecef', .7), [0, 2.93, -.95], [0, 0, 0], g);
  const c = E.card(520, 110, () => { ctx.fillStyle = '#1d2340'; rrect(4, 4, 512, 102, 18); ctx.fill(); text(label, 260, 57, 64, '#ffd43b', { weight: 900 }); }, { ppu: 260 }); c.mesh.position.set(0, 3.22, .97); g.add(c.mesh);
  return g;
};
E.phone = (at, draw) => { const g = new THREE.Group(); g.position.copy(at); scene.add(g); mk(E.rbox(.62, 1.2, .08, .08), mat('#1b1e2b', .3), [0, 0, 0], [0, 0, 0], g); const c = E.card(300, 560, draw || (() => { ctx.fillStyle = '#f1f3f5'; rrect(0, 0, 300, 560, 30); ctx.fill(); }), { ppu: 535 }); c.mesh.position.set(0, 0, .045); g.add(c.mesh); return { g, screen: c }; };

// ---------- cámara ----------
// shots: [{t, set, p:[x,y,z], q:[x,y,z] (mira), p2, q2, fov}] → corte seco en cada t, movimiento suave dentro del plano
let SHOTS = [], SHAKES = [];
E.shots = list => { SHOTS = list.sort((a, b) => a.t - b.t); SHOTS.forEach((s, i) => { if (i) E.sfx.push(['cut', s.t]); }); };
E.shake = (t0, amp = .08, dur = .5) => SHAKES.push([t0, amp, dur]);
E.shotAt = t => { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t) i = k; return i; };
function cameraAt(t) {
  const i = E.shotAt(t), s = SHOTS[i], t1 = SHOTS[i + 1] ? SHOTS[i + 1].t : VDUR, k = (s.ease || eIO)(P(t, s.t, t1));
  if (s.set) E.useSet(s.set);
  const o = SETS[s.set || curSet], p = V3(...s.p).lerp(V3(...(s.p2 || s.p)), k).add(o), q = V3(...s.q).lerp(V3(...(s.q2 || s.q)), k).add(o);
  camera.fov = lerp(s.fov || 40, s.fov2 || s.fov || 40, k); camera.updateProjectionMatrix();
  for (const [t0, amp, dur] of SHAKES) { const d = t - t0; if (d > 0 && d < dur) { const e = Math.exp(-d * 9) * amp; p.x += Math.sin(d * 87) * e; p.y += Math.cos(d * 71) * e; } }
  camera.position.copy(p); camera.lookAt(q);
}
// posición 2D en pantalla de un punto 3D
E.proj = v => { const p = v.clone().project(camera); return [(p.x + 1) / 2 * RW, (1 - p.y) / 2 * RH]; };

// ---------- tiempos de las palabras ----------
const normW = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
E.w = (word, nth = 0, fb = null) => { let n = 0; for (const [t, x] of WORDS) if (normW(x).startsWith(normW(word))) { if (n === nth) return t; n++; } if (fb == null) console.warn('palabra no encontrada', word, nth); return fb ?? 0; };
E.dur = VDUR;

// ---------- capas 2D finales ----------
function chunks() {
  const outc = []; let cur = [];
  WORDS.forEach(([t, w], i) => { const gap = i ? t - WORDS[i - 1][0] : 0; if (cur.length && (cur.length >= 4 || gap > .55 || /[.?!:]$/.test(WORDS[i - 1][1]))) { outc.push(cur); cur = []; } cur.push({ t, w: i ? w : w[0].toUpperCase() + w.slice(1) }); });
  if (cur.length) outc.push(cur); return outc;
}
let CH = null;
E.subY = 330;
function subtitles(t) {
  CH = CH || chunks(); let ch = null;
  for (let k = 0; k < CH.length; k++) { const c = CH[k], nx = CH[k + 1]; const end = nx ? Math.min(nx[0].t, c[c.length - 1].t + 1.4) : c[c.length - 1].t + 1.2; if (t >= c[0].t - .05 && t < end) { ch = c; break; } }
  if (!ch) return; const size = 70; ctx.font = `900 ${size}px ${FONT}`;
  const shown = ch.filter(x => x.t <= t + .05); if (!shown.length) return; const cur = shown[shown.length - 1];
  const sp = ctx.measureText(' ').width, lines = [[]]; let lw = 0;
  for (const x of ch) { const w = ctx.measureText(x.w).width; if (lw + w > 920 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...x, wpx: w }); lw += w + sp; }
  lines.forEach((L, li) => {
    const tw = L.reduce((a, x) => a + x.wpx, 0) + sp * (L.length - 1); let xx = 540 - tw / 2; const yy = E.subY + li * 88;
    for (const x of L) {
      if (x.t <= t + .05) {
        const isCur = x === cur, pp = isCur ? 1 + .14 * (1 - eOut(P(t, x.t, x.t + .18))) : 1;
        ctx.save(); ctx.translate(xx + x.wpx / 2, yy); ctx.scale(pp, pp); ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineJoin = 'round'; ctx.strokeText(x.w, 0, 0);
        ctx.fillStyle = isCur ? '#ffd43b' : '#ffffff'; ctx.fillText(x.w, 0, 0); ctx.restore();
      }
      xx += x.wpx + sp;
    }
  });
}
// título grande que cae con golpe
E.title = (t, t0, lines, { y = 640, size = 116, rot = -.04, cols = ['#ffffff', '#ffd43b'], shadowCol = '#7a1f1f', out: tOut = 1e9 } = {}) => {
  const k = P(t, t0, t0 + .3), ko = 1 - P(t, tOut, tOut + .25); if (k <= 0 || ko <= 0) return;
  const s = lerp(2.4, 1, eOut(k)); ctx.save(); ctx.translate(540, y); ctx.rotate(rot); ctx.scale(s * (.6 + .4 * ko), s * (.6 + .4 * ko)); ctx.globalAlpha = P(k, 0, .4) * ko;
  ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  lines.forEach((s2, i) => { const yy = (i - (lines.length - 1) / 2) * size * 1.1, col = cols[i % cols.length]; for (let d = 12; d > 0; d -= 2) { ctx.fillStyle = shadowCol; ctx.fillText(s2, d * .5, yy + d); } ctx.lineWidth = 15; ctx.strokeStyle = '#1a0d0d'; ctx.strokeText(s2, 0, yy); ctx.fillStyle = col; ctx.fillText(s2, 0, yy); });
  ctx.restore();
};
// sello / etiqueta en un punto de pantalla
E.stamp = (t, t0, s, x, y, { col = '#e03131', size = 80, rot = -.12, tOut = 1e9, fg = '#fff' } = {}) => {
  const k = eBack(P(t, t0, t0 + .3)) * (1 - P(t, tOut, tOut + .2)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.font = `900 ${size}px ${FONT}`; const w = ctx.measureText(s).width + size * .8, h = size * 1.45;
  ctx.shadowColor = '#0009'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = col; rrect(-w / 2, -h / 2, w, h, size * .25); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 6; rrect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, size * .18); ctx.stroke();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 4); ctx.restore();
};
// etiqueta que sigue a un objeto 3D
E.tag = (t, t0, s, v3, { col = '#ffffff', size = 64, dy = 0, tOut = 1e9, glow = 0 } = {}) => { const k = eBack(P(t, t0, t0 + .3)) * (1 - P(t, tOut, tOut + .2)); if (k <= 0) return; const [x, y] = E.proj(v3); text(s, x, y + dy, size, col, { weight: 900, scale: k, stroke: 12, glow }); };
E.flash = (t, t0, a = .35, d = .22) => { const f = 1 - (t - t0) / d; if (t >= t0 && f > 0) { ctx.fillStyle = `rgba(255,245,210,${a * f})`; ctx.fillRect(0, 0, RW, RH); } };
E.dim = (k, a = .45) => { if (k > 0) { ctx.fillStyle = `rgba(6,8,24,${a * k})`; ctx.fillRect(0, 0, RW, RH); } };

// ---------- fotograma ----------
let SCRIPT = null; E.start = s => { SCRIPT = s; window.ready = true; frame(s.preview ?? 1); };
const acc = document.createElement('canvas'); acc.width = RW; acc.height = RH; const actx = acc.getContext('2d');
let DOF = null, SUBS = 3, FPSO = 30;
function render3D(t, sub = 0) { // sub: subfotograma (la profundidad del desenfoque se calcula solo en el primero)
  scene.traverse(o => { if (o.userData.auto) o.visible = false; });
  for (const c of Object.values(CUTS)) c.mesh.visible = false;
  cameraAt(t); SCRIPT.update(t);
  if (SALON2 || SETS2) for (const n of ['salon', 'oficina', 'estudio']) E[n].visible = n === curSet; // no pintar ni iluminar los decorados que no se ven
  for (const c of Object.values(CUTS)) if (c.mesh.visible) c.mesh.rotation.y = Math.atan2(camera.position.x - c.mesh.position.x, camera.position.z - c.mesh.position.z) * .85;
  for (const c of CARDS) if (c.billboard && c.mesh.visible) c.mesh.quaternion.copy(camera.quaternion);
  renderer.render(scene, camera);
  const blur = curSet === 'salon' ? SALON2 && [1, 3.4] : SETS2 && { oficina: [2.3, 3.5, 1.6], estudio: [4, 9] }[curSet]; // desenfoque: desde y hasta qué distancia por detrás del centro
  if (blur) { DOF = DOF || makeDof(renderer, scene, camera, RW, RH); DOF(camera.position.z + blur[0], camera.position.z + blur[1], blur[2], !sub); }
}
function frame(t) {
  actx.clearRect(0, 0, RW, RH);
  for (let k = 0; k < SUBS; k++) { render3D(clamp(t + ((k + .5) / SUBS - .5) * .5 / FPSO, 0, VDUR), k); actx.globalAlpha = 1 / (k + 1); actx.drawImage(renderer.domElement, 0, 0); }
  actx.globalAlpha = 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, RW, RH); ctx.drawImage(acc, 0, 0);
  vignette();
  if (SCRIPT.overlay) { ctx.save(); SCRIPT.overlay(t); ctx.restore(); }
  subtitles(t);
  // E.legalTop: aviso arriba (la interfaz de TikTok tapa la parte baja); los vídeos anteriores lo llevan abajo
  const up = !!E.legalTop;
  text('@adultoenapuros', 540, up ? 176 : 1782, 34, up ? 'rgba(255,255,255,.8)' : 'rgba(255,255,255,0.55)', { weight: 700, stroke: up ? 6 : 0 });
  text('Contenido educativo. No es asesoramiento financiero.', 540, up ? 222 : 1826, up ? 30 : 27, up ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,0.65)', { weight: 600, stroke: up ? 6 : 0 });
}
E.frame = frame; E.voice = VOICE;
window.showAt = t => { frame(t); return 'ok'; };
window.sheet = async (times, name, cols = 6) => { await VOICE; const cw = 360, ch = 640, sc = document.createElement('canvas'); sc.width = cw * cols; sc.height = ch * Math.ceil(times.length / cols); const s = sc.getContext('2d'); times.forEach((t, i) => { frame(t); s.drawImage(out, (i % cols) * cw, Math.floor(i / cols) * ch, cw, ch); s.fillStyle = '#ff0'; s.font = 'bold 30px sans-serif'; s.fillText(t.toFixed(1) + 's', (i % cols) * cw + 10, Math.floor(i / cols) * ch + 36); }); const b = await new Promise(r => sc.toBlob(r, 'image/jpeg', .82)); await fetch('/frames-demo/' + name, { method: 'PUT', body: b }); return b.size; };
window.renderRange = async (id, a, b, fps = 30) => { await VOICE; FPSO = fps; const st = document.getElementById('st'); const N = Math.ceil(VDUR * fps); b = Math.min(b, N); for (let i = a; i < b; i++) { frame(i / fps); const bl = await new Promise(r => out.toBlob(r, 'image/jpeg', .92)); await fetch(`/frames-demo/${id}/f${String(i).padStart(4, '0')}.jpg`, { method: 'PUT', body: bl }); st.textContent = `${i + 1}/${N}`; } return `${b}/${N}`; };
window.renderAll = id => { window._job = window.renderRange(id, 0, 1e9).then(r => (document.getElementById('st').textContent = 'HECHO ' + r)); return 'started'; };
window.sfxList = () => JSON.stringify(E.sfx);
