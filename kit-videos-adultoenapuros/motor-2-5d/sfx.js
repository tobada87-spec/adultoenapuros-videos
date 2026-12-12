// Pista de efectos 5 s, 48 kHz estéreo, sintetizada (sin coste)
const fs = require('fs');
const SR = 48000, N = SR * 5, L = new Float32Array(N), R = new Float32Array(N);
let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const put = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - Math.max(0, pan)); R[i] += v * (1 + Math.min(0, pan)); } };
const tone = (t0, dur, f0, f1, amp, att = .005, pan = 0, type = 'sin') => { let ph = 0; for (let k = 0; k < dur * SR; k++) { const u = k / (dur * SR), f = f0 * Math.pow(f1 / f0, u); ph += 2 * Math.PI * f / SR; const env = Math.min(1, k / (att * SR)) * Math.pow(1 - u, 2.2); const w = type === 'tri' ? (2 / Math.PI) * Math.asin(Math.sin(ph)) : Math.sin(ph); put(Math.floor(t0 * SR) + k, w * env * amp, pan); } };
const noise = (t0, dur, amp, lp0, lp1, shape = 'dec', pan = 0) => { let y = 0; for (let k = 0; k < dur * SR; k++) { const u = k / (dur * SR), c = lp0 + (lp1 - lp0) * u, a = 1 - Math.exp(-2 * Math.PI * c / SR); y += a * ((rnd() * 2 - 1) - y); const env = shape === 'dec' ? Math.pow(1 - u, 3) : Math.sin(Math.PI * u) ** 2; put(Math.floor(t0 * SR) + k, y * env * amp, pan); } };
// pad suave de fondo
for (let k = 0; k < N; k++) { const t = k / SR, e = Math.min(1, t / .4) * Math.min(1, (5 - t) / .3); const v = .035 * e * (Math.sin(2 * Math.PI * 110 * t) + .6 * Math.sin(2 * Math.PI * 164.8 * t) + .4 * Math.sin(2 * Math.PI * 220.5 * t)); L[k] += v; R[k] += v; }
// notificación (ding-ding)
tone(.55, .35, 1319, 1319, .32); tone(.68, .5, 1760, 1760, .3);
// boom de monedas
tone(1.05, .7, 120, 38, .9, .002); noise(1.05, .5, .55, 3000, 300);
// tintineo de monedas
for (let i = 0; i < 26; i++) { const t = 1.1 + rnd() * 1.3, f = 2600 + rnd() * 2200, p = rnd() * 1.4 - .7; tone(t, .18, f, f * 1.01, .12, .001, p); tone(t, .14, f * 1.48, f * 1.5, .06, .001, p); }
// whoosh (las facturas se las llevan)
noise(2.45, .7, .5, 400, 5000, 'swell'); noise(2.85, .5, .35, 3000, 600, 'swell');
// golpes de factura
[3.25, 3.33, 3.41].forEach((t, i) => { tone(t, .2, 220 - i * 30, 90, .55, .002); noise(t, .08, .3, 2000, 500); });
// golpe del título + "wah wah" triste
tone(3.95, .5, 90, 40, .9, .002); noise(3.95, .25, .45, 4000, 400);
[[4.15, 392], [4.45, 370], [4.75, 349]].forEach(([t, f]) => tone(t, .32, f, f * .97, .22, .02, 0, 'tri'));
// normalizar y escribir WAV
let m = 0; for (let k = 0; k < N; k++) m = Math.max(m, Math.abs(L[k]), Math.abs(R[k])); const g = .89 / m;
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let k = 0; k < N; k++) { buf.writeInt16LE(Math.round(L[k] * g * 32767), 44 + k * 4); buf.writeInt16LE(Math.round(R[k] * g * 32767), 46 + k * 4); }
fs.writeFileSync(process.argv[2], buf); console.log('ok');
