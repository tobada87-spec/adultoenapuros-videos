// node align.js <mp3> <mp4> <cuts comma> -> prints JSON offsets per scene
const { execFileSync } = require('child_process');
const [mp3, mp4, cutsArg] = process.argv.slice(2);
const SR = 8000;
function pcm(f) {
  const buf = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const a = new Int16Array(buf.buffer, buf.byteOffset, buf.length / 2);
  // envelope at 100 Hz
  const hop = SR / 100, n = Math.floor(a.length / hop), e = new Float64Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < hop; j++) { const v = a[i * hop + j]; s += v * v; } e[i] = Math.sqrt(s / hop); }
  return e;
}
const A = pcm(mp3), B = pcm(mp4);
const cuts = [0, ...cutsArg.split(',').map(Number), A.length / 100];
let prev = 0; const out = [];
for (let i = 0; i < cuts.length - 1; i++) {
  const s = Math.round(cuts[i] * 100), e = Math.round(cuts[i + 1] * 100);
  const seg = A.slice(s, e); const m = seg.reduce((x, y) => x + y, 0) / seg.length;
  let best = -1e18, bo = 0;
  for (let o = Math.round(prev * 100) - 30; o <= Math.round(prev * 100) + 250; o++) {
    let c = 0, nb = 0;
    for (let k = 0; k < seg.length; k++) { const j = s + k + o; if (j < 0 || j >= B.length) continue; c += (seg[k] - m) * B[j]; nb++; }
    if (nb > seg.length * 0.9 && c > best) { best = c; bo = o; }
  }
  prev = bo / 100; out.push(+prev.toFixed(2));
}
console.log(JSON.stringify(out));
