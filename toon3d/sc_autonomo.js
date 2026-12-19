// Vídeo: Autónomo novato — tu factura de 1.210 €, ¿cuánto es TUYO? (2,5D)
import './set_cine.js';
const { THREE, V3 } = E, S = E.SETS, C = E.cine;
E.legalTop = true;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
let LAST = -1; const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const N = w => { const x = WORDS.find(([t, s]) => t > LAST && norm(s) === w); if (!x) { console.error('palabra no encontrada', w); return LAST; } return (LAST = x[0]); };
const T = {
  factura: N('factura'), entran: N('entran'), cuanto: N('cuanto'), gastar: N('gastar'),
  primer: N('primer'), mordisco: N('mordisco'), iva: N('iva'), tuyos: N('tuyos'), hacienda: N('hacienda'), trimestre: N('trimestre'),
  segundo: N('segundo'), irpf: N('irpf'), adelantas: N('adelantas'), veinte: N('veinte'), ganas: N('ganas'),
  tercero: N('tercero'), nadie: N('nadie'), venir: N('venir'), hac2: N('hacienda'), con: N('contraataca'),
  cuota: N('cuota'), ochenta: N('ochenta'), despues: N('despues'), ganes: N('ganes'),
  resultado: N('resultado'), setecientos: N('setecientos'),
  regla: N('regla'), cobres: N('cobres'), aparta: N('aparta'), iva2: N('iva'), trozo: N('trozo'), irpf2: N('irpf'), toca: N('toca'),
  quieres: N('quieres'), escribe: N('escribe'), cuota3: N('cuota'), comentarios: N('comentarios'),
};
console.log(T);
const CIN = T.con + 1.05; // corte al contraplano del cine

// ---------- cámara ----------
E.shots([
  { t: 0, set: 'salon', p: [.3, 2.7, 9.6], p2: [0, 2.6, 8.8], q: [0, 2.45, 0] },
  { t: T.primer - .1, set: 'estudio', p: [0, 2.7, 10.6], p2: [0, 2.6, 9.6], q: [0, 1.7, 0] },
  { t: T.segundo - .1, set: 'estudio', p: [-1.6, 2.8, 9.8], p2: [-1.1, 2.7, 9.0], q: [.2, 1.7, 0] },
  { t: T.tercero - .1, set: 'cine', p: [0, 2.2, -8.6], p2: [0, 2.15, -7.4], q: [0, 3.0, 7], fov: 50 },
  { t: CIN, set: 'cine', p: [-.39, 2.75, 4.6], p2: [-.39, 2.7, 3.9], q: [-.39, 1.95, -1.1], fov: 40 },
  { t: T.cuota - .1, set: 'estudio', p: [-.2, 2.7, 11.0], p2: [-.2, 2.6, 10.2], q: [.2, 1.7, 0] },
  { t: T.resultado - .1, set: 'salon', p: [.2, 2.5, 8.6], p2: [0, 2.4, 7.6], q: [0, 2.0, 0] },
  { t: T.regla - .1, set: 'salon', p: [0, 2.5, 10.0], p2: [0, 2.4, 9.2], q: [0, 2.1, 0] },
  { t: T.quieres - .1, set: 'salon', p: [0, 2.5, 9.6], p2: [0, 2.6, 10.6], q: [0, 2.1, 0], ease: eOut },
]);

// ---------- objetos ----------
// la factura en la mano
const invoice = (k = 0) => () => {
  ctx.save(); ctx.rotate(-.3);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1d2340'; ctx.lineWidth = 4; rrect(-56, -128, 112, 150, 10); ctx.fill(); ctx.stroke();
  text('FACTURA', 0, -100, 17, '#1d2340', { weight: 900 });
  ctx.fillStyle = '#ced4da'; for (let i = 0; i < 3; i++) ctx.fillRect(-40, -78 + i * 16, 80 - i * 14, 6);
  text('1.210 €', 0, -6, 27, k ? '#e03131' : '#2f9e44', { weight: 900 });
  ctx.restore();
};
// lo que te queda: pila de monedas + marcador
// lo que te queda: una moneda gigante a la que Hacienda le pega bocados
const BITES = () => [[T.mordisco + .05, 1000, -.62, 150], [T.irpf, 816, .2, 140], [T.ochenta, 736, .9, 112]]; // [momento, queda, ángulo, tamaño]
const CW2 = 900, CR = 300, CX = 450, CY = 450;
const coinCv = document.createElement("canvas"); coinCv.width = coinCv.height = CW2; const cg = coinCv.getContext("2d");
const coinArt = E.auto(E.card(CW2, CW2, () => {}, { ppu: 360, billboard: true }));
const fmt = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " €";
const biteAt = (a, r) => [CX + Math.cos(a) * (CR + r * .35), CY + Math.sin(a) * (CR + r * .35)];
const drawCoin = (v, n) => {
  cg.clearRect(0, 0, CW2, CW2);
  const gr = cg.createRadialGradient(CX - 90, CY - 110, 40, CX, CY, CR); gr.addColorStop(0, "#fff3bf"); gr.addColorStop(.55, "#fcc419"); gr.addColorStop(1, "#e8a400");
  cg.fillStyle = "#b07800"; cg.beginPath(); cg.arc(CX, CY, CR, 0, 7); cg.fill();
  cg.fillStyle = gr; cg.beginPath(); cg.arc(CX, CY, CR - 18, 0, 7); cg.fill();
  cg.strokeStyle = "#d99a00"; cg.lineWidth = 8; cg.beginPath(); cg.arc(CX, CY, CR - 52, 0, 7); cg.stroke();
  cg.textAlign = "center"; cg.textBaseline = "middle"; cg.fillStyle = "#7a5200";
  cg.font = `900 54px ${FONT}`; cg.fillText("TE QUEDA", CX, CY - 78);
  cg.font = `900 ${v >= 1000 ? 128 : 140}px ${FONT}`; cg.fillText(fmt(v), CX, CY + 40);
  // bocados ya dados: círculo grande + festón de dientes
  cg.globalCompositeOperation = "destination-out";
  BITES().slice(0, n).forEach(([, , a, r]) => { const [x, y] = biteAt(a, r); cg.beginPath(); cg.arc(x, y, r, 0, 7); cg.fill(); for (let i = -2; i <= 2; i++) { const q = a + Math.PI + i * .42; cg.beginPath(); cg.arc(x + Math.cos(q) * r, y + Math.sin(q) * r, r * .2, 0, 7); cg.fill(); } });
  cg.globalCompositeOperation = "source-over";
};
// mandíbulas de dibujo: open 0 = cerradas
const jaws = (x, y, a, open, alpha) => {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.globalAlpha = alpha;
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(0, sd * (open + 34)); if (sd > 0) ctx.scale(1, -1);
    ctx.fillStyle = "#e64980"; ctx.beginPath(); ctx.ellipse(0, -18, 170, 56, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#1d2340"; ctx.lineWidth = 4;
    for (let i = 0; i < 7; i++) { const tx = -150 + i * 50; ctx.beginPath(); ctx.moveTo(tx - 22, -20); ctx.lineTo(tx + 22, -20); ctx.lineTo(tx, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
};
let coinKey = null;
const coinFrame = t => {
  const B = BITES(); let n = 0; for (const [tb] of B) if (t >= tb) n++;
  const v = n ? B[n - 1][1] : 1210;
  let jaw = null; for (const [tb, , a, r] of B) if (t > tb - .32 && t < tb + .35) jaw = [tb, a, r];
  const key = n + "|" + (jaw ? (t * 30 | 0) : "");
  if (key === coinKey) return; coinKey = key;
  drawCoin(v, n);
  coinArt.redraw(() => {
    ctx.drawImage(coinCv, 0, 0);
    if (jaw) { const [tb, a, r] = jaw, [x, y] = biteAt(a, r); const open = t < tb ? lerp(150, 0, eIO(P(t, tb - .32, tb))) : 0, out = P(t, tb + .05, tb + .35); jaws(x + Math.cos(a) * out * 120, y + Math.sin(a) * out * 120, a, open, 1 - out); }
  });
};
const HX = 1.7, toH = () => S.estudio.clone().add(V3(HX, 1.7, .2));
const coinPos = sh => sh === 5 ? [V3(.45, 1.75, 1.0), .7] : [V3(0, 1.95, 1.0), 1];
const bitePos = (i, sh) => { const [p, k] = coinPos(sh), [, , a] = BITES()[i]; return S.estudio.clone().add(p).add(V3(Math.cos(a) * .95 * k, -Math.sin(a) * .95 * k, .1)); };
const mkB = (n, seed, i) => { const b = E.burst(n, bitePos(i, i === 2 ? 5 : 1), { seed, spread: .8, up: [2.4, 3.6], fwd: .3 }); b.coins.forEach(c => E.auto(c.m)); return b; };
const bites = [mkB(8, 4, 0), mkB(8, 9, 1), mkB(5, 2, 2)];
// calendario de la cuota
const cal = E.auto(E.card(420, 440, () => {}, { ppu: 300, lit: true, shadow: true }));
const drawCal = q => { ctx.fillStyle = '#fff'; rrect(10, 10, 400, 420, 36); ctx.fill(); ctx.fillStyle = '#e03131'; rrect(10, 10, 400, 110, 36); ctx.fill(); ctx.fillRect(10, 80, 400, 40); text('CADA MES', 210, 68, 50, '#fff', { weight: 900 }); text(q ? '¿?' : '80 €', 210, 250, q ? 150 : 120, q ? '#e03131' : '#1d2340', { weight: 900 }); text(q ? 'depende' : '1.er año', 210, 370, 50, '#868e96', { weight: 800 }); };
let calQ = null;
// cine: siluetas del público (de espaldas a la cámara del fondo)
const head = spiky => E.auto(E.card(220, 240, () => {
  ell(110, 140, 86, 96, '#4a4466'); ell(110, 140, 80, 90, '#0d0b14'); ctx.fillStyle = '#0d0b14';
  if (spiky) { ctx.beginPath(); ctx.moveTo(28, 120); for (let i = 0; i <= 6; i++) { const x = 28 + i * 27.3; ctx.lineTo(x - 10, 26 + (i % 2) * 22); ctx.lineTo(x + 4, 96); } ctx.lineTo(192, 120); ctx.closePath(); ctx.fill(); }
  ctx.fillRect(60, 200, 100, 40);
}, { ppu: 300 }));
const HEADS = [[-.39, -1.2, true], [1.95, -1.2], [.39, .3], [-1.95, .3], [-1.17, 1.8], [1.17, 1.8], [2.73, 1.8]].map(([x, z, sp]) => { const h = head(sp); h.mesh.position.copy(S.cine).add(V3(x, 1.5, z)); h.mesh.rotation.y = Math.PI; h.mesh.scale.setScalar(1.25); return h; });

// ---------- efectos de sonido ----------
E.sfx.push(['ding', .05], ['pop', T.cuanto], ...BITES().map(([tb]) => ['chomp', tb - .02]), ['coins', T.mordisco + .25], ['coins', T.irpf + .2],
  ['whoosh', T.tercero], ['boom', T.hac2 - .1], ['pop', CIN + .15], ['boing', T.despues],
  ['sad', T.setecientos], ['pop', T.regla], ['pop', T.iva2], ['pop', T.trozo], ['ding', T.toca], ['ding', T.escribe]);

// ---------- cada fotograma ----------
E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    // luces del cine solo en sus planos
    if (sh === 3) C.lights(eIO(P(t, T.tercero, T.venir)), t, S.cine.clone().add(V3(0, 2, 0)));
    else if (sh === 4) C.lights(1, t, S.cine.clone().add(V3(-.39, 1.8, -1.4)));
    else C.lights(0);
    C.screen(t, sh === 3 || sh === 4 ? T.hac2 - .1 : null, ['HACIENDA', 'CONTRAATACA']);

    // SALÓN: la factura
    if (sh === 0) {
      E.put('alex', 0, .6, { t, face: t < T.cuanto ? 'grin' : 'think', armR: HOLD[0], bendR: HOLD[1], holdR: invoice(0), armL: t < T.cuanto ? UP[0] : SCRATCH[0], bendL: t < T.cuanto ? UP[1] : SCRATCH[1] }, { set: 'salon' });
    }
    // ESTUDIO: los mordiscos
    if (sh === 1 || sh === 2 || sh === 5) {
      const [cp, ck] = coinPos(sh); coinArt.mesh.position.copy(S.estudio).add(cp); E.show(coinArt, 1, ck); coinFrame(t);
      const bi = sh === 1 ? 0 : sh === 2 ? 1 : 2, tb = BITES()[bi][0];
      bites[bi].update(t, tb + .02, { suck: [tb + .45, toH] });
      const grab = t > BITES()[sh === 1 ? 0 : sh === 2 ? 1 : 2][0];
      E.put('hacienda', HX, .2, { t, face: grab ? 'grin' : 'smile', talk: .3, look: -1, armL: grab ? REACH[0] : .3, bendL: grab ? REACH[1] : 0, armR: SHRUG[0], bendR: SHRUG[1] }, { set: 'estudio' });
      E.put('alex', -1.7, .5, { t, face: sh === 5 && t > T.despues ? 'worried' : grab ? 'shock' : 'think', sweat: grab, look: 1, armR: grab ? POINT[0] : .2, bendR: grab ? POINT[1] : 0, armL: sh === 5 && t > T.despues ? SCRATCH[0] : .15, bendL: sh === 5 && t > T.despues ? SCRATCH[1] : 0 }, { set: 'estudio' });
      if (sh === 5) {
        cal.mesh.position.copy(S.estudio).add(V3(-.75, 2.0, 1.3)); E.show(cal, rise(t, T.cuota - .05), .7); cal.mesh.rotation.z = Math.sin(t * 2) * .04;
        const q = t > T.despues; if (q !== calQ) { calQ = q; cal.redraw(() => drawCal(q)); }
      }
    }
    // CINE: plano desde el fondo
    if (sh === 3) HEADS.forEach(h => (h.mesh.visible = true));
    // CINE: contraplano, Alex y las palomitas
    if (sh === 4) {
      const k = eOut(P(t, CIN + .05, CIN + .35));
      E.put('alex', -.39, -1.12, { t, face: 'shock', sweat: true, armR: lerp(1.7, .9, k), bendR: lerp(1.5, .3, k), holdR: C.bucket(k), armL: .2, bendL: .3, still: true }, { set: 'cine', y: -.28 });
      C.popcorn(t, CIN + .15, E.hand('alex', 1));
    } else C.popcorn(t, 0, null);
    // SALÓN: resultado
    if (sh === 6) {
      const d = eOut(P(t, T.setecientos, T.setecientos + .3));
      E.put('alex', 0, .6, { t, face: t > T.setecientos ? 'sad' : 'worried', armR: HOLD[0], bendR: HOLD[1], holdR: invoice(1), armL: DOWN[0], bendL: DOWN[1] }, { set: 'salon', y: -.35 * d });
    }
    // SALÓN: la regla
    if (sh === 7) {
      E.put('lucia', .85, .4, { t, face: 'smile', talk: .7, look: -1, armL: POINT[0], bendL: POINT[1] }, { set: 'salon' });
      E.put('alex', -.85, .5, { t, face: t > T.toca ? 'grin' : 'think', look: 1, armR: t > T.toca ? UP[0] : .2, bendR: t > T.toca ? UP[1] : 0 }, { set: 'salon' });
    }
    // SALÓN: pregunta final
    if (sh === 8) {
      const wv = WAVE(t);
      E.put('alex', -.85, .5, { t, face: 'grin', armR: wv[0], bendR: wv[1] }, { set: 'salon' });
      E.put('lucia', .85, .4, { t, face: 'grin', talk: .5, look: -1, armL: UP[0], bendL: UP[1] }, { set: 'salon' });
    }
    E.flashLight.intensity = 0;
  },
  overlay(t) {
    const sh = E.shotAt(t), G = '#2f9e44', Y = { col: '#ffd43b', fg: '#1d2340' };
    // opciones A / B / C
    const opts = (t0, hi) => {
      const k = rise(t, t0); if (k <= 0) return;
      ctx.save(); ctx.translate(540, 1340); ctx.scale(k, k); ctx.translate(-540, -1340);
      ctx.fillStyle = 'rgba(255,255,255,.95)'; rrect(150, 1150, 780, 380, 40); ctx.fill();
      [['A)', '1.210 €'], ['B)', '1.000 €'], ['C)', '736 €']].forEach(([l, v], i) => {
        const y = 1222 + i * 118, on = hi && i === 2, off = hi && i < 2;
        if (on) { ctx.fillStyle = '#d3f9d8'; rrect(175, y - 50, 730, 100, 26); ctx.fill(); }
        text(l, 250, y, 66, off ? '#adb5bd' : '#e03131', { weight: 900 });
        text(v, 560, y, 76, off ? '#adb5bd' : '#1d2340', { weight: 900 });
        if (off) { ctx.fillStyle = '#e03131'; ctx.fillRect(400, y - 4, 320, 9); }
        if (on) text('✅', 820, y, 64, '#000', { weight: 400 });
      });
      ctx.restore();
    };
    const small = () => text('Ejemplo: cliente particular, tarifa plana y sin otros gastos.', 540, 1650, 30, 'rgba(255,255,255,.9)', { weight: 700, stroke: 8 });
    if (sh === 0) { E.title(t, -1, ['1.210 €', '¿CUÁNTO ES TUYO?'], { y: 600, size: 104, cols: ['#ffd43b', '#ffffff'] }); opts(T.cuanto - .1, false); }
    if (sh === 1) { E.stamp(t, T.mordisco - .1, 'MORDISCO 1', 540, 580, { size: 60, rot: -.04, tOut: T.iva - .15 }); E.stamp(t, T.iva - .05, '− 210 € IVA', 540, 580, { size: 66, rot: -.04 }); E.stamp(t, T.tuyos - .1, 'NO ES TUYO', 540, 1450, { ...Y, size: 66, rot: .03 }); small(); }
    if (sh === 2) { E.stamp(t, T.irpf - .05, '− 184 € IRPF', 540, 580, { size: 66, rot: -.04 }); E.stamp(t, T.veinte - .05, '≈ 20 % DE LO QUE GANAS', 540, 1450, { ...Y, size: 54, rot: .03 }); small(); }
    if (sh === 3) E.flash(t, T.hac2 - .1, .25, .3);
    if (sh === 5) { E.stamp(t, T.ochenta - .05, '− 80 € CUOTA', 540, 580, { size: 66, rot: -.04 }); E.stamp(t, T.despues, 'DESPUÉS… DEPENDE', 540, 1450, { ...Y, size: 62, rot: .03 }); small(); }
    if (sh === 6) { E.stamp(t, T.resultado, 'RESULTADO', 540, 520, { col: '#1d2340', size: 70, rot: -.03 }); opts(T.resultado + .1, t > T.setecientos - .1); small(); }
    if (sh === 7) {
      const k = rise(t, T.regla - .05); if (k > 0) {
        ctx.save(); ctx.translate(540, 1240); ctx.scale(k, k); ctx.translate(-540, -1240);
        ctx.fillStyle = 'rgba(255,255,255,.96)'; rrect(70, 1020, 940, 470, 40); ctx.fill();
        ctx.fillStyle = '#ffd43b'; rrect(70, 1020, 940, 110, 40); ctx.fill(); ctx.fillRect(70, 1090, 940, 40);
        text('📌 LA REGLA DEL AUTÓNOMO', 540, 1078, 56, '#1d2340', { weight: 900 });
        [[T.iva2 - .05, 'IVA → apártalo entero'], [T.trozo - .05, 'IRPF → aparta un trozo'], [T.toca - .05, 'Cuota → cada mes']].forEach(([a, s], i) => { const q = rise(t, a); if (q > 0) text(s, 540, 1200 + i * 100, 60, '#1d2340', { weight: 900, scale: q }); });
        ctx.restore();
      }
      E.stamp(t, T.toca, 'ESE DINERO NO SE TOCA', 540, 540, { col: G, size: 60, rot: -.03 });
    }
    if (sh === 8) { E.title(t, T.escribe - .05, ['💬 ESCRIBE «CUOTA»', 'EN COMENTARIOS'], { y: 600, size: 80, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' }); }
  },
});
