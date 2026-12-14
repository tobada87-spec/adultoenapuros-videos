// Saca los tiempos de cada palabra de un MP3 con la API de ElevenLabs (forced alignment; si falla, speech-to-text).
// uso (dentro de toon3d): node herramientas/tiempos_api.js <NN> <guion.txt> [ruta .env]
//   lee voz/daniNN.mp3 → escribe voz/wordsNN.json  (mismo formato que usa edit.js)
const fs = require('fs'), path = require('path');
const [NN, guionF, envF = path.join(__dirname, '..', '..', '.env')] = process.argv.slice(2);
if (!NN || !guionF) { console.error('uso: node herramientas/tiempos_api.js 07 guion.txt [ruta .env]'); process.exit(1); }
if (fs.existsSync(envF)) for (const l of fs.readFileSync(envF, 'utf8').split(/\r?\n/)) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ''); }
const key = process.env.ELEVENLABS_API_KEY; if (!key) { console.error('Falta ELEVENLABS_API_KEY en ' + envF); process.exit(1); }
const mp3 = path.join(__dirname, '..', 'voz', `dani${NN}.mp3`);
const text = fs.readFileSync(guionF, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean).join('\n\n');
const file = () => new Blob([fs.readFileSync(mp3)], { type: 'audio/mpeg' });
const save = (words, via) => {
  fs.writeFileSync(path.join(__dirname, '..', 'voz', `words${NN}.json`), JSON.stringify({ text, words }, null, 1));
  console.log(`voz/words${NN}.json: ${words.length} palabras (vía ${via}), última termina en ${words[words.length - 1].end.toFixed(2)} s`);
};
(async () => {
  let fd = new FormData(); fd.append('file', file(), 'voz.mp3'); fd.append('text', text);
  let r = await fetch('https://api.elevenlabs.io/v1/forced-alignment', { method: 'POST', headers: { 'xi-api-key': key }, body: fd });
  if (r.ok) {
    const j = await r.json();
    return save(j.words.map(w => ({ text: w.text.trim(), type: 'word', start: w.start, end: w.end })).filter(w => w.text), 'forced-alignment');
  }
  console.error('forced-alignment respondió', r.status, (await r.text()).slice(0, 300));
  fd = new FormData(); fd.append('file', file(), 'voz.mp3'); fd.append('model_id', 'scribe_v1'); fd.append('language_code', 'spa'); fd.append('timestamps_granularity', 'word');
  r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': key }, body: fd });
  if (!r.ok) { console.error('speech-to-text respondió', r.status, (await r.text()).slice(0, 300)); process.exit(1); }
  const j = await r.json();
  save(j.words.filter(w => w.type === 'word').map(w => ({ text: w.text, type: 'word', start: w.start, end: w.end })), 'speech-to-text');
})();
