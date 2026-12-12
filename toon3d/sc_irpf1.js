// Vídeo: IRPF parte 1 — ¿te suben el sueldo y cobras menos? MITO (escalones)
const { THREE, V3, w } = E, S = E.SETS;
const rise = (t, t0, d = .35) => eBack(P(t, t0, t0 + d));
const T = { menos: w('menos'), es: w('es'), mito: w('mito'), sabes: w('sabes'), irpf: w('irpf'), tranq: w('tranquilo'), nadie: w('nadie'), irpf2: w('irpf', 1), impuesto: w('impuesto'), renta: w('renta'), personas: w('personas'), fisicas: w('fisicas'), traduccion: w('traduccion'), pagas: w('pagas'), ganas: w('ganas'), funciona: w('funciona'), escalones: w('escalones'), primeros: w('primeros'), pagan: w('pagan'), y: w('y'), subes: w('subes'), mas: w('mas'), pero: w('pero'), parte: w('parte'), ese: w('ese'), guardalo: w('guardalo') };
console.log(T);

E.shots([
  { t: 0, set: 'salon', p: [1.4, 2.75, 5.8], p2: [1.1, 2.65, 4.8], q: [.6, 2.7, .6] },
  { t: T.es - .15, set: 'salon', p: [-2.6, 2.4, 7.8], p2: [-1.8, 2.4, 7.0], q: [-.3, 1.9, .2] },
  { t: T.sabes - .1, set: 'salon', p: [1.3, 2.7, 5.4], p2: [1.0, 2.6, 4.6], q: [.6, 2.6, .6] },
  { t: T.tranq - .1, set: 'salon', p: [-1.9, 2.7, 4.9], p2: [-1.6, 2.6, 4.2], q: [-1.15, 2.5, -.2] },
  { t: T.irpf2 - .1, set: 'estudio', p: [0, 2.6, 13.0], p2: [0, 2.4, 12.0], q: [0, 1.1, 0] },
  { t: T.traduccion - .1, set: 'estudio', p: [-1.0, 2.7, 10.2], p2: [-.6, 2.6, 9.4], q: [0, 1.5, -.6] },
  { t: T.funciona - .1, set: 'estudio', p: [-4.5, 4.2, 12.0], p2: [-3.2, 3.8, 11.6], q: [0, 1.2, 0] },
  { t: T.primeros - .1, set: 'estudio', p: [-2.4, 2.6, 8.6], p2: [-2.0, 2.5, 7.8], q: [-1.2, 1.2, 0] },
  { t: T.y - .1, set: 'estudio', p: [-2.0, 3.6, 12.4], p2: [0, 4.0, 12.4], q: [0, 1.8, 0] },
  { t: T.pero - .1, set: 'estudio', p: [0, 3.4, 11.4], p2: [.6, 3.2, 10.4], q: [.2, 1.6, 0] },
  { t: T.guardalo - .1, set: 'salon', p: [0, 2.4, 6.0], p2: [0, 2.9, 8.8], q: [0, 2.0, 0], ease: eOut },
]);

// letras IRPF
const LET = [['I', 'Impuesto', '#ff6b6b'], ['R', 'Renta', '#fcc419'], ['P', 'Personas', '#4dabf7'], ['F', 'Físicas', '#51cf66']];
const letters = LET.map(([l, , c], i) => { const g = new THREE.Group(); g.position.copy(S.estudio).add(V3((i - 1.5) * 1.05, 0, 0)); E.scene.add(g); E.mk(E.rbox(.9, .9, .9, .1), E.mat(c, .6), [0, .45, 0], [0, 0, 0], g); const cd = E.card(300, 300, () => text(l, 150, 160, 220, '#fff', { weight: 900, stroke: 16 }), { ppu: 330 }); cd.mesh.position.set(0, .46, .46); g.add(cd.mesh); return E.auto(g); });
// Hacienda + pila (lo que pagas por lo que ganas)
const bld = E.auto(E.building(S.estudio.clone().add(V3(1.4, 0, -2.0)), 'HACIENDA', .6));
const stack = E.stack(10, S.estudio.clone().add(V3(-.4, 0, .6))); stack.g.scale.setScalar(1.6); E.auto(stack.g);
// escalones
const N = 5, SW = .95, SH = .45;
const stairs = E.auto(E.stairs(N, S.estudio.clone(), { w: SW, h: SH, d: 1.5, cols: ['#51cf66', '#94d82d', '#fcc419', '#ff922b', '#ff6b6b'] }));
const stepTop = i => S.estudio.clone().add(V3((i - (N - 1) / 2) * SW, SH * (i + 1), 0));
const stepStacks = [0, 1, 2, 3].map(i => { const s = E.stack(6, stepTop(i).add(V3(.22, 0, .5)), { r: .2 }); E.auto(s.g); return s; });

E.sfx.push(['boing', .1], ['sad', T.menos - .2], ['boom', T.mito], ['pop', T.irpf], ...[0, 1, 2, 3].map(i => ['thud', T.irpf2 + i * .12]), ...['impuesto', 'renta', 'personas', 'fisicas'].map(k => ['pop', T[k]]), ['coins', T.pagas], ['whoosh', T.funciona], ...[0, 1, 2, 3, 4].map(i => ['thud', T.funciona + .2 + i * .12]), ['coins', T.pagan], ...[0, 1, 2, 3].map(i => ['boing', T.subes + i * .38]), ['coins', T.parte], ['ding', T.guardalo]);

E.start({
  preview: .5,
  update(t) {
    const sh = E.shotAt(t);
    if (sh <= 3 || sh === 10) {
      const o = { t, face: 'shock', look: 0 }; let aR = [.35, -1.9], aL = [.15, 0], hold = null;
      if (sh === 0) { o.face = t < T.menos ? 'worried' : 'shock'; o.sweat = t > T.menos; hold = () => { ctx.save(); ctx.rotate(-.35); ctx.fillStyle = '#1b1e2b'; rrect(-34, -92, 68, 124, 14); ctx.fill(); ctx.fillStyle = '#8cf5c4'; rrect(-28, -85, 56, 108, 9); ctx.fill(); ctx.restore(); }; }
      if (sh === 1) { o.face = 'worried'; o.look = -1; }
      if (sh === 2) { o.face = 'worried'; aR = SCRATCH; o.look = .3; }
      if (sh === 3) { o.face = 'smile'; o.look = -1; }
      if (sh === 10) { o.face = 'grin'; aR = WAVE(t); }
      E.put('alex', .6, .6, { ...o, armR: aR[0], bendR: aR[1], armL: aL[0], bendL: aL[1], holdR: hold }, { set: 'salon' });
      if (sh === 1 || sh === 3 || sh === 10) { const wv = WAVE(t + .3), no = sh === 1 ? Math.sin(t * 10) * .25 : 0; E.put('lucia', -1.15, -.2, { t, face: sh === 3 ? 'smile' : 'grin', talk: sh === 10 ? .3 : .7, look: 1, armR: sh === 10 ? wv[0] : (sh === 1 ? 2.3 + no : SHRUG[0]), bendR: sh === 10 ? -wv[1] + .4 : (sh === 1 ? .5 : SHRUG[1]), armL: sh === 3 ? SHRUG[0] : .1, bendL: sh === 3 ? SHRUG[1] : 0 }, { set: 'salon' }); }
    }
    if (sh === 4) letters.forEach((g, i) => { const t0 = T.irpf2 + i * .12, k = P(t, t0, t0 + .35); g.visible = k > 0; g.position.y = (1 - eOut(k)) * 4 + Math.abs(Math.sin(P(t, t0 + .35, t0 + .7) * Math.PI)) * .12; g.rotation.y = (1 - k) * 1.3; const lit = t > T[['impuesto', 'renta', 'personas', 'fisicas'][i]] - .1; g.scale.setScalar(lit ? 1 + .12 * Math.max(0, 1 - (t - T[['impuesto', 'renta', 'personas', 'fisicas'][i]]) * 4) : 1); });
    if (sh === 5) {
      bld.visible = stack.g.visible = true; stack.set(10 * eOut(P(t, T.traduccion, T.traduccion + .5)) + .001);
      const L = stack.g.children; for (let i = 7; i < 10; i++) { const k = eIO(P(t, T.pagas + (i - 7) * .12, T.pagas + .6 + (i - 7) * .12)); if (k <= 0) continue; const d = stack.g.worldToLocal(S.estudio.clone().add(V3(1.4, 1.0, -1.2))), a = V3(0, .04 + i * .085, 0), m = L[i]; m.position.copy(a.clone().lerp(d, k)); m.position.y += Math.sin(k * Math.PI) * 1.0; m.scale.setScalar(Math.max(.001, 1 - .6 * k)); if (k > .98) m.visible = false; }
      E.put('alex', -2.0, .9, { t, face: t > T.pagas + .3 ? 'worried' : 'smile', look: 1, armR: POINT[0], bendR: POINT[1] }, { set: 'estudio' });
    }
    if (sh >= 6 && sh <= 9) {
      stairs.g.visible = true; stairs.steps.forEach((s, i) => { const k = eOut(P(t, T.funciona + .1 + i * .12, T.funciona + .45 + i * .12)); s.scale.y = Math.max(.001, k); s.visible = k > .01; });
      // Alex sube escalones
      if (sh >= 7) {
        const f = sh === 7 ? 0 : clamp((t - T.subes + .1) / 1.6 * 3), i0 = Math.floor(f), fr = f - i0, a = stepTop(Math.min(i0, 4)), b = stepTop(Math.min(i0 + 1, 4));
        const p = a.clone().lerp(b, eIO(fr)); p.y += Math.sin(fr * Math.PI) * .5; p.sub(S.estudio);
        E.put('alex', p.x, -.45, { t, face: sh === 9 ? 'grin' : (i0 >= 2 ? 'worried' : 'smile'), look: 1, still: true }, { set: 'estudio', y: p.y, s: .62 });
      }
      if (sh === 7) stepStacks[0].set(4 * eOut(P(t, T.pagan - .2, T.pagan + .4)) + .001), stepStacks[0].g.visible = true;
      if (sh === 9) stepStacks.forEach((s, i) => { s.g.visible = true; const t0 = i < 3 ? T.pero : T.parte; s.set((i < 3 ? 4 : 3) * eOut(P(t, t0 + i * .08, t0 + .4 + i * .08)) + .001); });
    }
  },
  overlay(t) {
    const sh = E.shotAt(t);
    if (sh === 0) { E.title(t, -1, ['¿TE SUBEN EL SUELDO', 'Y COBRAS MENOS?'], { y: 640, size: 82, tOut: T.es - .3 }); phoneCard(540, 1520, 800, rise(t, .15) * (1 - P(t, T.es - .4, T.es - .2)), 'Subida de sueldo 🎉', '+100 €/mes'); }
    if (sh === 1) { E.stamp(t, T.mito - .1, 'MITO ❌', 540, 640, { size: 120, rot: -.1 }); E.flash(t, T.mito, .3); }
    if (sh === 2) { const [x, y] = E.proj(E.head('alex')); qmarks(x, y - 260, t, P(t, T.sabes, T.sabes + .6)); E.stamp(t, T.irpf, '¿IRPF?', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 80 }); }
    if (sh === 3) E.stamp(t, T.nadie - .1, 'CASI NADIE 🤷', 540, 600, { col: '#20c997', fg: '#0b2a22', size: 64 });
    if (sh === 4) LET.forEach(([, s], i) => E.tag(t, T[['impuesto', 'renta', 'personas', 'fisicas'][i]] - .05, s, S.estudio.clone().add(V3((i - 1.5) * 1.05, 1.25, .5)), { size: 40, col: LET[i][2] }));
    if (sh === 5) E.title(t, T.traduccion + .3, ['LO QUE PAGAS', 'POR LO QUE GANAS'], { y: 600, size: 84, cols: ['#ff8787', '#69db7c'], shadowCol: '#1d2340' });
    if (sh === 6) E.stamp(t, T.escalones, 'POR ESCALONES', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 70 });
    if (sh >= 7 && sh <= 9) [44, 60, 76, 92, 110].forEach((sz, i) => E.tag(t, sh === 7 ? (i === 0 ? T.pagan : 1e9) : T.y + i * .25, '%', stepTop(i).add(V3(-.25, .25, .8)), { size: sz, col: ['#51cf66', '#94d82d', '#fcc419', '#ff922b', '#ff6b6b'][i] }));
    if (sh === 7) E.stamp(t, T.pagan, 'PAGAN POCO 💚', 540, 600, { col: '#2f9e44', size: 64 });
    if (sh === 8) E.stamp(t, T.mas - .1, 'UN POCO MÁS', 540, 600, { col: '#ff922b', size: 64 });
    if (sh === 9) { E.tag(t, T.parte, 'tu subida', stepTop(3).add(V3(0, .95, .35)), { col: '#ffd43b', size: 52 }); E.stamp(t, T.parte + .3, 'SOLO ESA PARTE PAGA MÁS', 540, 600, { col: '#ffd43b', fg: '#1d2340', size: 54 }); E.stamp(t, T.ese + .2, 'COBRAS MÁS, NO MENOS ✅', 540, 1480, { col: '#2f9e44', size: 50, rot: .04 }); }
    if (sh === 10) E.title(t, T.guardalo - .05, ['🔖 GUÁRDALO', 'y sígueme 👆'], { y: 640, size: 100, cols: ['#ffd43b', '#ffffff'], shadowCol: '#1d2340' });
    if (sh === 10) { E.stamp(t, T.guardalo + .35, 'PARTE 2 👉 ¿CUÁNDO TE CLAVA HACIENDA?', 540, 1440, { col: '#e03131', size: 46, rot: -.04 }); E.stamp(t, T.guardalo + .6, 'muy pronto 👀', 540, 1530, { col: '#1d2340', size: 44, rot: .03 }); }
    if (t < T.es - .2) E.stamp(t, .1, 'PARTE 1', 540, 425, { col: '#1d2340', size: 50, rot: 0 });
  },
});
