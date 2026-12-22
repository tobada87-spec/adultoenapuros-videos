// Oficina y estudio mejorados (fijos desde el 22/12/2026; ?sets=viejo para los anteriores). Respetan los sitios que usan los guiones: mesa, silla de detrás y carteles de la pared.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { canvasTex, rnd } from './salon2.js';

const O = [0, 0, 0];
let ENV = null;
const kit = (g, { mk, renderer }) => {
  if (!ENV) { const pm = new THREE.PMREMGenerator(renderer); ENV = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); }
  const M = (color, roughness = .8, x = {}) => new THREE.MeshStandardMaterial({ color, roughness, envMap: ENV, envMapIntensity: .22, ...x });
  const add = (geo, m, p, r = O, par = g) => mk(geo, m, p, r, par), flat = o => { o.castShadow = false; return o; };
  const blob = canvasTex(256, 256, x => { const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(6,6,16,1)'); gr.addColorStop(.55, 'rgba(6,6,16,.6)'); gr.addColorStop(1, 'rgba(6,6,16,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); });
  let n = 0; const contact = (x, z, w, d, a = .6) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blob, transparent: true, opacity: a, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set(x, .012, z); o.renderOrder = -10 + n++ * .01; g.add(o); };
  return { M, add, flat, contact };
};

// ================= OFICINA =================
export function buildOficina(g, h) {
  const { rbox } = h, { M, add, flat, contact } = kit(g, h);
  // moqueta en losetas
  const carpet = canvasTex(1024, 1024, x => { const r = rnd(13); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#48566e' : '#414e66'; x.fillRect(i * 256, j * 256, 256, 256); } for (let i = 0; i < 60000; i++) { x.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,20'},.07)`; x.fillRect(r() * 1024, r() * 1024, 2, 4); } x.strokeStyle = 'rgba(10,14,30,.5)'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.strokeRect(i * 256, -4, 0, 1040); x.strokeRect(-4, i * 256, 1040, 0); } }, { rep: [4, 4] });
  flat(add(new THREE.PlaneGeometry(16, 16), M('#ffffff', 1, { map: carpet, envMapIntensity: .06 }), O, [-Math.PI / 2, 0, 0]));
  // paredes
  const plaster = (a, b, s) => canvasTex(1024, 576, (x, w, hh) => { const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, w, hh); const r = rnd(s); for (let i = 0; i < 2200; i++) { x.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,20'},${r() * .02})`; x.beginPath(); x.ellipse(r() * w, r() * hh, 8 + r() * 34, 3 + r() * 10, r() * 3, 0, 7); x.fill(); } });
  const wall = (m, p, ry) => flat(add(new THREE.PlaneGeometry(16, 9), m, p, [0, ry, 0]));
  wall(M('#ffffff', .95, { map: plaster('#1d3444', '#4c7a8a', 3), envMapIntensity: .1 }), [0, 4.5, -3.6], 0);
  const sm = M('#ffffff', .95, { map: plaster('#172a38', '#3b6172', 5), envMapIntensity: .1 }); wall(sm, [-4.6, 4.5, 2], Math.PI / 2); wall(sm, [4.6, 4.5, 2], -Math.PI / 2);
  // friso de madera con listones
  const wood = (c1, c2, s) => canvasTex(512, 256, (x, w, hh) => { x.fillStyle = c1; x.fillRect(0, 0, w, hh); const r = rnd(s); for (let i = 0; i < 90; i++) { const y = r() * hh; x.strokeStyle = c2; x.globalAlpha = .08 + r() * .22; x.lineWidth = .6 + r() * 2; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * .3, y + (r() - .5) * 18, w * .7, y + (r() - .5) * 18, w, y); x.stroke(); } });
  const oak = wood('#b9793f', '#6b3b18', 5), dark = wood('#7d4c2a', '#3a1f10', 8);
  const mOak = M('#ffffff', .5, { map: oak }), mDark = M('#ffffff', .55, { map: dark });
  add(new THREE.BoxGeometry(9.2, 1.3, .03), M('#4a2d1b', .8), [0, .65, -3.585]);
  for (let i = 0; i < 46; i++) add(rbox(.13, 1.3, .06, .015), mDark, [-4.5 + i * .2, .65, -3.55]);
  add(rbox(9.2, .08, .12, .02), mOak, [0, 1.33, -3.54]);
  contact(0, -1.3, 4.9, 2.5, .8); contact(2.05, -3.2, 2.5, 1.2, .7); contact(-1.9, -3.1, 2.0, 1.4, .7); contact(-3.1, -2.8, 1.4, 1.3, .7); contact(0, -3.6, 11, 1.3, .5);

  // ventana al atardecer con persiana a medio bajar (a la izquierda: deja libres los sitios de los carteles)
  const view = canvasTex(640, 720, (x, w, hh) => { const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#6fb1e6'); gr.addColorStop(.6, '#cfe4f2'); gr.addColorStop(1, '#ffe2bd'); x.fillStyle = gr; x.fillRect(0, 0, w, hh); const r = rnd(17);
    x.fillStyle = 'rgba(255,255,255,.75)'; for (const [cx, cy, s] of [[150, 250, 1], [470, 190, .8]]) for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(cx + (i - 2.5) * 34 * s, cy + Math.sin(i * 1.3) * 10, 44 * s, 24 * s, 0, 0, 7); x.fill(); }
    for (const [c, b, wc] of [['#8fb0c8', .5, 'rgba(255,255,255,.35)'], ['#5f86a4', .66, 'rgba(255,240,200,.6)']]) { let px = -10; while (px < w) { const bw = 70 + r() * 70, top = hh * (b + r() * .15); x.fillStyle = c; x.fillRect(px, top, bw, hh); x.fillStyle = wc; for (let yy = top + 16; yy < hh; yy += 28) for (let xx = px + 10; xx < px + bw - 14; xx += 22) if (r() < .7) x.fillRect(xx, yy, 11, 15); px += bw + 4; } } });
  const wx = -1.82, wy = 2.72, ww = 1.5, wh = 1.75, white = M('#e8ecef', .45);
  const vm = new THREE.MeshBasicMaterial({ map: view, color: '#c9d2da' }); flat(add(new THREE.PlaneGeometry(ww, wh), vm, [wx, wy, -3.575]));
  for (const s of [-1, 1]) { add(rbox(.09, wh + .18, .12, .02), white, [wx + s * ww / 2, wy, -3.54]); add(rbox(ww + .18, .09, .12, .02), white, [wx, wy + s * wh / 2, -3.54]); }
  add(rbox(.05, wh, .06, .015), white, [wx, wy, -3.55]); add(rbox(ww + .3, .07, .16, .02), white, [wx, wy - wh / 2 - .07, -3.5]);
  add(rbox(ww + .12, .1, .12, .02), white, [wx, wy + wh / 2 + .02, -3.46]); for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(ww + .04, .012, .085), M('#f1f3f5', .5), [wx, wy + wh / 2 - .08 - i * .085, -3.45], [.75, 0, 0]);
  for (const s of [-.55, .55]) add(new THREE.CylinderGeometry(.006, .006, .8, 6), white, [wx + s, wy + wh / 2 - .4, -3.4]);

  // archivador bajo con impresora
  const steel = M('#8793a8', .45, { metalness: .35, envMapIntensity: .5 });
  add(rbox(1.3, 1.0, .72, .04), steel, [-1.9, .52, -3.05]); for (const s of [-1, 1]) for (const y of [.29, .76]) { add(rbox(.58, .42, .03, .015), M('#98a4b8', .45, { metalness: .3, envMapIntensity: .5 }), [-1.9 + s * .315, y, -2.68]); add(rbox(.22, .035, .04, .015), M('#e9ecef', .3), [-1.9 + s * .315, y + .1, -2.65]); }
  add(rbox(.8, .34, .5, .06), M('#e6e9ee', .5), [-1.9, 1.2, -3.05]); add(rbox(.6, .03, .3, .01), M('#2b3040', .5), [-1.9, 1.22, -2.78]); add(new THREE.BoxGeometry(.42, .012, .3), M('#ffffff', .9), [-1.9, 1.245, -2.74]);

  // estantería con carpetas
  const sx = 2.05, shW = 1.6, D = -3.32;
  add(rbox(shW, 2.6, .04, .01), mDark, [sx, 1.3, -3.52]); for (const s of [-1, 1]) add(rbox(.06, 2.6, .5, .015), mOak, [sx + s * shW / 2, 1.3, D]); for (let i = 0; i < 5; i++) add(rbox(shW, .055, .5, .015), mOak, [sx, .06 + i * .63, D]);
  const r = rnd(29), cols = ['#e8590c', '#1c7ed6', '#f2b632', '#2f9e74', '#c2414b', '#dfe4ea', '#6c5fc7'];
  for (let i = 0; i < 4; i++) { let x = sx - shW / 2 + .09; const y0 = .09 + i * .63, end = sx + shW / 2 - .08 - (i === 1 ? .5 : i === 3 ? .42 : .1);
    while (x < end) { const w = .085 + r() * .05, hh = .4 + r() * .1; const c = cols[r() * cols.length | 0]; add(rbox(w, hh, .34, .012), M(c, .65), [x + w / 2, y0 + hh / 2, D + .03]); add(new THREE.PlaneGeometry(w * .6, .13), M('#f8f9fa', .9), [x + w / 2, y0 + hh * .68, D + .202]).castShadow = false; x += w + .008; } }
  add(rbox(.4, .28, .34, .03), M('#c99a66', .85), [2.55, .86, D + .03]); add(new THREE.CylinderGeometry(.1, .08, .16, 24), M('#d8724a', .8), [2.6, 2.06, D + .04]); for (let i = 0; i < 9; i++) { const a = i * 2.4; add(new THREE.SphereGeometry(.075, 12, 10), M(i % 2 ? '#37b24d' : '#2b8a4e', .7), [2.6 + Math.cos(a) * .08, 2.18 + (i % 3) * .05, D + .04 + Math.sin(a) * .08]); }

  // reloj
  const face = canvasTex(256, 256, x => { x.fillStyle = '#f8f5ec'; x.fillRect(0, 0, 256, 256); x.translate(128, 128); x.fillStyle = '#27324a'; for (let i = 0; i < 12; i++) { x.save(); x.rotate(i / 12 * 6.2832); x.fillRect(-4, -108, 8, i % 3 ? 14 : 26); x.restore(); } x.lineCap = 'round'; x.strokeStyle = '#27324a'; x.lineWidth = 11; x.beginPath(); x.moveTo(0, 0); x.lineTo(-44, -36); x.stroke(); x.lineWidth = 7; x.beginPath(); x.moveTo(0, 0); x.lineTo(52, -66); x.stroke(); x.fillStyle = '#ff6b6b'; x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fill(); });
  add(new THREE.CylinderGeometry(.3, .3, .07, 48), M('#27324a', .4), [2.3, 3.35, -3.56], [Math.PI / 2, 0, 0]); flat(add(new THREE.CircleGeometry(.265, 48), M('#ffffff', .6, { map: face }), [2.3, 3.35, -3.52]));

  // mesa (mismas medidas que la anterior)
  add(rbox(3.5, .1, 1.35, .035), mOak, [0, 1.16, -1.3]); add(rbox(3.2, .98, .06, .02), mDark, [0, .62, -.72]);
  for (let i = -1; i <= 1; i++) add(rbox(.96, .74, .035, .02), mOak, [i * 1.03, .62, -.685]);
  for (const s of [-1, 1]) add(rbox(.12, 1.11, 1.22, .03), mOak, [s * 1.62, .555, -1.3]); add(rbox(3.3, .07, .1, .02), M('#2b2f3d', .5), [0, .05, -.72]);
  // silla de detrás (respaldo), monitor de espaldas, papeles, taza, bolis y flexo
  add(rbox(.95, 1.15, .16, .1), M('#2b3350', .7), [0, 1.75, -2.45]);
  const blk = M('#232838', .4, { envMapIntensity: .5 }); add(rbox(.98, .6, .05, .03), blk, [-.98, 1.68, -1.45], [-.06, .3, 0]); add(rbox(.34, .24, .06, .03), M('#30374b', .5), [-.97, 1.66, -1.415], [-.06, .3, 0]); add(rbox(.09, .34, .05, .02), blk, [-.98, 1.36, -1.48]); add(rbox(.4, .025, .26, .012), blk, [-.98, 1.222, -1.46], [0, .3, 0]);
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(.5, .022, .68), M(i % 2 ? '#fbfbf8' : '#e4e7ec', .95), [1.05, 1.222 + i * .0235, -1.25], [0, (i * 37 % 7 - 3) * .025, 0]);
  add(new THREE.CylinderGeometry(.08, .068, .18, 28), M('#ff6b6b', .35), [.4, 1.3, -.98]); add(new THREE.TorusGeometry(.05, .014, 8, 22), M('#ff6b6b', .35), [.49, 1.3, -.98]);
  add(new THREE.CylinderGeometry(.07, .07, .17, 24), M('#2f9e74', .5), [-.38, 1.295, -1.02]); ['#f2b632', '#1c7ed6', '#e03131'].forEach((c, i) => add(new THREE.CylinderGeometry(.012, .012, .3, 8), M(c, .5), [-.38 + (i - 1) * .03, 1.42, -1.02], [(i - 1) * .1, 0, (1 - i) * .16]));
  const brass = M('#c79a55', .3, { metalness: .75, envMapIntensity: .9 }); add(new THREE.CylinderGeometry(.12, .14, .03, 28), brass, [1.5, 1.225, -1.6]); add(new THREE.CylinderGeometry(.013, .013, .55, 10), brass, [1.5, 1.5, -1.6]); add(new THREE.CylinderGeometry(.1, .2, .16, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#1f7a5c', emissive: '#2f9e74', emissiveIntensity: .35, side: THREE.DoubleSide, roughness: .4 }), [1.5, 1.82, -1.6]);

  // planta alta
  add(new THREE.CylinderGeometry(.3, .23, .52, 36), M('#e6e0d4', .7), [-3.1, .26, -2.8]); const pg = (() => { const q = new THREE.PlaneGeometry(1, 1, 6, 12), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + .5, u = p.getX(i) * 2, w = Math.pow(Math.sin(Math.PI * Math.min(1, v * .93 + .07)), .8) * .17; p.setXYZ(i, u * w, v, -v * v * .4 + Math.abs(u) * w * .4); } q.computeVertexNormals(); return q; })();
  for (let i = 0; i < 18; i++) { const k = i / 18, o = new THREE.Group(); o.position.set(-3.1, .55 + k * 1.3, -2.8); o.rotation.y = i * 2.4; g.add(o); add(pg, M(['#2f9e55', '#37b24d', '#268a5a'][i % 3], .5, { side: THREE.DoubleSide }), O, [-(1.0 - k * .75), Math.PI, 0], o).scale.setScalar(.85); }
  const l = new THREE.PointLight('#ffe3bd', 9, 9, 1.5); l.position.set(.6, 4.3, -1.9); g.add(l);
}

// ================= ESTUDIO =================
export function buildEstudio(g, h) {
  const { M, add, flat } = kit(g, h);
  // suelo pulido: charco de luz, juntas finas y aro luminoso
  const floor = canvasTex(2048, 2048, x => { const c = 1024, gr = x.createRadialGradient(c, c, 20, c, c, c); gr.addColorStop(0, '#3a469c'); gr.addColorStop(.12, '#2c3680'); gr.addColorStop(.3, '#1a2156'); gr.addColorStop(.6, '#10153c'); gr.addColorStop(1, '#0b0e2a'); x.fillStyle = gr; x.fillRect(0, 0, 2048, 2048);
    x.strokeStyle = 'rgba(150,165,255,.2)'; x.lineWidth = 3; for (const r of [150, 520, 760]) { x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); } for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832; x.beginPath(); x.moveTo(c + Math.cos(a) * 520, c + Math.sin(a) * 520); x.lineTo(c + Math.cos(a) * 1010, c + Math.sin(a) * 1010); x.stroke(); }
    const r = rnd(4); for (let i = 0; i < 40000; i++) { x.fillStyle = `rgba(${r() < .5 ? '190,200,255' : '0,0,20'},.035)`; x.fillRect(r() * 2048, r() * 2048, 3, 3); } });
  flat(add(new THREE.CircleGeometry(14, 96), M('#ffffff', .5, { map: floor, envMapIntensity: .12 }), O, [-Math.PI / 2, 0, 0]));
  const glowT = canvasTex(256, 256, x => { const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.38)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); });
  const lum = (c, o, x = {}) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, ...x });
  const put = (geo, m, p, r = O) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.rotation.set(...r); g.add(o); return o; };
  put(new THREE.RingGeometry(5.16, 5.22, 128, 1, .1, Math.PI - .2), lum('#8fa0ff', .75), [0, .008, 0], [-Math.PI / 2, 0, 0]); put(new THREE.RingGeometry(4.85, 5.55, 128, 1, .1, Math.PI - .2), lum('#5b6cff', .13), [0, .007, 0], [-Math.PI / 2, 0, 0]);

  // ciclorama con paneles y tiras de luz que se apagan hacia arriba (arriba van los subtítulos)
  const back = canvasTex(8, 512, x => { const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#080a1d'); gr.addColorStop(.55, '#121742'); gr.addColorStop(1, '#2b3580'); x.fillStyle = gr; x.fillRect(0, 0, 8, 512); });
  flat(add(new THREE.CylinderGeometry(13.6, 13.6, 16, 96, 1, true, Math.PI * .5, Math.PI), new THREE.MeshStandardMaterial({ map: back, side: THREE.BackSide, roughness: 1 }), [0, 8, 0])).receiveShadow = false;
  const fade = canvasTex(8, 256, x => { const gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#000'); gr.addColorStop(.45, '#333'); gr.addColorStop(1, '#fff'); x.fillStyle = gr; x.fillRect(0, 0, 8, 256); });
  const pm = M('#28317a', .6, { envMapIntensity: .3 }), R = 11, N = 13;
  for (let i = 0; i < N; i++) { const a = (i - (N - 1) / 2) * .115, x = Math.sin(a) * R, z = -Math.cos(a) * R, H = 5.2 + Math.abs(i - 6) * .32; const p = add(h.rbox(1.08, H, .22, .06), pm, [x, H / 2, z], [0, -a, 0]); p.castShadow = false;
    const b = a + .0575; put(new THREE.PlaneGeometry(.07, 5.6), lum(i % 2 ? '#8d7bff' : '#5f8bff', .95, { map: fade }), [Math.sin(b) * (R - .1), 2.8, -Math.cos(b) * (R - .1)], [0, -b, 0]); put(new THREE.PlaneGeometry(1.1, 6), lum(i % 2 ? '#6a55ff' : '#3f6bff', .16, { map: glowT }), [Math.sin(b) * (R - .3), 2.0, -Math.cos(b) * (R - .3)], [0, -b, 0]); }
  put(new THREE.PlaneGeometry(13, 7), lum('#6f7cff', .2, { map: glowT }), [0, 1.6, -9.6]); put(new THREE.PlaneGeometry(9, 4.5), lum('#93a0ff', .16, { map: glowT }), [0, .01, -6.5], [-Math.PI / 2, 0, 0]);
  const spot = new THREE.SpotLight('#cdd5ff', 60, 22, .5, .6, 1.2); spot.position.set(0, 9, 4); spot.target.position.set(0, 0, 0); g.add(spot); g.add(spot.target);
}
