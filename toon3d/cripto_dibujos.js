// Dibujos propios del vídeo de criptomonedas: el Crypto Bro y la carta de «Don Escamas» (dragón azul inventado).
const line = (pts, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
const curve = (d, fill, stroke, w = 5) => { const p = new Path2D(d); if (fill) { ctx.fillStyle = fill; ctx.fill(p); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(p); } };
const star = (x, y, r, col, rot = 0) => poly([...Array(10)].map((_, i) => { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), col);

/** Moneda inventada: una V con patitas. r = radio */
export function moneda(x, y, r, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(r / 100, r / 100); ctx.rotate(o.rot || 0);
  ell(0, 5, 100, 100, '#a86a08'); const g = ctx.createLinearGradient(-70, -80, 70, 80); g.addColorStop(0, '#ffe58a'); g.addColorStop(.5, '#fcc419'); g.addColorStop(1, '#f0a30a'); ell(0, 0, 98, 98, g);
  ctx.strokeStyle = '#d98e04'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.stroke();
  ctx.rotate(.2); const v = 'M-62,-46 L-26,-46 L0,14 L26,-46 L62,-46 L20,46 L-20,46 Z M-55,-64 h9 v20 h-9 Z M-40,-64 h9 v20 h-9 Z M31,-64 h9 v20 h-9 Z M46,-64 h9 v20 h-9 Z M-14,44 h10 v20 h-10 Z M4,44 h10 v20 h-10 Z';
  ctx.save(); ctx.translate(3, 5); curve(v, '#b87503'); ctx.restore(); curve(v, '#fff', '#fff', 3); ctx.rotate(-.2);
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 89, 3.5, 4.4); ctx.stroke(); ctx.restore();
}

// ---------- Crypto Bro ----------
CAST.criptobro = { skin: '#d99a6c', hair: '#3b2417', style: 'short', top: '#f1f3f5', pants: '#d8c3a5', shoes: '#ffffff',
  ropa() { // chaleco acolchado y cadena con una «?»
    for (const s of [-1, 1]) {
      ctx.save(); ctx.scale(s, 1); const d = 'M26,-404 C60,-404 96,-392 98,-350 L98,-214 Q98,-190 74,-190 L24,-190 C20,-260 20,-330 26,-404 Z'; curve(d, '#5f3dc4'); ctx.clip(new Path2D(d));
      for (let y = -372; y < -190; y += 38) { ell(60, y + 10, 52, 13, 'rgba(255,255,255,.13)'); line([[18, y + 27], [100, y + 24]], '#43269b', 5); }
      line([[26, -400], [22, -190]], '#fcc419', 5); ctx.restore();
    }
    curve('M-40,-398 Q0,-300 40,-398', null, '#f0b429', 8); moneda(0, -328, 32);
  },
  accesorios(t, o) { // tupé engominado, gafas de espejo con la gráfica y perilla
    curve('M-88,-46 C-112,-128 -40,-164 28,-150 C86,-146 116,-106 88,-46 C70,-84 28,-92 -14,-82 C-50,-80 -74,-70 -88,-46 Z', '#3b2417');
    curve('M-66,-92 C-40,-132 20,-136 66,-112 M-50,-84 C-20,-112 30,-114 74,-88', null, 'rgba(255,220,180,.3)', 6);
    ell(0, 101, 17, 9, '#3b2417');
    const cae = o.cae; line([[-92, 0], [92, 0]], '#212529', 9);
    for (const s of [-1, 1]) {
      const g = ctx.createLinearGradient(0, -24, 0, 38); g.addColorStop(0, '#1b2a5e'); g.addColorStop(1, cae ? '#a61e4d' : '#0b7285');
      const p = new Path2D(`M${s * 6},-20 L${s * 72},-24 Q${s * 80},30 ${s * 44},36 Q${s * 10},36 ${s * 6},-20 Z`); ctx.fillStyle = g; ctx.fill(p); ctx.strokeStyle = '#212529'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.stroke(p);
      const x = s * 40 - 24, Y = cae ? [-10, -4, 6, 2, 22] : [20, 8, 13, -2, -12]; line(Y.map((y, i) => [x + i * 12, y]), cae ? '#ff8787' : '#8ce99a', 5);
    }
  } };
const movil = cae => () => { ctx.save(); ctx.translate(0, -34); ctx.fillStyle = '#212529'; rrect(-32, -58, 64, 112, 12); ctx.fill(); ctx.fillStyle = cae ? '#fff0f0' : '#ebfbee'; rrect(-26, -50, 52, 94, 7); ctx.fill();
  const Y = cae ? [-34, -26, -30, 4, 30] : [28, 12, 18, -10, -32]; line(Y.map((y, i) => [-18 + i * 9, y]), cae ? '#e03131' : '#2f9e44', 6); ctx.restore();
  for (const y of [-8, 5, 18]) ell(-27, y - 14, 9, 6, '#d99a6c'); };
/** Opciones listas para E.put / toon: cae = la gráfica se desploma */
export const poseBro = (cae = false, o = {}) => ({ face: cae ? 'worried' : 'grin', armL: 1.0, bendL: 1.45, armR: 1.0, bendR: 1.45, holdL: movil(cae), holdR: movil(cae), cae, sweat: cae, ...o });

// ---------- Don Escamas, dragón azul inventado (centrado, unos 400 px de alto) ----------
export function dragon(x, y, s, t = 0, triste = false) {
  const B = '#4c8dff', D = '#2f62c9', L = '#86b6ff', C = '#fff0c9', O = '#ff9f43';
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 3); ctx.scale(s, s);
  // cola enroscada con penacho de nube
  curve('M70,120 C170,150 212,70 156,34 C120,14 104,62 138,72', null, D, 40); curve('M70,120 C170,150 212,70 156,34 C120,14 104,62 138,72', null, B, 30);
  for (const [a, b, r] of [[138, 72, 22], [120, 58, 17], [146, 52, 17]]) ell(a, b, r, r, '#e3fafc');
  // alitas de hoja
  const f = Math.sin(t * 6) * .12; for (const q of [-1, 1]) { ctx.save(); ctx.scale(q, 1); ctx.translate(70, 34); ctx.rotate(.1 + f + (triste ? .6 : 0)); curve('M0,0 C30,-60 80,-92 138,-96 C132,-74 136,-58 146,-44 C126,-44 112,-34 108,-14 C90,-22 74,-14 66,6 C44,0 20,8 0,26 Z', '#20c997'); curve('M4,8 C40,-40 84,-76 136,-94 M34,-26 C70,-34 110,-42 144,-44 M18,-6 C50,-14 82,-18 106,-14', null, '#12936c', 5); ctx.restore(); }
  for (const q of [-1, 1]) { ell(q * 62, 176, 44, 24, D); ell(q * 60, 172, 40, 21, B); for (const k of [-18, 0, 18]) ell(q * 62 + k, 184, 7, 6, C); }
  // cuerpo
  const g = ctx.createRadialGradient(-30, 40, 10, 0, 80, 130); g.addColorStop(0, L); g.addColorStop(.5, B); g.addColorStop(1, D); ell(0, 86, 98, 104, g); ell(0, 104, 62, 78, C);
  for (const yy of [66, 98, 130]) curve(`M-40,${yy} Q0,${yy + 16} 40,${yy}`, null, '#e8cf8f', 5);
  for (const q of [-1, 1]) { ctx.save(); ctx.translate(q * 80, 66); ctx.rotate(q * (triste ? -.1 : -.75)); ell(0, 24, 20, 38, D); ell(-2, 22, 17, 35, B); ctx.restore(); }
  // cuernos de helado y orejas redondas
  for (const q of [-1, 1]) { ctx.save(); ctx.translate(q * 54, -166); ctx.rotate(q * .3); curve('M-26,26 C-26,-20 -12,-52 14,-80 C20,-40 28,-10 26,26 Z', O); line([[-20, 4], [22, -4]], '#e8590c', 6); line([[-12, -22], [18, -30]], '#e8590c', 6); ctx.restore(); ctx.save(); ctx.scale(q, 1); ctx.translate(108, -96); ctx.rotate(triste ? .55 : 0); curve('M-6,-34 L62,-58 L48,-26 L74,-8 L44,4 L50,32 L-6,28 Z', D); curve('M4,-18 L46,-40 M6,-2 L56,-10 M4,12 L38,20', null, L, 6); ctx.restore(); }
  // cabezón, topos y morro
  const h = ctx.createRadialGradient(-40, -140, 10, 0, -90, 150); h.addColorStop(0, L); h.addColorStop(.5, B); h.addColorStop(1, D); ell(0, -92, 126, 96, h);
  for (const [a, b, k] of [[-24, -176, .8], [0, -184, 1.15], [24, -176, .8]]) curve(`M${a - 15 * k},${b + 14} L${a},${b - 26 * k} L${a + 15 * k},${b + 14} Z`, '#20c997', '#20c997', 6);
  ell(0, -52, 74, 44, C); for (const q of [-1, 1]) ell(q * 16, -72, 6, 5, '#b08d57');
  for (const q of [-1, 1]) { ell(q * 56, -108, 25, 31, '#fff'); ell(q * 52, -104, 17, 23, '#1b2a5e'); ell(q * 52 + 6, -113, 7, 8, '#fff'); ell(q * 52 - 6, -96, 4, 4, '#fff'); ell(q * 92, -70, 17, 11, 'rgba(255,120,140,.55)'); if (triste) line([[q * 34, -150], [q * 74, -138]], D, 9); }
  if (triste) curve('M-26,-34 Q0,-56 26,-34', null, '#5a3d1a', 7); else { curve('M-36,-52 Q0,-6 36,-52 Z', '#7a2331'); ell(0, -34, 14, 7, '#ff8787'); poly([[14, -51], [28, -51], [20, -36]], '#fff'); }
  ctx.restore();
}

// ---------- Yellow Rabbit, conejo inventado: una oreja tiesa y otra doblada, dientes, pañuelo azul ----------
export function conejo(x, y, s, t = 0, triste = false) {
  const B = '#ffe066', D = '#e0a92e', L = '#fff3b0', C = '#fffdf5', R = '#ffb3c1';
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 3); ctx.scale(s, s);
  for (const [a, b, q] of [[98, 128, 30], [120, 112, 22], [122, 138, 22], [104, 104, 20]]) ell(a, b, q, q, C); // rabo de pompón
  // orejas
  const w = Math.sin(t * 2.4) * .05;
  ctx.save(); ctx.translate(-50, -160); ctx.rotate(-.16 + w - (triste ? .95 : 0)); ell(0, -72, 35, 96, D); ell(-3, -72, 30, 91, B); ell(-1, -66, 16, 68, R); ctx.restore();
  ctx.save(); ctx.translate(52, -160); ctx.rotate(.3 - w + (triste ? .75 : 0)); curve('M-30,10 C-40,-50 -34,-104 -4,-112 C36,-120 86,-84 100,-22 C104,2 74,8 64,-14 C56,-38 44,-48 30,-48 C28,-30 30,-10 30,10 Z', B, D, 6); curve('M34,-60 C60,-62 80,-42 86,-16', null, R, 15); ctx.restore();
  // patas largas de conejo
  for (const q of [-1, 1]) { ell(q * 66, 176, 60, 25, D); ell(q * 64, 172, 56, 21, B); ell(q * 92, 172, 18, 12, C); }
  const g = ctx.createRadialGradient(-30, 40, 10, 0, 80, 130); g.addColorStop(0, L); g.addColorStop(.55, B); g.addColorStop(1, D); ell(0, 86, 92, 100, g); ell(0, 112, 58, 66, C);
  // cabeza
  const h = ctx.createRadialGradient(-40, -140, 10, 0, -90, 150); h.addColorStop(0, L); h.addColorStop(.6, B); h.addColorStop(1, D); ell(0, -88, 118, 98, h);
  curve('M-30,-176 C-34,-206 -10,-200 -6,-184 C0,-216 26,-206 18,-182 C36,-196 46,-178 30,-168 Z', B, D, 5);
  for (const q of [-1, 1]) { ell(q * 50, -104, 23, 29, '#fff'); ell(q * 47, -100, 16, 22, '#5c3a1e'); ell(q * 47 + 6, -109, 7, 8, '#fff'); ell(q * 47 - 5, -92, 4, 4, '#fff'); if (triste) line([[q * 30, -148], [q * 68, -134]], '#a87716', 8); }
  // mofletes regordetes con rubor suave (nada de círculos rojos)
  for (const q of [-1, 1]) { ell(q * 80, -48, 46, 38, D); ell(q * 78, -51, 45, 37, B); const m = ctx.createRadialGradient(q * 82, -50, 3, q * 82, -50, 36); m.addColorStop(0, 'rgba(255,140,150,.6)'); m.addColorStop(1, 'rgba(255,140,150,0)'); ell(q * 82, -50, 36, 28, m); ell(q * 78 - 12, -68, 10, 5, 'rgba(255,255,255,.6)', -.4); }
  // hocico, nariz, bigotes y paletas
  if (triste) curve('M-20,-20 Q0,-38 20,-20', null, '#5c3a1e', 7); else { ctx.fillStyle = '#fff'; rrect(-19, -36, 18, 32, 5); ctx.fill(); rrect(1, -36, 18, 32, 5); ctx.fill(); curve('M-19,-34 L-19,-9 Q-19,-4 -14,-4 L-6,-4 Q-1,-4 -1,-9 L-1,-34 M1,-34 L1,-9 Q1,-4 6,-4 L14,-4 Q19,-4 19,-9 L19,-34', null, '#d5c9a5', 3); }
  ell(-25, -48, 32, 23, C); ell(25, -48, 32, 23, C); curve('M-14,-72 Q0,-80 14,-72 Q10,-56 0,-54 Q-10,-56 -14,-72 Z', '#f783ac');
  for (const q of [-1, 1]) for (const k of [-1, 0, 1]) { ell(q * (24 + (k + 1) * 6), -46 + k * 7, 2.6, 2.6, '#c9b68a'); line([[q * 62, -48 + k * 9], [q * 118, -50 + k * 20]], 'rgba(120,85,30,.55)', 3.5); }
  // pañuelo azul
  curve('M-74,6 Q0,38 74,6 Q80,22 70,32 Q0,60 -70,32 Q-80,22 -74,6 Z', '#339af0'); curve('M-24,42 L28,42 L4,88 Z', '#339af0', '#339af0', 8); for (const [a, b] of [[-48, 27], [-16, 38], [18, 38], [50, 27], [3, 60]]) ell(a, b, 5, 5, '#d0ebff');
  // brazos: saluda con uno
  for (const q of [-1, 1]) { ctx.save(); ctx.translate(q * 74, 62); ctx.rotate(q * (triste ? -.1 : q > 0 ? -2.35 + Math.sin(t * 7) * .15 : -.6)); ell(0, 24, 20, 38, D); ell(-2, 22, 17, 35, B); ctx.restore(); }
  ctx.restore();
}
const BICHOS = { conejo: [conejo, '黄色いウサギ', 'Pega unos saltos…', 8, 'Kiiroi Usagi'], dragon: [dragon, 'Don Escamas', 'Estornuda purpurina', -26] };

/** Carta de 600×840 centrada en 0,0. o: { back, t, old, bicho } (old = pasada de moda) */
export function carta(x, y, s, o = {}) {
  const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); if (o.old) ctx.filter = 'saturate(.45) brightness(.9)';
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; ctx.fillStyle = '#fff'; rrect(-300, -420, 600, 840, 44); ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(-280, -400, 280, 400); g.addColorStop(0, '#ff6b6b'); g.addColorStop(1, o.back ? '#20c997' : '#ff922b'); ctx.fillStyle = g; rrect(-282, -402, 564, 804, 32); ctx.fill();
  if (o.back) { ctx.save(); rrect(-282, -402, 564, 804, 32); ctx.clip(); for (let i = -9; i < 10; i++) line([[i * 90 - 420, 430], [i * 90 + 420, -430]], 'rgba(255,255,255,.1)', 26); ctx.restore(); star(0, 0, 190, '#fff'); star(0, 0, 150, '#ffd43b'); ctx.restore(); return; }
  // ventana en arco con montañas y cielo
  ctx.save(); ctx.beginPath(); ctx.roundRect(-246, -366, 492, 560, [240, 240, 28, 28]); ctx.clip(); const k = ctx.createLinearGradient(0, -366, 0, 194); k.addColorStop(0, '#5f3dc4'); k.addColorStop(.55, '#f783ac'); k.addColorStop(1, '#ffe066'); ctx.fillStyle = k; ctx.fillRect(-250, -370, 500, 570);
  for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7 + t * .15; poly([[0, -70], [Math.cos(a) * 700, -70 + Math.sin(a) * 700], [Math.cos(a + .2) * 700, -70 + Math.sin(a + .2) * 700]], 'rgba(255,255,255,.13)'); }
  poly([[-260, 200], [-260, 60], [-150, -30], [-40, 90], [90, -10], [260, 110], [260, 200]], '#845ef7'); ell(0, 190, 330, 70, '#51cf66'); shadow(0, 146, 130, 24, .35); ctx.restore();
  const [pinta, nombre, poder, by, lectura] = BICHOS[o.bicho || 'conejo']; pinta(0, by, o.bicho === 'dragon' ? 1 : .88, t, o.old);
  ctx.fillStyle = '#fff'; rrect(-246, 208, 492, 170, 28); ctx.fill(); text(nombre, 0, lectura ? 250 : 266, lectura ? 56 : 58, '#2b2f45', { weight: 900 }); if (lectura) text(lectura, 0, 303, 34, '#e8590c', { weight: 800 }); text(poder, 0, lectura ? 347 : 332, lectura ? 28 : 34, '#868e96', { weight: 600 });
  ctx.save(); ctx.translate(222, -346); ctx.rotate(.15); star(0, 0, 74, '#fff'); star(0, 0, 62, '#ffd43b'); text('RARA', 0, 4, 25, '#8a5a00', { weight: 900 }); ctx.restore();
  if (!o.old) { ctx.save(); rrect(-300, -420, 600, 840, 44); ctx.clip(); const b = -700 + ((t * 500) % 1700); poly([[b, 430], [b + 120, 430], [b + 480, -430], [b + 360, -430]], 'rgba(255,255,255,.2)'); ctx.restore(); }
  ctx.restore();
}
