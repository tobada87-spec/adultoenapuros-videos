// Pista de efectos sintetizada (sin coste): node sfx25.js events.json DURACION out.wav
const fs = require('fs');
const EV = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), DUR = +process.argv[3];
const SR = 48000, N = Math.ceil(SR * DUR), L = new Float32Array(N), R = new Float32Array(N);
let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const put = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };
const tone = (t0, dur, f0, f1, amp, att = .005, pan = 0, type = 'sin') => { let ph = 0; for (let k = 0; k < dur * SR; k++) { const u = k / (dur * SR), f = f0 * Math.pow(f1 / f0, u); ph += 2 * Math.PI * f / SR; const env = Math.min(1, k / (att * SR)) * Math.pow(1 - u, 2.2); const w = type === 'tri' ? (2 / Math.PI) * Math.asin(Math.sin(ph)) : Math.sin(ph); put(Math.floor(t0 * SR) + k, w * env * amp, pan); } };
const noise = (t0, dur, amp, lp0, lp1, shape = 'dec', pan = 0) => { let y = 0; for (let k = 0; k < dur * SR; k++) { const u = k / (dur * SR), c = lp0 + (lp1 - lp0) * u, a = 1 - Math.exp(-2 * Math.PI * c / SR); y += a * ((rnd() * 2 - 1) - y); const env = shape === 'dec' ? Math.pow(1 - u, 3) : Math.sin(Math.PI * u) ** 2; put(Math.floor(t0 * SR) + k, y * env * amp, pan); } };
const FX = {
  cut: t => noise(t - .12, .26, .10, 600, 3500, 'swell'),
  whoosh: t => { noise(t - .1, .6, .32, 400, 5000, 'swell'); noise(t + .25, .4, .2, 3000, 600, 'swell'); },
  ding: t => { tone(t, .35, 1319, 1319, .22); tone(t + .12, .5, 1760, 1760, .2); },
  pop: t => { tone(t, .12, 900, 380, .3, .001); noise(t, .04, .12, 5000, 2000); },
  thud: t => { tone(t, .22, 200, 70, .45, .002); noise(t, .08, .22, 2000, 500); },
  boom: t => { tone(t, .7, 120, 38, .75, .002); noise(t, .45, .4, 3000, 300); },
  coins: t => { for (let i = 0; i < 12; i++) { const tt = t + rnd() * .6, f = 2600 + rnd() * 2200, p = rnd() * 1.4 - .7; tone(tt, .16, f, f * 1.01, .08, .001, p); tone(tt, .12, f * 1.48, f * 1.5, .04, .001, p); } },
  party: t => { tone(t, .15, 600, 1400, .2, .002, -.3); tone(t + .05, .15, 700, 1600, .2, .002, .3); for (let i = 0; i < 18; i++) noise(t + .1 + rnd() * .5, .05, .1, 6000, 3000, 'dec', rnd() * 1.6 - .8); },
  boing: t => tone(t, .35, 220, 520, .22, .003, 0, 'tri'),
  sad: t => [[0, 392], [.28, 370], [.56, 349]].forEach(([d, f]) => tone(t + d, .32, f, f * .97, .16, .02, 0, 'tri')),
  chomp: t => { tone(t, .12, 180, 60, .5, .001); noise(t, .05, .35, 6000, 2500); noise(t + .07, .05, .25, 5000, 2000); noise(t + .13, .04, .18, 4000, 1500); },
  slurp: t => { for (let i = 0; i < 4; i++) noise(t + i * .12, .12, .18, 500, 1800, 'swell'); },
};
// pad suave
for (let k = 0; k < N; k++) { const t = k / SR, e = Math.min(1, t / .6) * Math.min(1, Math.max(0, (DUR - t) / .8)); const v = .022 * e * (Math.sin(2 * Math.PI * 110 * t) + .6 * Math.sin(2 * Math.PI * 164.8 * t) + .4 * Math.sin(2 * Math.PI * 220.5 * t)) * (1 + .15 * Math.sin(t * .9)); L[k] += v; R[k] += v; }
for (const [type, t] of EV) if (FX[type] && t >= 0 && t < DUR) FX[type](Math.max(0, t));
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
const cl = v => Math.max(-1, Math.min(1, v));
for (let k = 0; k < N; k++) { buf.writeInt16LE(Math.round(cl(L[k]) * 32767), 44 + k * 4); buf.writeInt16LE(Math.round(cl(R[k]) * 32767), 46 + k * 4); }
fs.writeFileSync(process.argv[4], buf); console.log('ok', EV.length, 'eventos');
