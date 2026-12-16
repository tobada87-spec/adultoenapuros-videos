// Blue Monday (18/01/2027). De momento solo la escena 7: el puesto de Sauron al pie del volcán.
// Diseño propio: cíclope rojo con un ojo de fuego dibujado desde cero y cabeza en llamas; sin corona ni ceja. La voz dice «Sauron» por decisión del usuario (16/12/2026), avisado del riesgo.
// Nada sacado de las películas: ni armadura, ni torre, ni anillo con letras, ni su música o voz.
const { THREE, V3, mat, mk } = E;
const S = E.SETS; S.volcan = V3(120, 0, 0);
const g = new THREE.Group(); g.position.copy(S.volcan); E.scene.add(g);
const R = E.rng(7), NF = { fog: false };
const glow = (c, i = 1.6) => mat(c, .6, { emissive: c, emissiveIntensity: i, ...NF });

// cielo
const skyTex = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), q = x.createLinearGradient(0, 0, 0, 256); [[0, '#1b1038'], [.3, '#43205a'], [.45, '#a03a52'], [.52, '#ff8a3d']].forEach(([k, v]) => q.addColorStop(k, v)); x.fillStyle = q; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const sky = mk(new THREE.SphereGeometry(34, 32, 24), new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, ...NF }), [0, 0, 0], [0, 0, 0], g); sky.castShadow = sky.receiveShadow = false;
// suelo de roca
const gg = new THREE.PlaneGeometry(44, 44, 70, 70); { const p = gg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x, y); p.setZ(i, d > 3.6 ? (R() - .35) * Math.min(.55, (d - 3.6) * .16) : 0); } gg.computeVertexNormals(); }
mk(gg, mat('#5a3542', .95, { flatShading: true, ...NF }), [0, 0, 0], [-Math.PI / 2, 0, 0], g);
// volcán
const VX = -2.3, VZ = -15, VH = 7.2, prof = h => 1.05 + 6.2 * Math.pow(1 - h, 1.7);
const lump = (a, h) => 1 + .09 * Math.sin(a * 7 + h * 5) + .05 * Math.sin(a * 13 - h * 9);
{ const pts = []; for (let i = 0; i <= 16; i++) pts.push(new THREE.Vector2(prof(i / 16), VH * i / 16)); pts.push(new THREE.Vector2(.8, VH - .25));
  const geo = new THREE.LatheGeometry(pts, 48), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = lump(Math.atan2(x, z), p.getY(i) / VH); p.setX(i, x * k); p.setZ(i, z * k); } geo.computeVertexNormals();
  mk(geo, mat('#4a2c3d', .95, { flatShading: true, side: THREE.DoubleSide, ...NF }), [VX, 0, VZ], [0, 0, 0], g); }
mk(new THREE.CylinderGeometry(.98, .98, .1, 32), glow('#ff9a1f', 1), [VX, VH - .1, VZ], [0, 0, 0], g);
[[-.25, .2, 1], [.35, .26, 0], [.95, .16, 2], [-.85, .15, 3]].forEach(([a0, r, ph]) => { const L = []; for (let i = 0; i <= 14; i++) { const h = 1.01 - i / 14, a = a0 + .14 * Math.sin(i * .9 + ph), q = prof(Math.min(1, h)) * lump(a, h); L.push(V3(Math.sin(a) * q, Math.max(0, h) * VH, Math.cos(a) * q)); } mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 60, r, 8), glow('#f04a08', .75), [VX, 0, VZ], [0, 0, 0], g); });
// río de lava que llega hasta detrás del puesto
{ const c = new THREE.CatmullRomCurve3([V3(-2, .1, -9), V3(-3.2, .1, -7), V3(-1.2, .1, -5.2), V3(-2.4, .1, -3.6), V3(-5, .1, -2.6)]); const m = mk(new THREE.TubeGeometry(c, 80, .5, 10), glow('#f04a08', .75), [0, 0, 0], [0, 0, 0], g); m.scale.y = .45; m.position.y = .12; }
for (let i = 0; i < 34; i++) { const a = R() * 6.28, d = 3.2 + R() * 7, s = .12 + R() * .42, z = Math.sin(a) * d - 2.5; if (z > 1.5) continue; mk(new THREE.DodecahedronGeometry(s), mat(i % 3 ? '#4a2c3d' : '#6b4250', .95, { flatShading: true, ...NF }), [Math.cos(a) * d, s * .4, z], [R() * 3, R() * 3, 0], g); }
const l1 = new THREE.PointLight('#ff7a2a', 26, 12, 1.5); l1.position.set(-2.6, 1.3, -2.6); g.add(l1);
const l2 = new THREE.PointLight('#ff9a4a', 70, 18, 1.5); l2.position.set(VX, VH + 1.6, VZ + 2); g.add(l2);
const l3 = new THREE.PointLight('#fff0dc', 20, 14, 1.3); l3.position.set(.2, 2.6, 6); g.add(l3); // relleno para las caras
// humo y chispas
const puffs = []; for (let i = 0; i < 16; i++) { const m = mk(new THREE.IcosahedronGeometry(.95, 2), mat(i % 2 ? '#5b3a63' : '#472c55', 1, NF), [0, 0, 0], [0, 0, 0], g); m.castShadow = false; puffs.push({ m, o: i / 16, x: (R() - .5) * 1.3, s: .7 + R() * .6 }); }
const embers = []; for (let i = 0; i < 40; i++) { const m = mk(new THREE.SphereGeometry(.028, 6, 5), glow('#ffc14d', 2.5), [0, 0, 0], [0, 0, 0], g); m.castShadow = false; embers.push({ m, x: (R() - .5) * 6, z: -6 + R() * 6, o: R(), v: .08 + R() * .1 }); }
const bombs = []; for (let i = 0; i < 30; i++) { const m = mk(new THREE.DodecahedronGeometry(.13 + R() * .2), glow(i % 3 ? '#f04a08' : '#ffa51f', .8), [0, 0, 0], [0, 0, 0], g); const a = R() * 6.28; bombs.push({ m, vx: Math.cos(a) * (.6 + R() * 2.6), vz: Math.sin(a) * 1.5, vy: 5 + R() * 5, d: R() * .5 }); }

// ---------- puesto ----------
const st = new THREE.Group(); st.position.set(.72, 0, 0); g.add(st);
mk(E.rbox(2.5, .09, .95, .03), mat('#f3e3c3', .7), [0, 1.12, 0], [0, 0, 0], st);
for (const s of [-1, 1]) for (const r of [-.42, .42]) mk(new THREE.CylinderGeometry(.03, .03, 1.2, 10), mat('#ced4da', .4), [s * 1.1, .55, 0], [r, 0, 0], st);
const sign = E.card(760, 400, () => { ctx.fillStyle = '#fff'; rrect(4, 4, 752, 392, 34); ctx.fill(); ctx.fillStyle = '#ffd43b'; rrect(18, 18, 724, 364, 26); ctx.fill(); text('SEÑOR OSCURO', 380, 100, 88, '#3d2260', { weight: 900 }); text('SE GUARDAN ANILLOS', 380, 206, 58, '#c92a2a', { weight: 900 }); text('Hoy, gratis', 380, 316, 68, '#3d2260', { weight: 800 }); }, { ppu: 470 });
sign.mesh.position.set(.42, .63, .52); sign.mesh.rotation.x = -.06; st.add(sign.mesh);
// sombrilla a rayas, medio quemada
{ const u = new THREE.Group(); u.position.set(.75, 0, -.75); u.rotation.z = -.07; st.add(u);
  mk(new THREE.CylinderGeometry(.035, .035, 3.7, 12), mat('#f1f3f5', .4), [0, 1.85, 0], [0, 0, 0], u);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, burnt = i === 8 || i === 9; mk(new THREE.ConeGeometry(burnt ? 1.02 : 1.4, burnt ? .45 : .62, 4, 1, true, a, Math.PI / 5), mat(burnt ? '#2a1a20' : i % 2 ? '#fff3d6' : '#20c997', .8, { side: THREE.DoubleSide }), [0, burnt ? 3.66 : 3.58, 0], [0, 0, 0], u); }
  mk(new THREE.SphereGeometry(.07, 12, 10), mat('#f1f3f5'), [0, 3.92, 0], [0, 0, 0], u); }
// maletín
mk(E.rbox(.62, .4, .2, .05), mat('#8a5a34', .6), [.85, 1.37, -.1], [0, -.25, 0], st); mk(new THREE.TorusGeometry(.1, .022, 8, 20, Math.PI), mat('#5b3920'), [.85, 1.57, -.1], [0, -.25, 0], st); mk(E.rbox(.1, .09, .03, .01), mat('#ffd43b', .3), [.83, 1.4, .02], [0, -.25, 0], st);
// contrato: sale de la mesa, cae por delante y se desenrolla por el suelo
const PW = .62, path = new THREE.CurvePath(); [[1.18, .05, 1.18, .49], [1.18, .49, .06, .62], [.06, .62, .02, 1.5]].forEach(([y, z, y2, z2]) => path.add(new THREE.LineCurve3(V3(0, y, z), V3(0, y2, z2)))); const PL = path.getLength();
const polCard = E.card(400, Math.round(400 * PL / PW), () => { const H = 400 * PL / PW; ctx.fillStyle = '#fffaf0'; ctx.fillRect(0, 0, 400, H); text('CONTRATO', 200, 345, 66, '#3d2260', { weight: 900 }); ctx.fillStyle = '#b9a98c'; for (let y = 405, i = 0; y < H - 40; y += 26, i++) { if (y > 770 && y < 950) continue; ctx.fillRect(40, y, 230 + (i * 67) % 90, 8); } ctx.fillStyle = '#e03131'; rrect(22, 772, 356, 160, 18); ctx.fill(); text('NO SE', 200, 815, 62, '#fff', { weight: 900 }); text('DEVUELVEN', 200, 886, 54, '#fff', { weight: 900 }); });
polCard.mesh.visible = false;
const pGeo = new THREE.PlaneGeometry(PW, PL, 1, 90); { const p = pGeo.attributes.position; for (let i = 0; i < p.count; i++) { const q = path.getPointAt(Math.min(1, Math.max(0, .5 - p.getY(i) / PL))); p.setXYZ(i, p.getX(i), q.y, q.z); } pGeo.computeVertexNormals(); }
const pol = mk(pGeo, new THREE.MeshStandardMaterial({ map: polCard.tex, roughness: .9, side: THREE.DoubleSide }), [-.85, 0, 0], [0, 0, 0], st);
mk(new THREE.CylinderGeometry(.08, .08, PW, 20), mat('#f3ead6'), [-.85, .09, 1.55], [0, 0, Math.PI / 2], st);
const fire = []; for (let i = 0; i < 7; i++) { const m = mk(new THREE.ConeGeometry(.09, .3, 10), glow(i % 2 ? '#ffa51f' : '#f04a08', .8), [-.85 + (i / 6 - .5) * .55, .2, 1.5 - (i % 3) * .12], [0, 0, 0], st); fire.push(m); }

// ---------- personajes ----------
CAST.oscuro = { skin: '#e03131', hair: '#2a1a35', style: 'none', top: '#4b5a78', pants: '#37435c', shoes: '#1b1e2b' };
CAST.alexpijama = { ...CAST.alex, top: '#74c0fc', pants: '#74c0fc', shoes: '#ff8fab', strings: false };
// lenguas de fuego alrededor de la cabeza, más altas por arriba
function headFire(t, big) {
  const N = 13;
  for (const [c, rx, ry, len, ph] of [['#e8380d', 120, 112, 1, 0], ['#ff8a1f', 116, 108, .74, 1.3], ['#ffc800', 112, 104, .46, 2.6]]) {
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2 - Math.PI / 2, d = Math.PI / N, up = .5 - .5 * Math.sin(a);
      const L = 150 * Math.tanh(190 * Math.max(0, up - .12) * big * (i % 2 ? .62 : 1) * (1 + .22 * Math.sin(t * 13 + i * 2.4 + ph)) / 150) * len, sw = Math.sin(t * 8 + i * 1.7 + ph) * 12;
      const x0 = Math.cos(a - d) * rx, y0 = Math.sin(a - d) * ry, x1 = Math.cos(a + d) * rx, y1 = Math.sin(a + d) * ry;
      const tx = Math.cos(a) * (rx + L * .3) + sw * Math.min(1, L / 40), ty = Math.sin(a) * ry - L;
      i ? ctx.lineTo(x0, y0) : ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 + Math.cos(a) * L * .45, y0 - L * .25, tx, ty); ctx.quadraticCurveTo(x1 + Math.cos(a) * L * .25, y1 - L * .1, x1, y1);
    }
    ctx.closePath(); if (len === 1) { ctx.strokeStyle = '#5a0f0f'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.fillStyle = c; ctx.fill();
  }
}
function fireEye(t, wide) {
  const r = 62, q = ctx.createRadialGradient(0, 0, 6, 0, 0, r);
  [[0, '#ffe066'], [.3, '#ffb01f'], [.62, '#f76707'], [.88, '#b3200a'], [1, '#7a1206']].forEach(([k, c]) => q.addColorStop(k, c));
  ell(0, 0, r, r, q);
  // fibras de fuego del iris
  ctx.lineCap = 'round';
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2 + .05 * Math.sin(i * 7), k = .5 + .5 * Math.sin(i * 5.3 + t * 5), r0 = 24 + 10 * k, r1 = 44 + 14 * (.5 + .5 * Math.sin(i * 3.7 - t * 4)); ctx.strokeStyle = ['rgba(255,224,102,.75)', 'rgba(150,24,6,.6)', 'rgba(255,146,30,.8)'][i % 3]; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a + .06) * r1, Math.sin(a + .06) * r1); ctx.stroke(); }
  // pupila vertical con borde encendido
  const slit = (x, y, c) => { ctx.beginPath(); ctx.moveTo(0, -y); ctx.quadraticCurveTo(x * 2, 0, 0, y); ctx.quadraticCurveTo(-x * 2, 0, 0, -y); ctx.fillStyle = c; ctx.fill(); };
  const p = wide ? 7 : 10; slit(p + 8, 56, '#ffd43b'); slit(p, 50, '#140a0c');
  ctx.strokeStyle = '#5a0f0f'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
}
function oscuroFront(t, o = {}) {
  // camisa, solapas y corbata torcida
  poly([[-44, -408], [44, -408], [0, -285]], '#fff');
  poly([[-44, -410], [-70, -372], [-46, -360], [0, -272], [-6, -292]], '#37435c'); poly([[44, -410], [70, -372], [46, -360], [0, -272], [6, -292]], '#37435c');
  poly([[-12, -404], [14, -404], [10, -380], [36, -292], [14, -266], [-8, -296], [-2, -380]], '#20c997'); ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1, -352); ctx.lineTo(17, -360); ctx.moveTo(-2, -322); ctx.lineTo(24, -334); ctx.stroke();
  ctx.save(); ctx.translate(0, -535); ctx.rotate(Math.sin(t * 2.1) * .035);
  headFire(t, o.shock ? 1.35 : 1);
  const hg = ctx.createRadialGradient(-35, -40, 10, 0, 0, 150); hg.addColorStop(0, '#f55b50'); hg.addColorStop(.55, '#e03131'); hg.addColorStop(1, '#b01f1f'); ell(0, 0, 120, 116, hg);
  // ojo de fuego (dibujo propio) con párpado de vendedor, sin ceja
  const bl = (t % 3.1) < .12 ? .1 : 1, w = o.shock ? 1.14 : 1;
  ctx.save(); ctx.translate(0, -22); ctx.scale(w, w * bl); fireEye(t, o.shock);
  if (!o.shock) { ctx.beginPath(); ctx.moveTo(-66, -14); ctx.bezierCurveTo(-56, -84, 56, -84, 66, -14); ctx.quadraticCurveTo(0, -44, -66, -14); ctx.closePath(); ctx.fillStyle = '#c42626'; ctx.fill(); ctx.strokeStyle = '#5a0f0f'; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore();
  // sonrisa con diente de oro
  if (o.shock) ell(0, 80, 20, 22, '#5a1f1f');
  else { ctx.beginPath(); ctx.moveTo(-60, 52); ctx.quadraticCurveTo(4, 70, 66, 44); ctx.quadraticCurveTo(54, 100, 2, 100); ctx.quadraticCurveTo(-48, 96, -60, 52); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); poly([[20, 62], [42, 56], [38, 90], [20, 95]], '#ffd43b'); ctx.strokeStyle = '#6e1414'; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-60, 52); ctx.quadraticCurveTo(4, 70, 66, 44); ctx.quadraticCurveTo(54, 100, 2, 100); ctx.quadraticCurveTo(-48, 96, -60, 52); ctx.closePath(); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); for (const x of [-32, -6, 20, 42]) { ctx.moveTo(x, 60); ctx.lineTo(x * .9, 94); } ctx.stroke(); }
  ctx.restore();
}
const fan = t => () => { ctx.save(); ctx.rotate(Math.sin(t * 11) * .16); for (let i = -2; i <= 2; i++) { ctx.save(); ctx.rotate(i * .3); ctx.fillStyle = i % 2 ? '#ffd43b' : '#fff3d6'; rrect(-18, -112, 36, 106, 5); ctx.fill(); ctx.strokeStyle = '#51303a'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } ell(0, 0, 24, 24, '#e03131'); ctx.restore(); };
function pijamaFront() { ctx.save(); ctx.beginPath(); ctx.roundRect(-96, -400, 192, 212, 50); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 9; for (let x = -80; x <= 80; x += 32) { ctx.beginPath(); ctx.moveTo(x, -385); ctx.lineTo(x, -188); ctx.stroke(); } ctx.restore(); for (let i = 0; i < 4; i++) ell(0, -362 + i * 45, 8, 8, '#1c7ed6'); }
const ring = () => { ctx.save(); ctx.translate(4, -44); ctx.lineCap = 'round'; for (const [c, w] of [['#b8790a', 17], ['#ffc800', 11]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(0, 0, 23, 0, 7); ctx.stroke(); } ctx.strokeStyle = '#fff3bf'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 24, 3.6, 4.7); ctx.stroke(); ctx.restore(); }; // alianza lisa: sin letras ni brillo mágico

const BOOM = E.w('guardartelo', 0, 5.9) + .35;
E.shots([{ t: 0, set: 'volcan', p: [-.35, 2.0, 11.4], q: [-.02, 2.35, 0], p2: [.2, 1.9, 10.5], q2: [-.02, 2.3, 0], fov: 40 }]);
E.shake(BOOM, .16, .8);
E.start({
  preview: 2,
  update(t) {
    const b = t - BOOM, boom = b > 0;
    puffs.forEach(p => { const k = (p.o + t * .07) % 1; p.m.position.set(VX + p.x * (1 + k) + k * k * 3.4, VH + .3 + k * 5.5, VZ); p.m.scale.setScalar(p.s * (.45 + k * 1.5) * (1 + (boom ? .5 * eOut(P(b, 0, .5)) : 0))); });
    embers.forEach(e => { const k = (e.o + t * e.v) % 1; e.m.position.set(e.x + Math.sin(t * 1.3 + e.o * 9) * .25, k * 5, e.z); });
    bombs.forEach(c => { const q = b - c.d; c.m.visible = q > 0; if (q > 0) c.m.position.set(VX + c.vx * q, VH + c.vy * q - 4 * q * q, VZ + .4 + c.vz * q); });
    fire.forEach((m, i) => { const k = eOut(P(b, .35 + i * .04, .7 + i * .04)); m.visible = k > 0; m.scale.set(k, k * (1 + .35 * Math.sin(t * 17 + i * 2)), k); });
    l2.intensity = boom ? 190 : 70; l1.intensity = 24 + 4 * Math.sin(t * 9);
    E.put('oscuro', .55, -.72, { t, armR: 1.0, bendR: 1.75, holdR: fan(t), armL: boom ? 1.2 : .75, bendL: boom ? 1.5 : .35 + Math.sin(t * 3) * .1, front: () => oscuroFront(t, { shock: boom }) }, { set: 'volcan' });
    E.put('alexpijama', -1.28, .75, { t, face: boom ? 'shock' : 'worried', sweat: true, look: 1, armR: .35, bendR: 1.9, holdR: ring, front: pijamaFront }, { set: 'volcan', s: .92 });
    E.flashLight.intensity = 0;
  },
  overlay(t) { E.flash(t, BOOM, .4, .3); },
});
