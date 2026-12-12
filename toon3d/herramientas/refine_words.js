// Ajusta tiempos aproximados de palabras a los silencios reales: el inicio de cada frase se pega al final del silencio más cercano.
const fs = require('fs'), { spawnSync } = require('child_process');
const [mp3, wfile] = process.argv.slice(2);
const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mp3, '-af', 'silencedetect=noise=-36dB:d=0.1', '-f', 'null', '-'], { encoding: 'utf8' });
const sil = []; let cur = null;
for (const l of r.stderr.split('\n')) { let k; if ((k = l.match(/silence_start: ([\d.]+)/))) cur = +k[1]; if ((k = l.match(/silence_end: ([\d.]+)/)) && cur != null) { sil.push([cur, +k[1]]); cur = null; } }
const W = JSON.parse(fs.readFileSync(wfile, 'utf8')).words;
const anchors = []; // [indice palabra, tiempo real]
let lastT = -1;
for (let i = 0; i < W.length; i++) {
  const boundary = i === 0 || /[.,:;?!…]$/.test(W[i - 1].text);
  if (!boundary) continue;
  const p = W[i].start;
  let best = null, bd = .75;
  for (const [a, b] of sil) { const d = Math.abs(b - p); if (d < bd && b > lastT + .15) { bd = d; best = b; } }
  if (best != null) { anchors.push([i, best]); lastT = best; }
}
const out = W.map(w => ({ ...w }));
for (let k = 0; k < anchors.length; k++) {
  const [i0, t0] = anchors[k]; const next = anchors[k + 1];
  const i1 = next ? next[0] : W.length; const s0 = W[i0].start;
  // fin del tramo: el silencio que empieza antes del siguiente ancla
  let endReal, endPred;
  if (next) { const sb = sil.filter(([a, b]) => b <= next[1] + 1e-3 && a > t0).pop(); endReal = sb ? sb[0] : next[1]; endPred = W[i1 - 1].start + .45; }
  for (let i = i0; i < i1; i++) {
    let t = t0 + (W[i].start - s0);
    if (next && endPred > s0) { const sc = (endReal - t0) / (endPred - s0); if (sc > .6 && sc < 1.6) t = t0 + (W[i].start - s0) * sc; }
    out[i].start = +t.toFixed(3);
  }
}
for (let i = 1; i < out.length; i++) if (out[i].start < out[i - 1].start + .1) out[i].start = +(out[i - 1].start + .1).toFixed(3);
fs.writeFileSync(wfile, JSON.stringify({ words: out }));
console.log('anchors', anchors.length);
console.log(out.map(w => w.start.toFixed(2) + ' ' + w.text).join(' | '));
