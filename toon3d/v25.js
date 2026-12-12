// 2,5D: personajes 2D (los de siempre) como recortes dentro de un salón 3D
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const RW = 1080, RH = 1920, DURATION = 5, FPSO = 60, SUBS = 4;
const T_NOTI = .55, T_BOOM = 1.05, T_SUCK = 2.7, T_LAUGH = 3.1, T_TITLE = 3.95;
const out = document.getElementById('c'); // ctx (2D) de las utilidades dibuja aquí

// ---------- renderer 3D ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#0d1030'); scene.fog = new THREE.Fog('#0d1030', 9, 22);
const camera = new THREE.PerspectiveCamera(40, RW / RH, .1, 60);

scene.add(new THREE.HemisphereLight('#aab6ff', '#30264a', .9));
const key = new THREE.DirectionalLight('#fff1dc', 1.9); key.position.set(3, 7, 6); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.camera.left = -7; key.shadow.camera.right = 7; key.shadow.camera.top = 7; key.shadow.camera.bottom = -3; key.shadow.radius = 5; key.shadow.bias = -.0006; scene.add(key);
const rim = new THREE.DirectionalLight('#7d8bff', 1.2); rim.position.set(-4, 4, -5); scene.add(rim);
const lampLight = new THREE.PointLight('#ffcf80', 14, 9, 1.6); lampLight.position.set(2.5, 3.1, -2.6); scene.add(lampLight);
const boomLight = new THREE.PointLight('#ffd04a', 0, 7, 1.5); scene.add(boomLight);

const mat = (c, r = .85, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...extra });
const mk = (geo, m, p, r = [0, 0, 0], parent = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(...p); o.rotation.set(...r); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };

// ---------- salón ----------
function gradTex(a, b) { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
mk(new THREE.PlaneGeometry(16, 16), mat('#262d5c', .95), [0, 0, 0], [-Math.PI / 2, 0, 0]);
for (let i = 0; i < 9; i++) mk(new THREE.BoxGeometry(16, .005, .02), mat('#1d2349'), [0, .003, -3.5 + i * 1.1]); // tablones
mk(new THREE.PlaneGeometry(16, 8), new THREE.MeshStandardMaterial({ map: gradTex('#161c3a', '#3a4790'), roughness: 1 }), [0, 4, -3.6]);
mk(new THREE.PlaneGeometry(16, 8), new THREE.MeshStandardMaterial({ map: gradTex('#11163a', '#2c3672'), roughness: 1 }), [-4.6, 4, 2], [0, Math.PI / 2, 0]);
mk(new THREE.BoxGeometry(16, .18, .08), mat('#1a2046'), [0, .09, -3.55]); // rodapié
mk(new THREE.CylinderGeometry(2.3, 2.3, .03, 64), mat('#1f8f78', .95), [.1, .016, .2]); // alfombra
// sofá
const sofa = new THREE.Group(); sofa.position.set(-.6, 0, -2.75); scene.add(sofa);
mk(new RoundedBoxGeometry(3.6, .55, 1.1, 5, .18), mat('#3c4a80'), [0, .55, 0], [0, 0, 0], sofa);
mk(new RoundedBoxGeometry(3.6, 1.0, .35, 5, .16), mat('#35427a'), [0, 1.1, -.4], [0, 0, 0], sofa);
for (const s of [-1, 1]) mk(new RoundedBoxGeometry(.4, .85, 1.15, 5, .16), mat('#33407a'), [s * 1.85, .7, 0], [0, 0, 0], sofa);
mk(new RoundedBoxGeometry(.75, .6, .22, 5, .1), mat('#ffb02e'), [-1.1, 1.05, -.18], [-.2, .15, .1], sofa);
mk(new RoundedBoxGeometry(.7, .55, .2, 5, .1), mat('#ff6b6b'), [1.15, 1.0, -.2], [-.2, -.2, -.08], sofa);
for (const s of [-1, 1]) mk(new THREE.CylinderGeometry(.05, .04, .3, 12), mat('#1a1d33'), [s * 1.6, .15, .35], [0, 0, 0], sofa);
// lámpara
mk(new THREE.CylinderGeometry(.3, .35, .06, 32), mat('#1c2036'), [2.5, .03, -2.6]);
mk(new THREE.CylinderGeometry(.035, .035, 3.0, 12), mat('#1c2036'), [2.5, 1.5, -2.6]);
mk(new THREE.CylinderGeometry(.32, .5, .55, 32, 1, true), mat('#ffe8a3', .6, { emissive: '#ffcf70', emissiveIntensity: 1.2, side: THREE.DoubleSide }), [2.5, 3.15, -2.6]);
// planta
mk(new THREE.CylinderGeometry(.32, .25, .55, 24), mat('#c9733d'), [-3.4, .28, -2.8]);
for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; mk(new THREE.SphereGeometry(.32, 20, 14), mat('#2f9e44'), [-3.4 + Math.cos(a) * .3, .85 + (i % 3) * .28, -2.8 + Math.sin(a) * .3]).scale.set(1, 1.4, .6); }
// cuadro en la pared
mk(new RoundedBoxGeometry(1.4, 1.0, .06, 3, .03), mat('#ffe066'), [-.6, 3.2, -3.55]);
mk(new THREE.PlaneGeometry(1.2, .8), mat('#4dabf7'), [-.6, 3.2, -3.51]);

// ---------- personajes 2D recortados (pegatina) ----------
const CW = 900, CHh = 1250, FEET = 1210, PXU = 340; // px por unidad 3D
function cutout(who, pos) {
  const cv2 = document.createElement('canvas'); cv2.width = CW; cv2.height = CHh;
  const tex = new THREE.CanvasTexture(cv2); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(CW / PXU, CHh / PXU); geo.translate(0, CHh / PXU / 2 - (CHh - FEET) / PXU, 0);
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .5, roughness: .9, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, m); mesh.position.set(...pos); mesh.castShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: .5 });
  scene.add(mesh); return { who, cv2, g2: cv2.getContext('2d'), tex, mesh };
}
const sil = document.createElement('canvas'); sil.width = CW; sil.height = CHh; const sg = sil.getContext('2d');
function paintCutout(c, opts) {
  // dibujar el personaje con las utilidades 2D de siempre en el lienzo principal y copiarlo
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, CW, CHh); ctx.globalAlpha = 1;
  toon(c.who, CW / 2, FEET, 1.45, opts);
  sg.clearRect(0, 0, CW, CHh); sg.globalCompositeOperation = 'source-over'; sg.drawImage(out, 0, 0, CW, CHh, 0, 0, CW, CHh);
  sg.globalCompositeOperation = 'source-in'; sg.fillStyle = '#fbf7ee'; sg.fillRect(0, 0, CW, CHh); sg.globalCompositeOperation = 'source-over';
  c.g2.clearRect(0, 0, CW, CHh);
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; c.g2.drawImage(sil, Math.cos(a) * 9, Math.sin(a) * 9); } // borde blanco de pegatina
  c.g2.drawImage(out, 0, 0, CW, CHh, 0, 0, CW, CHh);
  c.tex.needsUpdate = true;
}
const alex = cutout('alex', [.75, 0, .9]), lucia = cutout('lucia', [-1.25, 0, -.9]);
function billboard(c) { c.mesh.rotation.y = Math.atan2(camera.position.x - c.mesh.position.x, camera.position.z - c.mesh.position.z) * .85; }

// ---------- tarjetas (texturas 2D en el mundo 3D) ----------
function cardTex(w, h, draw) { const cv2 = document.createElement('canvas'); cv2.width = w; cv2.height = h; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w + 40, h + 40); draw(); cv2.getContext('2d').drawImage(out, 0, 0, w, h, 0, 0, w, h); const t = new THREE.CanvasTexture(cv2); t.colorSpace = THREE.SRGBColorSpace; return t; }
const notiTex = cardTex(900, 240, () => phoneCard(450, 120, 820, 1, 'Nómina ingresada', '+1.450,00 €'));
const noti = new THREE.Mesh(new THREE.PlaneGeometry(900 / 300, 240 / 300), new THREE.MeshBasicMaterial({ map: notiTex, transparent: true })); scene.add(noti);
const BILLS = [{ label: '🏠 Alquiler', amt: '−650 €', c: '#ff6b6b', p: [-1.55, 3.55, -3.3] }, { label: '⚡ Luz', amt: '−85 €', c: '#fab005', p: [.45, 4.25, -3.35] }, { label: '🛒 Súper', amt: '−240 €', c: '#20c997', p: [2.4, 3.5, -3.3] }];
function billDraw(b, withAmt) { return () => { ctx.save(); ctx.translate(200, 120); ctx.fillStyle = '#fff'; rrect(-190, -110, 380, 220, 34); ctx.fill(); ctx.fillStyle = b.c; rrect(-190, -110, 380, 80, [34, 34, 0, 0]); ctx.fill(); text(b.label, 0, -70, 46, '#fff', { weight: 900 }); if (withAmt) text(b.amt, 0, 35, 74, '#e03131', { weight: 900 }); ctx.restore(); }; }
BILLS.forEach(b => { b.t0 = cardTex(400, 240, billDraw(b, false)); b.t1 = cardTex(400, 240, billDraw(b, true)); b.mesh = new THREE.Mesh(new THREE.PlaneGeometry(400 / 220, 240 / 220), new THREE.MeshStandardMaterial({ map: b.t0, transparent: true, roughness: .8 })); b.mesh.position.set(...b.p); b.mesh.castShadow = true; scene.add(b.mesh); });

// ---------- monedas 3D ----------
const euroTex = (() => { const cv2 = document.createElement('canvas'); cv2.width = cv2.height = 256; const g = cv2.getContext('2d'); g.fillStyle = '#ffd43b'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#e09b0b'; g.lineWidth = 16; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.stroke(); g.fillStyle = '#b8790a'; g.font = '900 140px "Segoe UI"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('€', 128, 136); const t = new THREE.CanvasTexture(cv2); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const coinGeo = new THREE.CylinderGeometry(.16, .16, .045, 36);
const coinMats = [mat('#d99a1c', .35, { metalness: .45, emissive: '#2a1a00' }), new THREE.MeshStandardMaterial({ map: euroTex, roughness: .35, metalness: .35, emissive: '#2a1a00' }), new THREE.MeshStandardMaterial({ map: euroTex, roughness: .35, metalness: .35, emissive: '#2a1a00' })];
let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const COINS = []; for (let i = 0; i < 48; i++) { const m = new THREE.Mesh(coinGeo, coinMats); m.castShadow = true; m.visible = false; scene.add(m);
  const a = rnd() * Math.PI * 2; COINS.push({ m, v: [Math.cos(a) * (1 + rnd() * 2.6), 4.2 + rnd() * 3.6, Math.sin(a) * (1 + rnd() * 2) + 1.2], ax: new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), w: 8 + rnd() * 10, dl: rnd() * .1, dest: i % 3, sd: rnd() * .55 }); }
function simCoin(c, p0, tau) { // física determinista con rebotes
  let x = p0.x, y = p0.y, z = p0.z, [vx, vy, vz] = c.v; const dt = 1 / 240;
  for (let s = 0; s < tau / dt; s++) { vy -= 9.8 * dt; x += vx * dt; y += vy * dt; z += vz * dt; if (y < .08) { y = .08; vy = -vy * .42; vx *= .7; vz *= .7; } }
  return new THREE.Vector3(x, y, z);
}

// ---------- cámara ----------
const camKeys = [[0, [-3.8, 1.7, 10.8], [-.3, 2.0, 0]], [1.0, [-1.2, 2.3, 8.8], [.0, 2.25, 0]], [2.7, [2.3, 2.6, 8.6], [.1, 2.45, -.5]], [3.9, [1.5, 2.7, 7.9], [.2, 2.6, -.3]], [5.0, [1.0, 2.8, 7.0], [.35, 2.7, 0]]];
const posC = new THREE.CatmullRomCurve3(camKeys.map(k => new THREE.Vector3(...k[1]))), tgtC = new THREE.CatmullRomCurve3(camKeys.map(k => new THREE.Vector3(...k[2])));
function camU(t) { for (let i = 0; i < camKeys.length - 1; i++) { const [a] = camKeys[i], [b] = camKeys[i + 1]; if (t <= b) return (i + eIO(P(t, a, b))) / (camKeys.length - 1); } return 1; }

// ---------- escena en el tiempo t ----------
function alexOpts(t) {
  const jump = Math.max(0, Math.sin(clamp((t - T_BOOM) / .55) * Math.PI));
  let face = 'neutral', lookUp = 0, look = 0;
  if (t > T_NOTI + .15) face = 'shock';
  if (t > T_BOOM - .05) { face = 'grin'; lookUp = 1; }
  if (t > T_SUCK + .2) { face = 'shock'; lookUp = .8; look = -.7; }
  if (t > T_TITLE - .25) { face = 'sad'; lookUp = 0; look = 0; }
  const [a, b] = pose(t, [[0, .55, -2.05], [T_BOOM - .25, 1.2, -1.15], [T_BOOM + .5, .7, -1.7], [T_SUCK + .3, .45, -.35]]);
  return { t, face, look, lookUp, jump, sweat: t > T_TITLE - .1, armR: a, bendR: b, armL: t > T_TITLE ? 2.5 : .15, bendL: t > T_TITLE ? 1.2 : 0, holdR: () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = (t > T_NOTI && t < T_SUCK + .8) ? '#8cf5c4' : '#3a4060'; rrect(-28, -85, 56, 108, 9); ctx.fill(); ctx.restore(); } };
}
function handWorld(t) { const o = alexOpts(t); const [px, py] = handPos(CW / 2, FEET, 1.45, 1, o.armR, o.bendR, t, o); const v = new THREE.Vector3((px - CW / 2) / PXU, (FEET - py) / PXU, .05); alex.mesh.updateMatrixWorld(); return alex.mesh.localToWorld(v); }
function sceneAt(t) {
  // cámara + temblor
  const u = camU(t); camera.position.copy(posC.getPoint(u)); const tg = tgtC.getPoint(u);
  for (const [t0, amp] of [[T_BOOM, .09], [T_TITLE + .3, .06]]) { const d = t - t0; if (d > 0 && d < .5) { const e = Math.exp(-d * 9) * amp; camera.position.x += Math.sin(d * 87) * e; camera.position.y += Math.cos(d * 71) * e; } }
  camera.lookAt(tg);
  billboard(alex); billboard(lucia);
  paintCutout(alex, alexOpts(t));
  const lk = t > T_LAUGH; paintCutout(lucia, { t, face: lk ? 'grin' : 'smile', look: 1, talk: lk ? .8 : 0, armR: lk ? .6 : .1, bendR: lk ? -1.6 : 0, armL: lk ? .35 : .1, bendL: lk ? -1.9 : 0 });
  // notificación flotante
  const p0 = handWorld(t); const nk = eBack(P(t, T_NOTI, T_NOTI + .35)) * (1 - eIO(P(t, T_SUCK - .6, T_SUCK - .25)));
  noti.visible = nk > .01; noti.scale.setScalar(Math.max(.001, nk * .8)); noti.position.set(.5, 3.75 + .05 * Math.sin(t * 3), 1.1); noti.lookAt(camera.position);
  // monedas
  const pb = handWorld(T_BOOM);
  COINS.forEach(c => { const tau = t - T_BOOM - c.dl; c.m.visible = tau > 0; if (tau <= 0) return;
    let p = simCoin(c, pb, tau); const ts = T_SUCK + c.sd * .5, k = eIO(P(t, ts, ts + .7));
    if (k > 0) { const ps = simCoin(c, pb, ts - T_BOOM - c.dl), d = new THREE.Vector3(...BILLS[c.dest].p), mid = ps.clone().lerp(d, .5); mid.y += 1.6; p = new THREE.QuadraticBezierCurve3(ps, mid, d).getPoint(k); }
    c.m.position.copy(p); c.m.quaternion.setFromAxisAngle(c.ax, c.w * tau); c.m.rotateX(Math.PI / 2 * .6); c.m.scale.setScalar(Math.max(.001, 1 - .8 * k)); c.m.visible = k < .98; });
  boomLight.position.copy(pb); boomLight.intensity = 22 * Math.max(0, 1 - (t - T_BOOM) / .5) * (t > T_BOOM ? 1 : 0) + 6 * P(t, T_BOOM, T_BOOM + .1) * (1 - P(t, T_SUCK, T_SUCK + .6));
  // facturas
  BILLS.forEach((b, i) => { const k = eBack(P(t, T_SUCK - .25 + i * .08, T_SUCK + .1 + i * .08)); b.mesh.visible = k > .01; b.mesh.scale.setScalar(Math.max(.001, k));
    const hit = P(t, T_SUCK + .55, T_SUCK + 1.0); b.mesh.material.map = hit > 0 ? b.t1 : b.t0; b.mesh.position.z = b.p[2] + .25 * Math.sin(hit * Math.PI); b.mesh.rotation.z = (i - 1) * .06 + .08 * Math.sin(hit * Math.PI * 4) * (1 - hit); });
  renderer.render(scene, camera);
  // composición final 2D: imagen 3D + textos de siempre
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, RW, RH); ctx.drawImage(renderer.domElement, 0, 0);
  const fl = Math.max(0, 1 - (t - T_BOOM) / .2); if (t >= T_BOOM && fl > 0) { ctx.fillStyle = `rgba(255,240,190,${.22 * fl})`; ctx.fillRect(0, 0, RW, RH); }
  ctx.fillStyle = `rgba(8,8,28,${.35 * P(t, T_TITLE, T_TITLE + .4)})`; ctx.fillRect(0, 0, RW, RH);
  vignette();
  const k = P(t, T_TITLE, T_TITLE + .32);
  if (k > 0) { const s = lerp(2.6, 1, eOut(k)); ctx.save(); ctx.translate(540, 330); ctx.rotate(-.04); ctx.scale(s, s); ctx.globalAlpha = P(k, 0, .4);
    ctx.font = `900 118px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    [['¿DÓNDE ESTÁ', -70, '#ffffff'], ['MI DINERO?', 62, '#ffd43b']].forEach(([s2, y, col]) => { for (let d = 14; d > 0; d -= 2) { ctx.fillStyle = '#7a1f1f'; ctx.fillText(s2, d * .5, y + d); } ctx.lineWidth = 16; ctx.strokeStyle = '#1a0d0d'; ctx.strokeText(s2, 0, y); ctx.fillStyle = col; ctx.fillText(s2, 0, y); });
    ctx.restore(); }
  text('@adultoenapuros', 540, 1780, 34, 'rgba(255,255,255,0.5)', { weight: 700 });
  text('Contenido educativo. No es asesoramiento financiero.', 540, 1825, 26, 'rgba(255,255,255,0.6)', { weight: 600 });
}
// ---------- render ----------
const acc = document.createElement('canvas'); acc.width = RW; acc.height = RH; const actx = acc.getContext('2d');
function frame(t) { actx.clearRect(0, 0, RW, RH); for (let k = 0; k < SUBS; k++) { sceneAt(clamp(t + ((k + .5) / SUBS - .5) * .5 / FPSO, 0, DURATION)); actx.globalAlpha = 1 / (k + 1); actx.drawImage(out, 0, 0); } actx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(acc, 0, 0); }
window.showAt = t => { frame(t); return 'ok'; };
window.sheet = async (times, name) => { const cw = 360, ch = 640, sc = document.createElement('canvas'); sc.width = cw * 6; sc.height = ch * Math.ceil(times.length / 6); const s = sc.getContext('2d'); times.forEach((t, i) => { frame(t); s.drawImage(out, (i % 6) * cw, Math.floor(i / 6) * ch, cw, ch); s.fillStyle = '#ff0'; s.font = 'bold 28px sans-serif'; s.fillText(t + 's', (i % 6) * cw + 10, Math.floor(i / 6) * ch + 34); }); const b = await new Promise(r => sc.toBlob(r, 'image/jpeg', .85)); await fetch('/frames-demo/' + name, { method: 'PUT', body: b }); return b.size; };
window.renderAll = async () => { const st = document.getElementById('st'); for (let i = 0; i < DURATION * FPSO; i++) { frame(i / FPSO); const b = await new Promise(r => out.toBlob(r, 'image/jpeg', .93)); await fetch(`/frames-demo/f${String(i).padStart(4, '0')}.jpg`, { method: 'PUT', body: b }); st.textContent = `${i + 1}/${DURATION * FPSO}`; } st.textContent = 'HECHO'; return 'ok'; };
frame(1.6); window.ready = true;
