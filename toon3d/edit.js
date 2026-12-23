// Montaje del audio: coge tramos del audio original, acorta silencios largos y recalcula los tiempos de cada palabra.
// uso: node edit.js <id>   → escribe audio/<id>.wav y audio/<id>.words.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SRC = path.join(__dirname, 'voz');   // voces originales de Dani (daniNN.mp3) y tiempos (wordsNN.json)
const WORDS = SRC;
const PLAN = {
  inocentes: { src: '11', ranges: [[0, 15.85], [15.85, 49.52]], gap: 1.15, tail: 2.3 },
  miedo: { src: '10', ranges: [[0, 56.6]] },
  coche: { src: '07', ranges: [[0, 41.44]] },
  loteria: { src: '08', ranges: [[0, 46.5]] },
  cuentas: { src: '09', ranges: [[0, 63.6]] },
  paga: { src: '03', ranges: [[4.2, 53.6]] },
  nomina: { src: '04', ranges: [[0, 9.9], [13.05, 51.85]] },
  irpf1: { src: '05', ranges: [[28.3, 32.56], [0, 4.5], [7.95, 26.75], [73.82, 75.5]] },
  irpf2: { src: '05', ranges: [[5.15, 7.75], [32.75, 75.5]] },
  pres: { src: '00', ranges: [[7.6, 14.55], [14.95, 21.08], [5.35, 7.3], [21.5, 24.68], [25.0, 35.15], [35.5, 38.98], [39.4, 45.45]] },
  reto: { src: '15', ranges: [[0, 54.16]] },
  autonomo: { src: '14', ranges: [[0, 23.10], [23.10, 25.00], [25.00, 52.09]], gap: .5, gaps: [.5, 1.5] },
  rebajas: { src: '16', ranges: [[0, 16.3], [16.3, 34.8]], gaps: [2.0], tail: 1.6 },
  etf: { src: '02', ranges: [[0, 7.45], [8.95, 9.5], [12.7, 16.6], [20.8, 24.75], [25.3, 28.5], [32.9, 37.45], [38.0, 47.85], [51.6, 67.35], [78.8, 86.42], [86.9, 88.34]] },
};
const id = process.argv[2], plan = PLAN[id];
const mp3 = plan.mp3 || `${SRC}/dani${plan.src}.mp3`;
// silencios
const r = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mp3, '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'], { encoding: 'utf8' });
const sil = []; let cur = null;
for (const l of r.stderr.split('\n')) { let m; if ((m = l.match(/silence_start: ([\d.]+)/))) cur = +m[1]; if ((m = l.match(/silence_end: ([\d.]+)/)) && cur != null) { sil.push([cur, +m[1]]); cur = null; } }
const inSil = t => sil.find(([a, b]) => t >= a && t <= b);
// tramos → piezas (quitando el centro de los silencios largos)
const KEEP = .12, MAXS = .26, GAP = plan.gap ?? .2; const pieces = [];
for (let [s, e] of plan.ranges) {
  const ss = inSil(s); if (ss) s = Math.max(s, ss[1] - .1);
  const se = inSil(e); if (se) e = Math.min(e, se[0] + .12);
  let a = s;
  for (const [x, y] of sil) { if (x <= s || y >= e) continue; if (y - x > MAXS) { pieces.push([a, x + KEEP]); a = y - KEEP; } }
  pieces.push([a, e]); pieces.push(null); // null = separación entre tramos
}
pieces.pop();
// mapa fuente→salida
const gapAt = i => plan.gaps?.[i] ?? GAP; // pausa tras cada tramo (gaps la cambia una a una)
const map = []; let out = 0, sepN = 0;
for (const p of pieces) { if (!p) { out += gapAt(sepN++); continue; } map.push({ a: p[0], b: p[1], o: out }); out += p[1] - p[0]; }
const DUR = out;
const wj = JSON.parse(fs.readFileSync(`${WORDS}/words${plan.src}.json`, 'utf8')); const words = (wj.words || wj).filter(x => !x.type || x.type === 'word');
const outWords = [];
for (const m of map) for (const w of words) { if (w.start >= m.a - .02 && w.start < m.b - .05) outWords.push([+(m.o + Math.max(0, w.start - m.a)).toFixed(3), w.text.replace(/I-R-P-F/, 'IRPF').replace(/I-V-A/, 'IVA')]); }
outWords.sort((x, y) => x[0] - y[0]);
// audio
fs.mkdirSync('audio', { recursive: true });
const parts = map.map((m, i) => `[0:a]atrim=${m.a.toFixed(3)}:${m.b.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st=${(m.b - m.a - .01).toFixed(3)}:d=0.01[p${i}]`);
const segs = []; let idx = 0; let k = 0;
for (const p of pieces) { if (!p) { segs.push(`[s${k}]`); k++; continue; } segs.push(`[p${idx++}]`); }
const sils = []; for (let i = 0; i < k; i++) sils.push(`anullsrc=r=44100:cl=mono,atrim=0:${gapAt(i)}[s${i}]`);
const fc = [...parts, ...sils, `${segs.join('')}concat=n=${segs.length}:v=0:a=1,loudnorm=I=-15:TP=-1.5:LRA=9[out]`].join(';');
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, '-filter_complex', fc, '-map', '[out]', '-ar', '48000', '-ac', '1', `audio/${id}.wav`]);
fs.writeFileSync(`audio/${id}.words.js`, `window.WORDS=${JSON.stringify(outWords)};window.VDUR=${(DUR + (plan.tail ?? .9)).toFixed(2)};`);
console.log(id, 'dur', DUR.toFixed(2), 'pieces', map.length, 'words', outWords.length);
