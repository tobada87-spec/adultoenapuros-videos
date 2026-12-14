// Tiempos de palabra SIN API: el texto se conoce, así que se casan las pausas del audio con la puntuación
// (programación dinámica) y dentro de cada frase las palabras se reparten por sílabas.
// uso (dentro de toon3d): node herramientas/tiempos_local.js <mp3> <guion.txt> <salida.json> [words_reales.json para medir el error]
const fs = require('fs'), { spawnSync } = require('child_process');
const [mp3, guionF, outF, refF] = process.argv.slice(2);
const text = fs.readFileSync(guionF, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean).join('\n\n');
const toks = text.split(/\s+/).filter(Boolean);
// sílabas aproximadas (números y siglas como se dicen)
const SPOKEN = { '3.000': 'tres mil', '15': 'quince', '45.000': 'cuarenta y cinco mil', '31': 'treinta y uno', '2026': 'dos mil veintiseis', 'I-R-P-F': 'i erre pe efe', 'IVA': 'iba', 'CERO': 'cero' };
const syl = w => { const c = w.replace(/[¿?¡!.,:;…]/g, ''); const s = (SPOKEN[c] || c).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); return Math.max(1, (s.match(/[aeiouy]+/g) || []).length); };
const weight = toks.map(syl);
const brk = toks.map(w => /[.?!…]$/.test(w) ? 3 : /[,:;]$/.test(w) ? 2 : 0); // pausa esperada tras la palabra
// silencios
const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mp3, '-af', 'silencedetect=noise=-38dB:d=0.09', '-f', 'null', '-'], { encoding: 'utf8' });
const sil = []; let cur = null;
for (const l of r.stderr.split('\n')) { let m; if ((m = l.match(/silence_start: (-?[\d.]+)/))) cur = Math.max(0, +m[1]); if ((m = l.match(/silence_end: ([\d.]+)/)) && cur != null) { sil.push([cur, +m[1]]); cur = null; } }
const dur = +(r.stderr.match(/Duration: (\d+):(\d+):([\d.]+)/) || []).slice(1).reduce((a, x, i) => a + x * [3600, 60, 1][i], 0);
if (cur != null) sil.push([cur, dur]);
const t0 = sil.length && sil[0][0] < .05 ? sil[0][1] : 0;
const tEnd = sil.length && sil[sil.length - 1][1] >= dur - .05 ? sil[sil.length - 1][0] : dur;
const inner = sil.filter(([a, b]) => a > t0 + .05 && b < tEnd - .05);
// puntos de corte candidatos: tras cada palabra con puntuación
const B = []; let acc = 0; const tot = weight.reduce((a, b) => a + b, 0);
toks.forEach((w, i) => { acc += weight[i]; if (brk[i] && i < toks.length - 1) B.push({ i, frac: acc / tot, kind: brk[i] }); });
// DP: cada corte se asigna a un silencio (en orden) o a ninguno; puntúa duración del silencio y cercanía a lo esperado
const N = B.length, M = inner.length, speech = tEnd - t0;
const score = (b, s) => { const [a, e] = inner[s], mid = (a + e) / 2, exp = t0 + b.frac * speech; return Math.min(e - a, .6) * (b.kind === 3 ? 5 : 3.5) - Math.abs(mid - exp) * 1.2; };
const NEG = -1e9, dp = Array.from({ length: N + 1 }, () => new Float64Array(M + 1).fill(NEG)), ch = Array.from({ length: N + 1 }, () => new Int32Array(M + 1));
for (let s = 0; s <= M; s++) dp[0][s] = 0;
for (let b = 1; b <= N; b++) for (let s = 0; s <= M; s++) {
  // dp[b][s]: cortes 1..b usando silencios < s
  let best = NEG, arg = -1;
  if (dp[b - 1][s] > NEG) { best = dp[b - 1][s] - (B[b - 1].kind === 3 ? 1.5 : .3); arg = -1; } // corte sin silencio
  if (s > 0) { if (dp[b][s - 1] > best) { best = dp[b][s - 1]; arg = -2; } const v = dp[b - 1][s - 1] + score(B[b - 1], s - 1); if (v > best) { best = v; arg = s - 1; } }
  dp[b][s] = best; ch[b][s] = arg;
}
const asg = new Array(N).fill(null); { let b = N, s = M; while (b > 0) { const a = ch[b][s]; if (a === -2) s--; else if (a === -1) b--; else { asg[b - 1] = inner[a]; b--; s--; } } }
// tramos de habla entre cortes asignados → reparto por sílabas
const anchors = [{ i: -1, end: t0 }]; B.forEach((b, k) => { if (asg[k]) anchors.push({ i: b.i, start: asg[k][0], end: asg[k][1] }); });
anchors.push({ i: toks.length - 1, start: tEnd });
const words = [];
for (let k = 0; k < anchors.length - 1; k++) {
  const a = anchors[k], z = anchors[k + 1], from = a.i + 1, to = z.i; // palabras from..to
  // silencios internos del tramo (sin puntuación) quitan tiempo, no se reparten
  const segStart = a.end, segEnd = z.start;
  const gaps = inner.filter(([x, y]) => x > segStart + .02 && y < segEnd - .02 && y - x >= .12);
  const iv = []; let p0 = segStart; for (const [x, y] of gaps) { iv.push([p0, x]); p0 = y; } iv.push([p0, segEnd]);
  const spk = iv.reduce((s, [x, y]) => s + y - x, 0);
  const at = (p, isEnd) => { for (const [x, y] of iv) { const L = y - x; if (p < L || (isEnd && p <= L + 1e-9)) return x + p; p -= L; } return segEnd; };
  const W = weight.slice(from, to + 1), tw = W.reduce((x, y) => x + y, 0); let c = 0;
  W.forEach((w, j) => { const d = spk * w / tw; words.push({ text: toks[from + j], type: 'word', start: +at(c, false).toFixed(3), end: +at(c + d, true).toFixed(3) }); c += d; });
}
fs.writeFileSync(outF, JSON.stringify({ text, words }, null, 1));
console.log(`${words.length} palabras, voz ${t0.toFixed(2)}–${tEnd.toFixed(2)} s, ${anchors.length - 2}/${N} cortes casados con pausas`);
if (refF) {
  const ref = JSON.parse(fs.readFileSync(refF, 'utf8')).words.filter(w => !w.type || w.type === 'word');
  if (ref.length !== words.length) console.log('referencia con', ref.length, 'palabras: no comparable'); else {
    const e = words.map((w, i) => Math.abs(w.start - ref[i].start)); e.sort((x, y) => x - y);
    console.log(`error inicio palabra: mediana ${e[e.length >> 1].toFixed(3)} s, p90 ${e[Math.floor(e.length * .9)].toFixed(3)} s, máx ${e[e.length - 1].toFixed(3)} s`);
  }
}
