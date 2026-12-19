// Decorado reutilizable: sala de cine propia (para chistes «de película» sin copiar ninguna).
// Coordenadas (respecto a S.cine): la pantalla está en z = +7 y las butacas miran hacia +z.
// Filas con el respaldo en z = -3, -1.5, 0, 1.5, 3 y asiento 0,38 más hacia la pantalla; butacas en x = ±0,39, ±1,17, ±1,95…
// Así la cámara del contraplano queda en +z, delante de la gente, y los recortes salen de frente.
// Uso en un sc_<id>.js:  import './set_cine.js';  luego E.cine.screen(t0, t, ['LÍNEA 1', 'LÍNEA 2']), E.cine.lights(on), E.cine.popcorn(...)
const { THREE, V3, mat, mk } = E, S = E.SETS;
S.cine = V3(220, 0, 0);

E.cine = (() => {
  const g = new THREE.Group(); g.position.copy(S.cine); E.scene.add(g);
  const canv = (w, h, d) => { const c = document.createElement('canvas'); c.width = w; c.height = h; d(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  // moqueta y paredes
  const carpet = canv(512, 512, x => { x.fillStyle = '#3d1822'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#4a1f2b'; for (let i = 0; i < 64; i++) { x.beginPath(); x.arc((i * 97) % 512, (i * 53) % 512, 10, 0, 7); x.fill(); } });
  carpet.wrapS = carpet.wrapT = THREE.RepeatWrapping; carpet.repeat.set(6, 6);
  mk(new THREE.PlaneGeometry(20, 24), new THREE.MeshStandardMaterial({ map: carpet, roughness: 1 }), [0, 0, 0], [-Math.PI / 2, 0, 0], g);
  mk(new THREE.PlaneGeometry(20, 10), mat('#120c18', 1), [0, 5, -7.2], [0, 0, 0], g);
  mk(new THREE.PlaneGeometry(20, 10), mat('#1a1020', 1), [0, 5, 9], [0, Math.PI, 0], g); // pared del fondo de la sala
  const curtain = canv(512, 256, x => { for (let i = 0; i < 16; i++) { const gr = x.createLinearGradient(i * 32, 0, i * 32 + 32, 0); gr.addColorStop(0, '#5c0f1c'); gr.addColorStop(.5, '#a3182f'); gr.addColorStop(1, '#5c0f1c'); x.fillStyle = gr; x.fillRect(i * 32, 0, 32, 256); } });
  for (const s of [-1, 1]) mk(new THREE.PlaneGeometry(24, 10), new THREE.MeshStandardMaterial({ map: curtain, roughness: .9 }), [s * 6, 5, 2], [0, -s * Math.PI / 2, 0], g);
  // pantalla con marco negro y telón a los lados
  mk(new THREE.BoxGeometry(9.0, 5.1, .1), mat('#050507', 1), [0, 3.7, -7.12], [0, 0, 0], g);
  for (const s of [-1, 1]) mk(new THREE.PlaneGeometry(1.4, 6.4), new THREE.MeshStandardMaterial({ map: curtain, roughness: .9 }), [s * 5.1, 3.6, -7.0], [0, 0, 0], g);
  const W2 = 1080, H2 = 608; // el lienzo de dibujo mide 1080 de ancho
  const stars = Array.from({ length: 140 }, (_, i) => [(i * 733) % W2, (i * 389) % H2, .6 + (i % 4) * .5]);
  let lastKey = null;
  const scr = E.card(W2, H2, () => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W2, H2); }, { ppu: 126 });
  g.add(scr.mesh); scr.mesh.position.set(0, 3.7, -7.05);
  const screen = (t, t0, lines = []) => {
    const k = t0 == null ? 0 : P(t, t0, t0 + .18), key = (k * 20 | 0) + lines.join();
    if (key === lastKey) return; lastKey = key;
    scr.redraw(() => {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W2, H2);
      ctx.fillStyle = '#fff'; for (const [x, y, r] of stars) { ctx.globalAlpha = .35 + r * .25; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
      if (k > 0) {
        const s = lerp(1.15, 1, eOut(k));
        ctx.save(); ctx.translate(W2 / 2, H2 / 2); ctx.scale(s, s); ctx.globalAlpha = k;
        ctx.font = `900 108px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#ffd43b'; ctx.shadowBlur = 40;
        lines.forEach((L, i) => { ctx.fillStyle = '#ffd43b'; ctx.fillText(L, 0, (i - (lines.length - 1) / 2) * 122); });
        ctx.restore();
      }
    });
  };
  // butacas: filas mirando a la pantalla (respaldo hacia +z)
  const red = mat('#b3262f', .75), dark = mat('#2a1016', .8);
  const ROWS = [3.0, 1.5, 0, -1.5, -3.0];
  for (const z of ROWS) for (let i = 0; i < 12; i++) {
    const x = -4.29 + i * .78;
    mk(E.rbox(.7, .9, .16, .07), red, [x, .9, z], [-.1, 0, 0], g);
    mk(E.rbox(.66, .16, .62, .06), red, [x, .5, z - .38], [0, 0, 0], g);
    mk(E.rbox(.08, .5, .7, .03), dark, [x + .39, .55, z - .3], [0, 0, 0], g);
  }
  // luces: la pantalla ilumina la sala; tiras de pasillo
  const scrL = new THREE.PointLight('#d6defc', 0, 20, 1.1); scrL.position.set(0, 3.8, -6.2); g.add(scrL);
  const faceL = new THREE.SpotLight('#cfd8ff', 0, 14, .5, .7, 1.2); faceL.position.set(0, 3.5, -5.5); g.add(faceL); E.scene.add(faceL.target);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) mk(new THREE.BoxGeometry(.1, .02, .5), mat('#ffb347', .4, { emissive: '#ff9d2e', emissiveIntensity: 1.5 }), [s * 5.2, .02, 3 - i * 1.8], [0, 0, 0], g);
  let hemi = null; E.scene.traverse(o => { if (o.isHemisphereLight) hemi = o; });
  const hemiBase = hemi ? hemi.intensity : 1;
  // on: 0..1 (1 = sala a oscuras iluminada por la pantalla). flick añade parpadeo de proyector
  const lights = (on, t = 0, target = null) => {
    if (hemi) hemi.intensity = lerp(hemiBase, .18, on);
    const f = 1 + Math.sin(t * 23) * .06 + Math.sin(t * 7.3) * .05;
    scrL.intensity = 26 * on * f; faceL.intensity = 28 * on * f;
    if (target) faceL.target.position.copy(target); // en coordenadas de mundo
  };
  // palomitas: piezas con física simple desde un punto (Vector3 de mundo)
  const popGeo = new THREE.IcosahedronGeometry(.1, 0), popM = [mat('#fff7e0', .8), mat('#ffe8a3', .8)];
  const POPS = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(popGeo, popM[i % 2]); m.visible = false; E.scene.add(m); return m; });
  const r = E.rng(11), VEL = POPS.map(() => [(r() - .5) * 2.2, 2.6 + r() * 2.4, .4 + r() * 1.2, r() * .12]);
  const popcorn = (t, t0, from) => {
    POPS.forEach((m, i) => {
      const [vx, vy, vz, dl] = VEL[i], d = t - t0 - dl; m.visible = d > 0 && !!from; if (!m.visible) return;
      const y = Math.max(.05, from.y + vy * d - 4.9 * d * d);
      m.position.set(from.x + vx * d, y, from.z + vz * d); m.rotation.set(d * 9 + i, d * 7, 0);
    });
  };
  const reset = () => { lights(0); POPS.forEach(m => m.visible = false); };
  g.rotation.y = Math.PI; // todo lo de arriba se construyó con la pantalla en -z: se da la vuelta
  return { g, screen, lights, popcorn, reset };
})();

// cubo de palomitas para la mano (holdR). tilt: 0 recto … 1 volcado
E.cine.bucket = (tilt = 0) => () => {
  ctx.save(); ctx.translate(0, -30); ctx.rotate(-tilt * 1.5);
  for (let i = 0; i < 7; i++) ell(-42 + i * 14, -62 + (i % 2) * 8, 18, 16, i % 3 ? '#fff4d6' : '#ffe8a3');
  ctx.beginPath(); ctx.moveTo(-52, -55); ctx.lineTo(52, -55); ctx.lineTo(40, 60); ctx.lineTo(-40, 60); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = '#e03131'; for (let i = -3; i < 4; i++) ctx.fillRect(i * 30 - 8, -60, 15, 130); ctx.restore();
  ctx.fillStyle = '#ffd43b'; rrect(-30, -10, 60, 34, 8); ctx.fill(); text('POP', 0, 8, 22, '#c92a2a', { weight: 900 });
  ctx.restore();
};
