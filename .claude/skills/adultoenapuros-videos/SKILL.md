---
name: adultoenapuros-videos
description: Hace vídeos cortos (Reels/TikTok/Shorts) para @adultoenapuros con Alex y Lucía en 2,5D usando el motor toon3d de este repositorio: guion, comprobación de datos, voz de Dani con ElevenLabs, animación, MP4 y publicación con Metricool. Úsala cuando pidan un vídeo nuevo del canal, cambiar uno existente, revisar si un vídeo dice la verdad, o programar publicaciones.
---

# Vídeos de @adultoenapuros

Canal en español (España) de finanzas y vida adulta: «lo que nadie te explicó de ser adulto» (nómina, renta, IRPF, paga extra, ahorro, inversión, alquiler…). Para **cualquier persona** que quiera verlo (no digas «si tienes más de 20 años»).

Responde siempre en español.

## Reglas que no se saltan

1. **Nada se publica ni se programa sin que el usuario lo vea y diga OK.** Enséñale el guion antes de animar y el MP4 antes de subir.
2. **Aviso en todos los vídeos:** «Contenido educativo. No es asesoramiento financiero.» (el motor lo pinta abajo).
3. **No recomendar productos concretos** (bancos, fondos, brokers) ni dar consejo financiero personalizado.
4. **Datos comprobados:** cifras, porcentajes, plazos y normas se verifican en fuentes oficiales (Agencia Tributaria `sede.agenciatributaria.gob.es`, BOE, Seguridad Social) con fecha de hoy. Si un dato depende del caso, se dice («depende de tu convenio»). Ojo con prórrogas y derogaciones recientes.
5. **Sin copyright:** nada de personajes, música ni marcas ajenas (ni el Grinch, ni Disney, etc.). Disfraces y personajes originales.
6. **ElevenLabs solo para voces.** Imágenes, vídeo, música o efectos con ElevenLabs gastan créditos: preguntar antes. El plan es gratuito (10.000 créditos/mes): guiones ajustados y di cuántos créditos gastaste.
7. Nunca metas contraseñas ni crees cuentas: eso lo hace el usuario.

## Tono y guion

- Divertido y fácil: analogías del día a día, humor, cero jerga sin explicar. Como un amigo que te lo cuenta tomando algo. Explicaciones directas (nada de «elige A o B»).
- **30–45 s** (75–110 palabras). Si da para más, dos vídeos.
- **El tema tiene que quedar claro en el segundo 0**: gancho en los 3 primeros segundos (pregunta o situación que duela) y un título en pantalla desde el primer fotograma.
- Una idea por plano, algo cambia en pantalla cada 2–4 s. Paga lo que promete el gancho.
- Cierre ~2 s: «Guárdalo» / «Sígueme» + frase ligada al tema.
- **Chistes frikis:** intenta meter 1 guiño por vídeo (2 como mucho) a Star Wars, El Señor de los Anillos, Vengadores o Harry Potter. **Solo de palabra o en subtítulos**, con frases propias («Thanos chasquea los dedos… y adiós a media nómina»): nunca dibujar a los personajes ni sus trajes u objetos, imitar voces, copiar diálogos ni usar su música (regla 5). Tiene que entenderse sin haber visto la saga y no tapar la explicación.
- Siglas que se deletrean, con guiones en el texto de la voz: «I-R-P-F».

## Estilo visual (2,5D)

- Vertical 9:16, 1080×1920, 30 fps, MP4 < 10 MB.
- **Alex** (protagonista): pelo castaño de punta, sudadera coral `#ff6b6b`. **Lucía** (la que sabe): gafas, pelo largo caoba, jersey turquesa `#20c997`. Secundarios en `CAST` (`toon3d/lib2d.js`): Hacienda, jefe, SEPE… Se pueden crear nuevos (ver `CAST.duende` en `toon3d/sc_paga.js`).
- Los personajes son recortes 2D tipo pegatina dentro de escenarios 3D (Three.js): sets `salon`, `estudio`, `oficina` (`E.SETS`), cámara que se mueve, monedas/tarjetas 3D, luces.
- Subtítulos palabra a palabra arriba, aviso abajo, barra de progreso: los pone el motor.
- Que nada tape caras, subtítulos ni carteles. **Revisa siempre hojas de capturas** antes de dar un vídeo por bueno.

## Cómo está montado el repo

| Ruta | Qué es |
|---|---|
| `toon3d/engine25.js` | Motor (`window.E`): `E.shots`, `E.put`, `E.card`, `E.title`, `E.stamp`, `E.tag`, `E.coin`, `E.stack`, `E.burst`, `E.officeSign`, `E.w(palabra, n)`… |
| `toon3d/lib2d.js` | Dibujo 2D y personajes (`CAST`, `toon`, `text`, `pill`, `rrect`…). Se regenera con `build25.ps1`. |
| `toon3d/sc_<id>.js` | Un vídeo = un archivo: cámara (`E.shots`), objetos, y qué pasa en cada fotograma. **Copia el más parecido** (`sc_paga.js`, `sc_nomina.js`, `sc_pres.js`, `sc_etf.js`, `sc_irpf1/2.js`). |
| `toon3d/voz/daniNN.mp3` + `wordsNN.json` | Voz original y tiempos de cada palabra (`{"words":[{"text","type":"word","start","end"}]}`). |
| `toon3d/edit.js` | `PLAN[id] = { src:'NN', ranges:[[ini,fin],…] }`: corta tramos de la voz, acorta silencios y escribe `audio/<id>.wav` + `audio/<id>.words.js`. |
| `toon3d/enc25.ps1` | Mezcla voz + efectos (`audio/<id>.sfx.json`) y codifica el MP4. |
| `toon3d/serve.ps1` | Servidor local en `http://localhost:8765` (guarda los fotogramas que manda la página). |

Requisitos: Node, FFmpeg, `cd toon3d; npm install` (ver `README.md`).

## Flujo para un vídeo nuevo

1. **Tema y datos.** Investiga el tema en fuentes oficiales. Apunta las fuentes.
2. **Guion** (una frase por línea) → enséñalo al usuario y **espera su OK**.
3. **Voz** con ElevenLabs (`creative_generate_speech`): voz **«Dani»** (`voice_id CdAqYBLnsNjmTqYgD5Ha`), modelo `eleven_v4`, todo el guion en un audio. Guárdalo como `toon3d/voz/daniNN.mp3` (NN = número nuevo).
4. **Tiempos de palabra:** transcribe el MP3 con marcas de tiempo (`creative_transcribe_audio`, no gasta créditos) y guárdalo como `toon3d/voz/wordsNN.json` con el formato de arriba. Si hace falta, ajusta a los silencios con `toon3d/herramientas/refine_words.js`.
5. **Montaje de voz:** añade `<id>: { src: 'NN', ranges: [[0, fin]] }` a `PLAN` en `toon3d/edit.js` y ejecuta `node edit.js <id>` dentro de `toon3d/`.
6. **Escenas:** crea `toon3d/sc_<id>.js` copiando uno parecido. Ancla todo a palabras con `E.w('palabra', n)` (sin tildes, en minúscula). Genera la página: `powershell -File toon3d\build25.ps1 -Ids <id>`.
7. **Revisar:** arranca `toon3d\serve.ps1`, abre `http://localhost:8765/toon3d/<id>.html` y en la consola usa `sheet([t1,t2,…], 'f94xx.jpg', 4)` para sacar hojas de capturas en `frames-demo/`. Mira cada plano: textos cortados, cosas tapadas, el tema claro al principio.
8. **Render:** `renderAll('<id>')` en la consola y espera a que la página ponga «HECHO n/N». Guarda los efectos: copia el resultado de `sfxList()` en `toon3d/audio/<id>.sfx.json`.
9. **MP4:** `powershell -File toon3d\enc25.ps1 -Id <id> -Out adultoenapuros-<tema>-25d.mp4`. Comprueba duración, que pese < 10 MB y que la voz va con la imagen.
10. **Enseña el MP4** al usuario y espera OK.

## Publicar (solo con OK)

- Con el conector de **Metricool**: Instagram Reel 10:00, TikTok 12:00, YouTube Short 16:00 (hora de Madrid; horario elegido el 13/12/2026 según las «mejores horas» de Metricool; revisar cuando haya datos propios). YouTube: no hecho para niños, categoría Educación. TikTok: marcar contenido generado con IA.
- El vídeo se sube primero a Google Drive (compartido «cualquiera con el enlace»); se le da a Metricool el enlace `/view` en la primera publicación y luego se reutiliza la URL de `static.metricool.com` que devuelve para las otras dos.
- Pie: gancho en 1–2 frases + «📌 Guárdalo…» + aviso educativo + 6–8 hashtags (#finanzaspersonales #educacionfinanciera #adultoenapuros + los del tema).
- Después de crear/cambiar publicaciones, compruébalas con `getScheduledPosts`.

## Revisar si un vídeo dice la verdad

Saca cada afirmación (texto en pantalla y voz), compruébala en fuentes oficiales actuales y devuelve una tabla: afirmación · ✅ Verdadero / ⚠️ Matizable / ❌ Falso · explicación corta. Luego frases a matizar, omisiones importantes y la lista de fuentes con enlaces. Solo verificación, sin consejos de producción salvo que los pidan.
