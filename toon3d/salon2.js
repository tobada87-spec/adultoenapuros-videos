// Salón (fijo desde el 22/12/2026; ?salon=viejo para el anterior): materiales, luz cálida, objetos y fondo algo desenfocado
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const rnd = seed => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
export function canvasTex(w, h, draw, { srgb = true, rep = null } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t;
}

export function buildSalon(g, { mk, rbox, renderer, sofaCols }) {
  const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  const M = (color, roughness = .8, x = {}) => new THREE.MeshStandardMaterial({ color, roughness, envMap: env, envMapIntensity: .22, ...x });
  const O = [0, 0, 0], add = (geo, m, p, r = O, par = g) => mk(geo, m, p, r, par);
  const flat = o => { o.castShadow = false; return o; };

  // ---- suelo de tablas de madera
  const wood = canvasTex(1024, 1024, (x, w, h) => {
    const r = rnd(11), rows = 8, ph = h / rows;
    for (let i = 0; i < rows; i++) { let px = -r() * 400; while (px < w) {
      const pw = 420 + r() * 260, l = 27 + r() * 9; x.fillStyle = `hsl(${22 + r() * 6},38%,${l}%)`; x.fillRect(px, i * ph, pw, ph);
      for (let k = 0; k < 26; k++) { const yy = i * ph + r() * ph; x.strokeStyle = `hsla(20,45%,${r() < .5 ? 16 : 42}%,${.08 + r() * .14})`; x.lineWidth = .6 + r() * 1.8; x.beginPath(); x.moveTo(px, yy); x.bezierCurveTo(px + pw * .3, yy + (r() - .5) * 14, px + pw * .7, yy + (r() - .5) * 14, px + pw, yy); x.stroke(); }
      x.fillStyle = 'rgba(15,8,8,.6)'; x.fillRect(px, i * ph, 3, ph); px += pw; }
      x.fillStyle = 'rgba(15,8,8,.6)'; x.fillRect(0, i * ph, w, 3); }
  }, { rep: [3, 3] });
  flat(add(new THREE.PlaneGeometry(16, 16), M('#ffffff', .48, { map: wood, envMapIntensity: .3 }), O, [-Math.PI / 2, 0, 0]));

  // ---- paredes con estuco suave, zócalo y panelado
  const plaster = (a, b, seed) => canvasTex(1024, 576, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    const r = rnd(seed); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,20'},${r() * .022})`; x.beginPath(); x.ellipse(r() * w, r() * h, 8 + r() * 34, 3 + r() * 10, r() * 3, 0, 7); x.fill(); }
  });
  const wall = (m, p, ry) => flat(add(new THREE.PlaneGeometry(16, 9), m, p, [0, ry, 0]));
  wall(M('#ffffff', .95, { map: plaster('#1b2350', '#43529c', 3), envMapIntensity: .1 }), [0, 4.5, -3.6], 0);
  const side = M('#ffffff', .95, { map: plaster('#141a40', '#333f80', 5), envMapIntensity: .1 });
  wall(side, [-4.6, 4.5, 2], Math.PI / 2); wall(side, [4.6, 4.5, 2], -Math.PI / 2);
  const trim2 = M('#4152a3', .6);
  add(rbox(9.2, .26, .09, .03), trim2, [0, .13, -3.55]); add(rbox(9.2, .09, .1, .03), trim2, [0, 1.78, -3.55]);
  for (let i = 0; i < 6; i++) { const x = -3.75 + i * 1.5; for (const y of [.45, 1.58]) add(rbox(1.2, .045, .04, .015), trim2, [x, y, -3.57]); for (const s of [-1, 1]) add(rbox(.045, 1.17, .04, .015), trim2, [x + s * .58, 1.015, -3.57]); }

  // ---- sombras de contacto (manchas suaves en el suelo y la pared)
  const blob = canvasTex(256, 256, (x) => { const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(8,4,16,1)'); gr.addColorStop(.55, 'rgba(8,4,16,.6)'); gr.addColorStop(1, 'rgba(8,4,16,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); });
  let ord = 1; const contact = (x, z, w, d, a = .6, y = .012) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blob, transparent: true, opacity: a, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); o.renderOrder = -10 + ord++ * .01; g.add(o); };
  contact(-.6, -2.6, 5.2, 2.3, .85); contact(2.45, -2.75, 1.3, 1.1); contact(-3.15, -2.85, 1.6, 1.4, .75); contact(1.78, -2.5, 1.3, 1.1, .6); contact(0, -3.6, 11, 1.5, .55);

  // ---- alfombra tejida
  const rug = canvasTex(1024, 1024, (x) => {
    const c = 512, ring = (r, col) => { x.fillStyle = col; x.beginPath(); x.arc(c, c, r, 0, 7); x.fill(); };
    ring(512, '#efe3cc'); ring(484, '#1d7f6e'); ring(424, '#efe3cc'); ring(410, '#25977f'); ring(286, '#1d7f6e'); ring(272, '#efe3cc'); ring(260, '#25977f');
    x.fillStyle = '#efe3cc'; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; x.save(); x.translate(c + Math.cos(a) * 348, c + Math.sin(a) * 348); x.rotate(a + Math.PI / 4); x.fillRect(-13, -13, 26, 26); x.restore(); }
    const r = rnd(7); for (let i = 0; i < 26000; i++) { x.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,20,20'},.07)`; x.fillRect(r() * 1024, r() * 1024, 2, 5); }
  });
  flat(add(new THREE.CylinderGeometry(2.45, 2.45, .035, 72), [M('#e4d7bd', 1), M('#ffffff', 1, { map: rug, envMapIntensity: .08 }), M('#e4d7bd', 1)], [.1, .02, .2]));

  // ---- sofá con cojines, vivos y patas
  const weave = canvasTex(256, 256, (x) => { x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256); const r = rnd(9); for (let i = 0; i < 256; i += 4) for (let j = 0; j < 256; j += 4) { const v = ((i + j) / 4 % 2 ? 150 : 100) + r() * 40; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i, j, 4, 4); } }, { srgb: false, rep: [4, 3] });
  const cloth = c => M(c, .96, { bumpMap: weave, bumpScale: .9, envMapIntensity: .12 }), [cs, cb, ca, c1, c2] = sofaCols;
  const sofa = new THREE.Group(); sofa.position.set(-.6, 0, -2.75); g.add(sofa); const S = (geo, m, p, r = O) => add(geo, m, p, r, sofa);
  S(rbox(3.9, .36, 1.1, .12), cloth(ca), [0, .4, 0]); S(rbox(3.8, .95, .34, .16), cloth(ca), [0, 1.0, -.42]);
  for (const i of [-1, 0, 1]) { S(rbox(1.13, .32, 1.02, .14), cloth(cs), [i * 1.14, .7, .07]); S(rbox(1.12, .72, .34, .16), cloth(cb), [i * 1.14, 1.2, -.24], [-.14, 0, 0]); }
  for (const s of [-1, 1]) { S(rbox(.38, .66, 1.16, .17), cloth(ca), [s * 1.89, .66, .02]); const ro = S(new THREE.CapsuleGeometry(.2, .78, 8, 20), cloth(ca), [s * 1.89, .98, .02], [Math.PI / 2, 0, 0]); ro.castShadow = true; for (const z of [-.42, .45]) S(new THREE.CylinderGeometry(.055, .035, .24, 14), M('#7a4a26', .5), [s * 1.75, .12, z]); }
  S(rbox(.7, .62, .24, .12), cloth(c1), [-1.28, 1.16, .1], [-.28, .22, .14]); S(rbox(.64, .56, .22, .11), cloth(c2), [1.3, 1.13, .1], [-.28, -.25, -.12]);
  // manta sobre el brazo
  const thr = canvasTex(128, 256, (x) => { x.fillStyle = '#20c997'; x.fillRect(0, 0, 128, 256); x.fillStyle = '#f3ead7'; for (const y of [18, 34, 206, 222]) x.fillRect(0, y, 128, 8); });
  S(rbox(.47, .56, .52, .12), M('#ffffff', 1, { map: thr, bumpMap: weave, bumpScale: .8, envMapIntensity: .1 }), [1.9, .94, .2]);

  // ---- lámpara de pie
  const metal = M('#c79a55', .3, { metalness: .75, envMapIntensity: .9 });
  add(new THREE.CylinderGeometry(.27, .3, .05, 40), metal, [2.45, .035, -2.8]); add(new THREE.CylinderGeometry(.024, .024, 3.0, 14), metal, [2.45, 1.5, -2.8]);
  const shadeT = canvasTex(8, 256, (x) => { const gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#d98c3c'); gr.addColorStop(.55, '#ffdf9e'); gr.addColorStop(1, '#ffc46b'); x.fillStyle = gr; x.fillRect(0, 0, 8, 256); });
  flat(add(new THREE.CylinderGeometry(.3, .47, .56, 48, 1, true), new THREE.MeshStandardMaterial({ color: '#4a3218', emissive: '#ffffff', emissiveMap: shadeT, emissiveIntensity: .95, roughness: .9, side: THREE.DoubleSide }), [2.45, 3.1, -2.8]));
  const L = (c, i, d, dec, p) => { const l = new THREE.PointLight(c, i, d, dec); l.position.set(...p); g.add(l); };
  L('#ffc27a', 17, 9, 1.6, [2.45, 3.05, -2.7]); L('#ffb066', 3.5, 6, 1.7, [-2.9, 3.6, -1.6]);
  const halo = canvasTex(256, 256, (x) => { const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,196,110,.55)'); gr.addColorStop(.4, 'rgba(255,170,80,.18)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); });
  const hm = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); hm.position.set(2.45, 3.05, -3.4); g.add(hm);

  // ---- mesita con libros y taza
  const walnut = M('#8a5630', .5);
  add(new THREE.CylinderGeometry(.4, .4, .05, 44), walnut, [1.78, .84, -2.5]); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5; add(new THREE.CylinderGeometry(.026, .02, .84, 12), walnut, [1.78 + Math.cos(a) * .25, .42, -2.5 + Math.sin(a) * .25], [Math.sin(a) * .14, 0, -Math.cos(a) * .14]); }
  [['#e8590c', .5], ['#1c7ed6', .44], ['#f8f0dc', .38]].forEach(([c, w], i) => add(rbox(w, .075, .32, .015), M(c, .7), [1.72, .905 + i * .078, -2.52], [0, .2 - i * .22, 0]));
  add(new THREE.CylinderGeometry(.07, .06, .14, 24), M('#f8f9fa', .35), [2.02, .935, -2.34]); add(new THREE.TorusGeometry(.045, .013, 8, 20), M('#f8f9fa', .35), [2.1, .935, -2.34]);

  // ---- planta de hojas grandes
  const pot = new THREE.LatheGeometry([[0, 0], [.24, 0], [.33, .5], [.36, .52], [.36, .58], [.31, .58], [.3, .5], [0, .5]].map(p => new THREE.Vector2(...p)), 40);
  add(pot, M('#d8724a', .8, { side: THREE.DoubleSide }), [-2.98, 0, -2.85]); 
  const leafG = (() => { const q = new THREE.PlaneGeometry(1, 1, 8, 14), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + .5, u = p.getX(i) * 2, w = Math.pow(Math.sin(Math.PI * Math.min(1, v * .93 + .07)), .8) * .2; p.setXYZ(i, u * w, v, -v * v * .42 + Math.abs(u) * w * .45); } q.computeVertexNormals(); return q; })();
  const leafT = canvasTex(128, 256, (x) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 128, 256); x.strokeStyle = 'rgba(220,255,190,1)'; x.fillStyle = 'rgba(0,40,10,.12)'; x.fillRect(0, 0, 64, 256); x.strokeStyle = 'rgba(0,50,20,.35)'; x.lineWidth = 4; x.beginPath(); x.moveTo(64, 0); x.lineTo(64, 256); x.stroke(); x.lineWidth = 1.5; for (let y = 20; y < 256; y += 24) for (const s of [-1, 1]) { x.beginPath(); x.moveTo(64, y); x.lineTo(64 + s * 60, y - 34); x.stroke(); } });
  const r = rnd(21), greens = ['#2f9e55', '#37b24d', '#268a5a', '#52b85a'];
  for (let i = 0; i < 20; i++) { const a = i * 2.4, k = i / 20, h = .55 + k * 1.5, o = new THREE.Group(); o.position.set(-2.98 + Math.cos(a) * .06, h, -2.85 + Math.sin(a) * .06); o.rotation.order = 'YXZ'; o.rotation.y = a; o.rotation.x = 0; g.add(o);
    const lf = add(leafG, M(greens[i % 4], .5, { map: leafT, side: THREE.DoubleSide, envMapIntensity: .3 }), [0, 0, 0], [-(1.05 - k * .8), Math.PI, 0], o); lf.scale.setScalar(.8 + r() * .35); }
  for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(.02, .03, 1.7, 8), M('#5c7a3a', .8), [-2.98 + (i - 1) * .04, 1.3, -2.85], [0, 0, (i - 1) * .05]);

  // ---- cuadros (dibujos propios, abstractos)
  const art = (w, h, fn) => canvasTex(Math.round(w * 400), Math.round(h * 400), fn);
  const frame = (x, y, w, h, col, fn) => { add(rbox(w + .14, h + .14, .07, .02), M(col, .5), [x, y, -3.55]); flat(add(new THREE.PlaneGeometry(w + .02, h + .02), M('#f6efe0', .9), [x, y, -3.512])); flat(add(new THREE.PlaneGeometry(w - .14, h - .14), M('#ffffff', .8, { map: art(w - .14, h - .14, fn) }), [x, y, -3.508])); };
  frame(-1.55, 3.2, 1.2, 1.5, '#b98348', (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffcf87'); gr.addColorStop(1, '#ff8a6b'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#fff3d1'; x.beginPath(); x.arc(w * .64, h * .36, w * .17, 0, 7); x.fill(); [['#d8596a', .56, 40], ['#8e4a86', .68, 30], ['#3f3b78', .82, 22]].forEach(([c, y, a], i) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let k = 0; k <= w; k += 6) x.lineTo(k, h * y + Math.sin(k / w * 5 + i * 1.9) * a); x.lineTo(w, h); x.fill(); }); });
  frame(-.4, 3.62, .72, .66, '#f1ead9', (x, w, h) => { x.fillStyle = '#20877a'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd43b'; x.beginPath(); x.arc(w * .5, h, w * .36, Math.PI, 0); x.fill(); x.strokeStyle = '#f6efe0'; x.lineWidth = 9; for (const k of [.46, .58]) { x.beginPath(); x.arc(w * .5, h, w * k, Math.PI, 0); x.stroke(); } });
  frame(-.4, 2.74, .72, .72, '#3a2a22', (x, w, h) => { x.fillStyle = '#f7dcc4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2f7d5b'; x.lineWidth = 7; x.beginPath(); x.moveTo(w * .5, h); x.quadraticCurveTo(w * .45, h * .5, w * .55, h * .14); x.stroke(); x.fillStyle = '#2f7d5b'; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { x.beginPath(); x.ellipse(w * .5 + s * w * .17, h * (.25 + i * .18), w * .15, h * .055, s * -.5, 0, 7); x.fill(); } });

  // ---- ventana con ciudad de noche y cortinas
  const city = canvasTex(640, 860, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#101a4a'); gr.addColorStop(.6, '#3c4796'); gr.addColorStop(1, '#9a6aa0'); x.fillStyle = gr; x.fillRect(0, 0, w, h); const q = rnd(31);
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,255,255,${.25 + q() * .6})`; x.beginPath(); x.arc(q() * w, q() * h * .5, .8 + q() * 1.8, 0, 7); x.fill(); }
    x.fillStyle = '#fff4d0'; x.shadowColor = '#fff0c0'; x.shadowBlur = 50; x.beginPath(); x.arc(w * .3, h * .2, 44, 0, 7); x.fill(); x.shadowBlur = 0;
    for (const [c, b, a] of [['#2c3478', .5, .35], ['#171c48', .64, .75]]) { let px = -10; while (px < w) { const bw = 60 + q() * 70, top = h * (b + q() * .16); x.fillStyle = c; x.fillRect(px, top, bw, h); for (let yy = top + 16; yy < h; yy += 26) for (let xx = px + 10; xx < px + bw - 12; xx += 20) if (q() < .42) { x.fillStyle = `rgba(255,${190 + q() * 40 | 0},110,${a})`; x.fillRect(xx, yy, 9, 13); } px += bw + 3; } }
  });
  const wx = 1.42, wy = 3.3, ww = 1.36, wh = 1.84, white = M('#e9e4da', .5);
  flat(add(new THREE.PlaneGeometry(ww, wh), new THREE.MeshBasicMaterial({ map: city }), [wx, wy, -3.575]));
  for (const s of [-1, 1]) { add(rbox(.09, wh + .18, .12, .02), white, [wx + s * ww / 2, wy, -3.54]); add(rbox(ww + .18, .09, .12, .02), white, [wx, wy + s * wh / 2, -3.54]); }
  add(rbox(.05, wh, .07, .015), white, [wx, wy, -3.54]); add(rbox(ww, .05, .07, .015), white, [wx, wy + .25, -3.54]); add(rbox(ww + .3, .07, .13, .02), white, [wx, wy - wh / 2 - .07, -3.53]);
  const cur = s => { const q = new THREE.PlaneGeometry(.5, 2.5, 60, 1), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + .25) / .5 * Math.PI * 9) * .045); q.computeVertexNormals(); add(q, M('#e98a6d', .95, { side: THREE.DoubleSide, envMapIntensity: .1 }), [wx + s * (ww / 2 + .16), wy - .02, -3.36]); };
  cur(-1); cur(1); add(new THREE.CylinderGeometry(.025, .025, 2.35, 14), metal, [wx, wy + 1.25, -3.36], [0, 0, Math.PI / 2]); for (const s of [-1, 1]) add(new THREE.SphereGeometry(.055, 18, 14), metal, [wx + s * 1.19, wy + 1.25, -3.36]);
}

// Desenfoque suave solo de lo que queda lejos (detrás de los personajes). Trabaja sobre la imagen ya acabada: no cambia los colores.
export function makeDof(renderer, scene, camera, W, H) {
  const col = new THREE.FramebufferTexture(W, H), rt = new THREE.WebGLRenderTarget(W, H, { depthTexture: new THREE.DepthTexture(W, H) });
  const m = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: { c: { value: col }, d: { value: rt.depthTexture }, n: { value: 0 }, f: { value: 0 }, a: { value: 0 }, b: { value: 0 }, R: { value: 4.5 }, px: { value: new THREE.Vector2(1 / W, 1 / H) } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 u; uniform sampler2D c, d; uniform float n, f, a, b, R; uniform vec2 px;
      float coc(vec2 p){ float z = texture2D(d, p).x; float e = n * f / (f - z * (f - n)); return smoothstep(a, b, e); }
      void main(){ float k = coc(u); vec3 s = texture2D(c, u).rgb; float w = 1.;
        if (k > .01) for (int i = 1; i < 24; i++) { float q = float(i), r = sqrt(q / 24.) * R * k, t = q * 2.39996; vec2 p = u + vec2(cos(t), sin(t)) * r * px; float v = coc(p) > .01 ? 1. : 0.; s += texture2D(c, p).rgb * v; w += v; }
        gl_FragColor = vec4(s / w, 1.); }`,
  });
  const qs = new THREE.Scene(), qc = new THREE.Camera(); const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); quad.frustumCulled = false; qs.add(quad);
  return (near, far, radius = 4.5, newDepth = true) => { // después de renderer.render(scene, camera)
    renderer.copyFramebufferToTexture(col);
    if (newDepth) { const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = au; }
    m.uniforms.n.value = camera.near; m.uniforms.f.value = camera.far; m.uniforms.a.value = near; m.uniforms.b.value = far; m.uniforms.R.value = radius;
    renderer.render(qs, qc);
  };
}
