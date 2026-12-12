// Banner de YouTube 2560x1440 (zona segura 1546x423 en el centro)
const { V3 } = E, S = E.SETS;
const BW = 2560, BH = 1440;
const B = window.BANNER = { cam: { p: [0, 2.15, 9.5], q: [0, 2.15, 0] }, alex: [3.2, .3], lucia: [-3.2, .3], s: 1 };
E.shots([{ t: 0, set: 'salon', p: B.cam.p, p2: B.cam.p, q: B.cam.q }]);
const card = (e, s, col) => E.auto(E.card(360, 300, () => { ctx.fillStyle = '#fff'; rrect(10, 10, 340, 280, 40); ctx.fill(); ctx.fillStyle = col; rrect(10, 10, 340, 56, [40, 40, 0, 0]); ctx.fill(); text(e, 180, 141, 110, '#000', { weight: 400 }); text(s, 180, 248, 44, '#1d2340', { weight: 900 }); }, { ppu: 400, billboard: true }));
const TOP = [['🧾', 'Nómina', '#4dabf7', -4.3, 4.1], ['🏛️', 'Renta', '#ffd43b', -4.3, .75], ['📈', 'Invertir', '#20c997', 4.3, 4.1], ['🏠', 'Alquiler', '#cc5de8', 4.3, .75], ['🏦', 'Hipoteca', '#ff922b', 0, 4.4]];
const cards = TOP.map(x => card(x[0], x[1], x[2]));
E.start({
  preview: 1,
  update(t) {
    const wv = WAVE(t), wv2 = WAVE(t + .3);
    E.put('lucia', B.lucia[0], B.lucia[1], { t, face: 'grin', look: 1, armR: wv2[0], bendR: -wv2[1] + .4 }, { set: 'salon', s: B.s });
    E.put('alex', B.alex[0], B.alex[1], { t, face: 'grin', look: -1, armR: wv[0], bendR: wv[1] }, { set: 'salon', s: B.s });
    cards.forEach((c, i) => { E.show(c, 1, .95); c.mesh.position.copy(S.salon).add(V3(TOP[i][3], TOP[i][4], TOP[i][4] < 2 ? 1.2 : .2)); });
  },
});
// composición final del banner
window.makeBanner = async (t = 1.15, guides = false) => {
  E.renderer.setSize(BW, BH, false); E.camera.aspect = BW / BH; E.camera.updateProjectionMatrix();
  E.frame(t);
  const c = document.createElement('canvas'); c.width = BW; c.height = BH; const g = c.getContext('2d');
  g.drawImage(E.renderer.domElement, 0, 0);
  // viñeta suave
  const vg = g.createRadialGradient(BW / 2, BH / 2, 300, BW / 2, BH / 2, 1500); vg.addColorStop(0, 'rgba(6,8,24,0)'); vg.addColorStop(1, 'rgba(6,8,24,.55)'); g.fillStyle = vg; g.fillRect(0, 0, BW, BH);
  // panel central detrás del texto
  const F = FONT;
  const cx = BW / 2;
  g.save(); g.shadowColor = '#0008'; g.shadowBlur = 40; g.shadowOffsetY = 12; g.fillStyle = '#ffd43b'; rr(g, cx - 530, 548, 1060, 230, 56); g.fill(); g.restore();
  g.strokeStyle = '#1d2340'; g.lineWidth = 12; rr(g, cx - 510, 568, 1020, 190, 42); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.textAlign = 'left'; let fs = 112; for (; fs > 60; fs -= 2) { g.font = `900 ${fs}px ${F}`; const a = g.measureText('ADULTO EN APUROS ').width; g.font = `400 ${fs * .86}px ${F}`; if (a + g.measureText('😅').width <= 930) break; } g.font = `900 ${fs}px ${F}`; const wA = g.measureText('ADULTO ').width, wB = g.measureText('EN APUROS ').width; g.font = `400 ${fs * .86}px ${F}`; const wC = g.measureText('😅').width; let x0 = cx - (wA + wB + wC) / 2;
  g.font = `900 ${fs}px ${F}`; g.fillStyle = '#1d2340'; g.fillText('ADULTO ', x0, 668); g.fillStyle = '#e03131'; g.fillText('EN APUROS ', x0 + wA, 668);
  g.font = `400 ${fs * .86}px ${F}`; g.fillText('😅', x0 + wA + wB, 662); g.textAlign = 'center';
  // lema
  g.font = `800 50px ${F}`; g.lineJoin = 'round'; g.strokeStyle = '#0d1030'; g.lineWidth = 14;
  const l1 = 'Lo de ser adulto que nadie te explicó'; g.strokeText(l1, cx, 832); g.fillStyle = '#fff'; g.fillText(l1, cx, 832);
  g.font = `800 42px ${F}`; const l2 = 'Nómina · Renta · Invertir · Alquiler · Hipoteca';
  g.lineWidth = 12; g.strokeText(l2, cx, 898); g.fillStyle = '#ffd43b'; g.fillText(l2, cx, 898);
  if (guides) { g.strokeStyle = '#0f0'; g.lineWidth = 4; g.strokeRect(507, 508, 1546, 423); g.strokeStyle = '#f0f'; g.strokeRect(0, 508, BW, 423); g.strokeStyle = '#0ff'; g.strokeRect(235, 0, 2090, BH); }
  const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .95));
  await fetch('/frames-demo/' + (guides ? 'f9490.jpg' : 'f9491.jpg'), { method: 'PUT', body: b }); return b.size;
};
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
