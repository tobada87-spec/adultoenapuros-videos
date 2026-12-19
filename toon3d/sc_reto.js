// Vídeo: El reto de las 52 semanas (1 de enero de 2027) (2,5D)
const { THREE, V3, mat, mk } = E, S = E.SETS;
E.legalTop = true;
S.monte = V3(300, 0, 0);
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
let LAST = -1; const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const N = w => { const x = WORDS.find(([t, s]) => t > LAST && norm(s) === w); if (!x) { console.error('palabra no encontrada', w); return LAST; } return (LAST = x[0]); };
const T = {
  feliz: N('feliz'), juntas: N('juntas'), cuenta: N('cuenta'), es: N('es'), semana: N('semana'), uno: N('uno'), dos: N('dos'), tres: N('tres'),
  asi: N('asi'), enero: N('enero'), diez: N('diez'), tienes: N('tienes'), ocho: N('ocho'),
  pero: N('pero'), trampa: N('trampa'), diciembre: N('diciembre'), doscientos: N('doscientos'), regalos: N('regalos'),
  truco: N('truco'), reves: N('reves'), semana2: N('semana'), cincuenta: N('cincuenta'), dosA: N('dos'), dosB: N('dos'), uno2: N('uno'), ultima: N('ultima'), uno3: N('uno'),
  gordo: N('gordo'), motivado: N('motivado'), asi2: N('asi'), monte: N('monte'), enero2: N('enero'), fuerzas: N('fuerzas'),
  regla: N('regla'), dificil: N('dificil'), otra: N('otra'), veas: N('veas'),
  apuntas: N('apuntas'), escribe: N('escribe'), comentarios: N('comentarios'),
};
console.log(T);

// ---------- cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [.3, 2.6, 9.6], p2: [0, 2.5, 8.8], q: [0, 2.3, 0] },
  { t: T.es - .1, set: 'estudio', p: [0, 2.7, 10.6], p2: [0, 2.6, 9.8], q: [0, 1.8, 0] },
  { t: T.asi - .1, set: 'estudio', p: [.3, 2.6, 10.2], p2: [.2, 2.5, 9.5], q: [0, 1.8, 0] },
  { t: T.pero - .1, set: 'salon', p: [-.4, 2.5, 9.2], p2: [0, 2.4, 8.4], q: [0, 2.0, 0] },
  { t: T.truco - .1, set: 'estudio', p: [0, 2.7, 10.4], p2: [0, 2.6, 9.6], q: [0, 1.9, 0] },
  { t: T.asi2 - .15, set: 'monte', p: [-1.0, 2.6, 10.8], p2: [.9, 3.1, 10.2], q: [0, 2.7, 0] },
  { t: T.regla - .1, set: 'salon', p: [0, 2.5, 10.0], p2: [0, 2.4, 9.2], q: [0, 2.1, 0] },
  { t: T.apuntas - .15, set: 'salon', p: [0, 2.5, 9.6], p2: [0, 2.6, 10.6], q: [0, 2.1, 0], ease: eOut },
]);

// ---------- disfraces ----------
// gorro de fiesta (Año Nuevo)
const partyHat = () => {
  ctx.save(); ctx.translate(18, -640); ctx.rotate(.18);
  poly([[-62, 30], [62, 30], [0, -150]], '#7048e8');
  ctx.save(); ctx.beginPath(); ctx.moveTo(-62, 30); ctx.lineTo(62, 30); ctx.lineTo(0, -150); ctx.closePath(); ctx.clip();
  ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 16; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-90, -40 + i * 46); ctx.lineTo(90, -90 + i * 46); ctx.stroke(); }
  ctx.restore(); ell(0, -150, 22, 22, '#ff6b6b'); ctx.fillStyle = '#ffd43b'; rrect(-70, 20, 140, 22, 11); ctx.fill();
  ctx.restore();
};
// Alex disfrazado de «mediano» genérico (decisión del usuario, 19/12/2026): peluca rizada, chaleco, capa verde y pies grandes descalzos.
// Sin anillo, sin broche de hoja ni nada copiado de las películas.
CAST.hobbit = { ...CAST.alex, style: 'none', pants: '#7a5230', shoes: CAST.alex.skin, strings: false };
const HAIR = '#4a2f1d';
const shadow0 = window.shadow;
function cloak(t) {
  const w = Math.sin(t * 3) * 12;
  ctx.beginPath(); ctx.moveTo(-70, -420); ctx.bezierCurveTo(-150, -380, -175, -220, -190 + w, -60); ctx.quadraticCurveTo(-100, -40, 0, -52); ctx.quadraticCurveTo(100, -40, 190 + w, -60); ctx.bezierCurveTo(175, -220, 150, -380, 70, -420); ctx.closePath();
  ctx.fillStyle = '#2b8a3e'; ctx.fill(); ctx.strokeStyle = '#1b5e2a'; ctx.lineWidth = 7; ctx.stroke();
  // capucha caída detrás del cuello
  ell(0, -430, 92, 46, '#237a35'); ctx.stroke();
  shadow0(0, 0, 115, 24, .35);
}
function hobbitFront() {
  // chaleco mostaza con botones
  for (const s of [-1, 1]) { poly([[s * 22, -398], [s * 92, -390], [s * 94, -205], [s * 30, -196], [s * 14, -300]], '#c08a1e'); }
  for (let i = 0; i < 3; i++) ell(-30, -360 + i * 50, 7, 7, '#f1d38a');
  // broche redondo sencillo cerrando la capa
  ell(0, -404, 13, 13, '#a87132');
  // la hucha bajo el brazo
  ctx.save(); ctx.translate(118, -250); ctx.scale(.75, .75); pig2D(); ctx.restore();
  // peluca de rizos sobre la cabeza
  ctx.save(); ctx.translate(0, -530);
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; ell(Math.cos(a) * 98, -30 + Math.sin(a) * 80, 30, 28, HAIR); }
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i + .5) / 9 * Math.PI; ell(Math.cos(a) * 62, -58 + Math.sin(a) * 52, 26, 24, shade(HAIR, 1.15)); }
  for (const s of [-1, 1]) { ell(s * 104, 8, 22, 26, HAIR); ell(s * 98, 40, 18, 20, HAIR); }
  ctx.restore();
  // pelo en los pies descalzos
  ctx.strokeStyle = HAIR; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * 40 - 24 + i * 16; ctx.beginPath(); ctx.moveTo(x, -30); ctx.lineTo(x + 6, -46); ctx.stroke(); }
}
// hucha 2D para llevar en la mano
const pig2D = () => {
  ctx.save(); ctx.translate(0, -40);
  ell(-38, 40, 12, 18, '#ff6b8f'); ell(30, 40, 12, 18, '#ff6b8f');
  ell(0, 0, 86, 64, '#ff8fab'); ell(-30, -58, 18, 16, '#ff6b8f'); ell(30, -58, 18, 16, '#ff6b8f');
  ell(78, 6, 20, 24, '#ff6b8f'); ell(72, 0, 4, 6, '#7a2b40'); ell(84, 0, 4, 6, '#7a2b40'); ell(48, -18, 6, 8, '#2b1d1a');
  ctx.fillStyle = '#7a2b40'; rrect(-24, -64, 48, 9, 4); ctx.fill();
  ctx.restore();
};
const putAlex = (x, z, o, opt) => E.put('alex', x, z, { ...o, front: o.hat ? partyHat : null }, opt);

// ---------- decorado: la montaña ----------
{
  const c = document.createElement('canvas'); c.width = 1024; c.height = 768; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 768); [[0, '#1d1238'], [.5, '#5a2a55'], [.8, '#d9480f'], [1, '#f08c00']].forEach(([k, v]) => g.addColorStop(k, v)); x.fillStyle = g; x.fillRect(0, 0, 1024, 768);
  // humo
  x.fillStyle = 'rgba(70,60,80,.55)'; for (const [cx, cy, r] of [[600, 120, 60], [650, 80, 80], [720, 60, 90], [800, 70, 70], [560, 160, 50]]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
  // volcán lejano (genérico)
  x.fillStyle = '#2a1d24'; x.beginPath(); x.moveTo(120, 768); x.lineTo(500, 250); x.lineTo(600, 230); x.lineTo(960, 768); x.closePath(); x.fill();
  x.fillStyle = '#ff922b'; x.beginPath(); x.moveTo(500, 250); x.lineTo(600, 230); x.lineTo(585, 262); x.lineTo(515, 268); x.closePath(); x.fill();
  x.strokeStyle = '#ff6b00'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(560, 262); x.quadraticCurveTo(540, 360, 590, 470); x.stroke();
  // camino en zigzag
  x.strokeStyle = 'rgba(255,212,59,.35)'; x.lineWidth = 6; x.setLineDash([16, 14]); x.beginPath(); x.moveTo(300, 760); x.lineTo(700, 620); x.lineTo(420, 480); x.lineTo(620, 380); x.lineTo(540, 290); x.stroke();
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), new THREE.MeshBasicMaterial({ map: tx, fog: false })); m.position.copy(S.monte).add(V3(0, 1.5, -30)); E.scene.add(m);
}
const TH = .22, SLOPE = Math.tan(TH);
{ // ladera por la que sube Alex
  const box = mk(new THREE.BoxGeometry(34, 1, 10), mat('#6b5040', .95), [0, 0, 0], [0, 0, TH]);
  box.position.copy(S.monte).add(V3(.5 * Math.sin(TH), -.5 * Math.cos(TH), 0));
  [[-1.2, -.6, .35], [.4, -1.4, .25], [2.0, -.4, .4], [3.2, -1.6, .3], [-2.6, -1.8, .3], [1.2, 1.6, .22]].forEach(([x, z, r]) => mk(new THREE.DodecahedronGeometry(r), mat('#4a3a33', .9), [0, 0, 0]).position.copy(S.monte).add(V3(x, x * SLOPE + r * .5, z)));
  const l = new THREE.PointLight('#ffb070', 10, 12, 1.4); l.position.copy(S.monte).add(V3(1, 3, 3)); E.scene.add(l);
}

// ---------- objetos ----------
const PIG = V3(-.1, 0, .9);
const pig = E.piggy(S.estudio.clone().add(PIG), 1.0); E.auto(pig);
const drops = [0, 1, 2].map(() => E.auto(E.coin()));
const stack = E.stack(22, S.estudio.clone().add(V3(1.25, 0, 1.1)), { r: .32 }); E.auto(stack.g);
const gifts = [[-1.5, .9, '#e03131', .9], [1.4, 1.0, '#20c997', .8], [-1.0, 1.6, '#4dabf7', .6], [1.1, 1.7, '#fcc419', .55]].map(([x, z, c, s]) => ({ g: E.auto(E.gift(S.salon.clone().add(V3(x, 0, z)), c, s)), x, z, s }));

// ---------- sonidos ----------
E.sfx.push(['party', .05], ['pop', T.juntas], ['whoosh', T.es - .1],
  ['coins', T.uno + .9], ['coins', T.dos + .7], ['coins', T.tres + .7], ['coins', T.asi + .5], ['coins', T.enero + .5], ['ding', T.ocho],
  ['boing', T.trampa], ['sad', T.doscientos], ['thud', T.regalos],
  ['pop', T.reves], ['pop', T.semana2], ['pop', T.dosB], ['pop', T.ultima], ['ding', T.gordo],
  ['whoosh', T.asi2 - .15], ['pop', T.regla], ['pop', T.dificil], ['pop', T.otra], ['party', T.escribe]);

// semana que va marcando el contador acelerado
const weekAt = t => Math.round(lerp(3, 52, eIO(P(t, T.asi + .3, T.ocho))));
const totalW = n => n * (n + 1) / 2;
const fmt = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';

// ---------- cada fotograma ----------
E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // SALÓN: Feliz 2027
    if (sh === 0) {
      const wv = WAVE(t);
      putAlex(0, .6, { t, face: 'grin', hat: true, armR: wv[0], bendR: wv[1], armL: t > T.juntas ? POINT[0] : UP[0], bendL: t > T.juntas ? POINT[1] : UP[1] }, { set: 'salon' });
    }
    // ESTUDIO: la hucha y las monedas
    if (sh === 1 || sh === 2 || sh === 4) {
      E.show(pig, 1, 1);
      E.put('lucia', 1.55, .3, { t, face: 'smile', talk: .7, look: -1, armL: POINT[0], bendL: POINT[1] }, { set: 'estudio' });
      const surprised = sh === 2 && t > T.tienes;
      E.put('alex', -1.6, .3, { t, face: surprised ? 'shock' : sh === 4 && t > T.gordo ? 'grin' : 'think', look: 1, armR: surprised ? UP[0] : .2, bendR: surprised ? UP[1] : 0 }, { set: 'estudio' });
    }
    if (sh === 1) {
      [T.uno + .7, T.dos + .5, T.tres + .5].forEach((t0, i) => { const k = P(t, t0, t0 + .35); const c = drops[i]; if (k <= 0 || k >= 1) return; c.visible = true; c.position.copy(S.estudio).add(PIG).add(V3(0, 4.2 - k * 2.7, 0)); c.rotation.set(1.57, 0, t * 9); });
    }
    if (sh === 2) { stack.g.visible = true; stack.set(weekAt(t) / 52 * 22); }
    // SALÓN: la trampa de diciembre
    if (sh === 3) {
      gifts.forEach(({ g, x, z, s }, i) => { const k = eBack(P(t, T.regalos - .1 + i * .08, T.regalos + .25 + i * .08)); g.visible = k > 0; g.position.copy(S.salon).add(V3(x, (1 - k) * 3, z)); g.scale.setScalar(Math.max(.001, s)); });
      const late = t > T.doscientos;
      putAlex(0, .6, { t, face: late ? 'shock' : 'worried', sweat: late, armR: late ? SCRATCH[0] : .2, bendR: late ? SCRATCH[1] : 0, armL: .15, bendL: 0 }, { set: 'salon' });
    }
    // MONTAÑA: Alex de mediano sube con la hucha
    if (sh === 5) {
      const k = P(t, T.asi2 - .15, T.regla - .1), x = lerp(-1.8, 1.2, k);
      window.shadow = () => cloak(t);
      try { E.put('hobbit', x, .5, { t, face: t > T.fuerzas ? 'grin' : 'smile', look: 1, walk: t * 9, armR: .35, bendR: .5, armL: t > T.fuerzas ? UP[0] : .25, bendL: t > T.fuerzas ? UP[1] : 0, front: hobbitFront }, { set: 'monte', y: x * SLOPE }); } finally { window.shadow = shadow0; }
    }
    // SALÓN: la regla y el cierre
    if (sh === 6 || sh === 7) {
      const wv = WAVE(t), end = sh === 7;
      E.put('lucia', .85, .4, { t, face: end ? 'grin' : 'smile', talk: end ? .4 : .7, look: -1, armL: end ? UP[0] : POINT[0], bendL: end ? UP[1] : POINT[1] }, { set: 'salon' });
      putAlex(-.85, .5, { t, face: end || t > T.veas ? 'grin' : 'think', hat: end, look: 1, armR: end ? wv[0] : .2, bendR: end ? wv[1] : 0 }, { set: 'salon' });
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t), G = '#2f9e44', Y = { col: '#ffd43b', fg: '#1d2340' };
    const confetti = t0 => { const cols = ['#ffd43b', '#ff6b6b', '#4dabf7', '#51cf66', '#cc5de8', '#fff']; for (let i = 0; i < 70; i++) { const sp = .7 + (i % 7) / 9, y = ((t - t0) * 420 * sp + i * 97) % 2100 - 120, x = (i * 137 + Math.sin(t * 2 + i) * 40) % 1080; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } };
    const panel = (t0, rows, { y0 = 1130, h = 330 } = {}) => {
      const k = rise(t, t0); if (k <= 0) return;
      ctx.save(); ctx.translate(540, y0 + h / 2); ctx.scale(k, k); ctx.translate(-540, -(y0 + h / 2));
      ctx.fillStyle = 'rgba(255,255,255,.96)'; rrect(110, y0, 860, h, 40); ctx.fill();
      rows.forEach(([a, s, col, sz], i) => { const q = rise(t, a); if (q > 0) text(s, 540, y0 + h * (i + .5) / rows.length, sz || 64, col || '#1d2340', { weight: 900, scale: q }); });
      ctx.restore();
    };
    if (sh === 0) {
      confetti(0);
      E.title(t, -1, ['¡FELIZ', '2027! 🎉'], { y: 540, size: 120, cols: ['#ffffff', '#ffd43b'], out: T.juntas - .15 });
      E.title(t, T.juntas - .05, ['1.378 €', '¿SIN DARTE CUENTA?'], { y: 540, size: 100, cols: ['#ffd43b', '#ffffff'] });
    }
    if (sh === 1) {
      E.stamp(t, T.es, 'RETO DE LAS 52 SEMANAS', 540, 560, { ...Y, size: 62, rot: -.03 });
      const w = t > T.tres - .1 ? 3 : t > T.dos - .1 ? 2 : 1;
      if (t > T.semana - .1) panel(T.semana - .1, [[T.semana - .1, `SEMANA ${w} → ${w} €`, '#1d2340', 84]], { y0: 1200, h: 170 });
    }
    if (sh === 2) {
      const n = weekAt(t), done = t > T.ocho - .05;
      panel(T.asi - .1, [[T.asi - .1, `SEMANA ${n}`, '#868e96', 56], [T.asi - .1, `TOTAL: ${fmt(totalW(n))}`, done ? G : '#1d2340', 88]], { y0: 1150, h: 280 });
      E.stamp(t, T.diez - .1, 'ENERO: 10 €', 540, 560, { col: '#1d2340', size: 64, rot: -.04, tOut: T.tienes - .2 });
      E.stamp(t, T.ocho - .05, '✅ 1.378 € EN UN AÑO', 540, 560, { col: G, size: 62, rot: -.04 });
    }
    if (sh === 3) {
      E.stamp(t, T.trampa - .1, '⚠️ LA TRAMPA', 540, 560, { ...Y, size: 66, rot: -.04, tOut: T.diciembre - .1 });
      E.stamp(t, T.doscientos - .1, 'DICIEMBRE: 202 € 🎁', 540, 560, { size: 66, rot: -.04 });
    }
    if (sh === 4) {
      const comp = t > T.gordo - .1;
      E.stamp(t, T.reves - .1, '🔄 AL REVÉS', 540, 560, { ...Y, size: 70, rot: -.04 });
      if (!comp) panel(T.semana2 - .1, [[T.semana2 - .1, 'SEMANA 1 → 52 €'], [T.dosB - .1, 'SEMANA 2 → 51 €'], [T.ultima - .1, 'SEMANA 52 → 1 €']], { y0: 1110, h: 360 });
      else {
        const k = rise(t, T.gordo - .1); ctx.save(); ctx.translate(540, 1290); ctx.scale(k, k); ctx.translate(-540, -1290);
        ctx.fillStyle = 'rgba(255,255,255,.96)'; rrect(70, 1110, 940, 360, 40); ctx.fill();
        text('ENERO', 520, 1165, 40, '#868e96', { weight: 900 }); text('DICIEMBRE', 800, 1165, 40, '#868e96', { weight: 900 });
        [['Normal', '10 €', '202 €', '❌'], ['Al revés', '202 €', '10 €', '✅']].forEach(([a, b, c, m], i) => { const y = 1265 + i * 130; if (i) { ctx.fillStyle = '#d3f9d8'; rrect(90, y - 55, 900, 110, 26); ctx.fill(); } text(a, 230, y, 54, '#1d2340', { weight: 900 }); text(b, 520, y, 62, '#1d2340', { weight: 900 }); text(c, 800, y, 62, i ? G : '#e03131', { weight: 900 }); text(m, 950, y, 48, '#000', { weight: 400 }); });
        ctx.restore();
      }
    }
    if (sh === 5) E.stamp(t, T.enero2 - .1, '💪 LO GORDO, EN ENERO', 540, 560, { ...Y, size: 62, rot: -.04 });
    if (sh === 6) {
      const k = rise(t, T.regla - .05); if (k > 0) {
        ctx.save(); ctx.translate(540, 1240); ctx.scale(k, k); ctx.translate(-540, -1240);
        ctx.fillStyle = 'rgba(255,255,255,.96)'; rrect(70, 1030, 940, 400, 40); ctx.fill();
        ctx.fillStyle = '#ffd43b'; rrect(70, 1030, 940, 110, 40); ctx.fill(); ctx.fillRect(70, 1100, 940, 40);
        text('📌 LA REGLA DEL RETO', 540, 1088, 58, '#1d2340', { weight: 900 });
        [[T.dificil - .05, 'Lo difícil → cuando tienes ganas'], [T.otra - .05, 'A otra cuenta → que no lo veas']].forEach(([a, s], i) => { const q = rise(t, a); if (q > 0) text(s, 540, 1220 + i * 110, 56, '#1d2340', { weight: 900, scale: q }); });
        ctx.restore();
      }
    }
    if (sh === 7) {
      confetti(T.apuntas);
      E.title(t, T.escribe - .05, ['💬 ESCRIBE «RETO»', 'EN COMENTARIOS'], { y: 600, size: 84, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' });
    }
  },
});
