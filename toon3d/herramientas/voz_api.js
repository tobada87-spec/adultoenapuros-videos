// Genera la voz de Dani con la API de ElevenLabs (alternativa al conector) y sus tiempos de palabra.
// uso (dentro de toon3d): node herramientas/voz_api.js <NN> <guion.txt> [ruta .env]
//   → voz/daniNN.mp3 + voz/wordsNN.json  (mismo formato que usa edit.js)
const fs = require('fs'), path = require('path');
const [NN, guionF, envF = path.join(__dirname, '..', '..', '.env')] = process.argv.slice(2);
if (!NN || !guionF) { console.error('uso: node herramientas/voz_api.js 06 guion.txt [ruta .env]'); process.exit(1); }
if (fs.existsSync(envF)) for (const l of fs.readFileSync(envF, 'utf8').split(/\r?\n/)) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ''); }
const key = process.env.ELEVENLABS_API_KEY; if (!key) { console.error('Falta ELEVENLABS_API_KEY en ' + envF); process.exit(1); }
const voice = process.env.ELEVENLABS_VOICE_ID || 'CdAqYBLnsNjmTqYgD5Ha'; // Dani
const lines = fs.readFileSync(guionF, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const text = lines.join('\n\n');
(async () => {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_MODEL || 'eleven_v4', language_code: 'es' }),
  });
  if (!r.ok) { console.error('ElevenLabs respondió', r.status, (await r.text()).slice(0, 400)); process.exit(1); }
  const j = await r.json(), al = j.alignment, ch = al.characters, st = al.character_start_times_seconds, en = al.character_end_times_seconds;
  const words = []; let cur = null;
  ch.forEach((c, i) => { if (/\s/.test(c)) { if (cur) words.push(cur), cur = null; return; } if (!cur) cur = { text: '', type: 'word', start: st[i], end: en[i] }; cur.text += c; cur.end = en[i]; });
  if (cur) words.push(cur);
  const dir = path.join(__dirname, '..', 'voz'); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `dani${NN}.mp3`), Buffer.from(j.audio_base64, 'base64'));
  fs.writeFileSync(path.join(dir, `words${NN}.json`), JSON.stringify({ text, words }, null, 1));
  console.log(`voz/dani${NN}.mp3 (${en[en.length - 1].toFixed(2)} s), ${words.length} palabras, ${text.length} caracteres (≈ créditos)`);
})();
