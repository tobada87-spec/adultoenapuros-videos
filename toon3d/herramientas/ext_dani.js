// Extrae DANI_MP3 de la página 2D y escribe dani02.mp3 + words02.json (tiempos absolutos)
const fs = require('fs'), { spawnSync } = require('child_process');
const [src, segsFile, outDir] = process.argv.slice(2);
const t = fs.readFileSync(src, 'utf8');
const m = t.match(/window\.DANI_MP3\s*=\s*['"]data:audio\/[a-z0-9]+;base64,([A-Za-z0-9+/=]+)/);
if (!m) throw 'no DANI_MP3';
const mp3 = `${outDir}/dani02.mp3`; fs.writeFileSync(mp3, Buffer.from(m[1], 'base64'));
const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mp3, '-af', 'silencedetect=noise=-38dB:d=0.12', '-f', 'null', '-'], { encoding: 'utf8' });
const sil = []; let cur = null;
for (const l of r.stderr.split('\n')) { let k; if ((k = l.match(/silence_start: ([\d.]+)/))) cur = +k[1]; if ((k = l.match(/silence_end: ([\d.]+)/)) && cur != null) { sil.push([cur, +k[1]]); cur = null; } }
const segs = JSON.parse(fs.readFileSync(segsFile, 'utf8'));
const words = [];
for (const s of segs) {
  // primer instante con voz a partir del corte
  let start = s.off; const ss = sil.find(([a, b]) => start >= a - .01 && start <= b); if (ss) start = ss[1];
  for (const [tt, w] of s.words) words.push({ text: w, type: 'word', start: +(start + tt).toFixed(3) });
}
fs.writeFileSync(`${outDir}/words02.json`, JSON.stringify({ words }));
console.log('mp3 bytes', fs.statSync(mp3).size, 'words', words.length);
console.log(words.map(w => w.start.toFixed(2) + ' ' + w.text).join(' | '));
