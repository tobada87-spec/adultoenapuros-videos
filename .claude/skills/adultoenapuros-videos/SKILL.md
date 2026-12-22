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
5. **Sin copyright:** nada de personajes, música ni marcas ajenas (ni el Grinch, ni Disney, etc.). Disfraces y personajes originales. Nombrar a un personaje en un chiste (voz o subtítulos) sí se puede, pero **nunca en el título, los hashtags ni la miniatura**, y sin dibujarlo parecido al original.
6. **ElevenLabs solo para voces.** Imágenes, vídeo, música o efectos con ElevenLabs gastan créditos: preguntar antes. El plan es gratuito (10.000 créditos/mes): guiones ajustados y di cuántos créditos gastaste.
7. Nunca metas contraseñas ni crees cuentas: eso lo hace el usuario.

## Tono y guion

- Divertido y fácil: analogías del día a día, humor, cero jerga sin explicar. Como un amigo que te lo cuenta tomando algo. Explicaciones directas: se pueden comparar opciones, pero el vídeo da la respuesta, no termina en «tú eliges».
- **30–45 s** (75–110 palabras). Si da para más, dos vídeos.
- **El tema tiene que quedar claro en el segundo 0**: gancho en los 3 primeros segundos (pregunta o situación que duela) y un título en pantalla desde el primer fotograma.
- Una idea por plano, algo cambia en pantalla cada 2–4 s. Paga lo que promete el gancho.
- Cierre ~2 s: «Guárdalo» / «Sígueme» + frase ligada al tema.
- **Chistes frikis:** intenta meter 1 guiño por vídeo (2 como mucho) a Star Wars, El Señor de los Anillos, Vengadores o Harry Potter. **Solo de palabra o en subtítulos**, con frases propias («Thanos chasquea los dedos… y adiós a media nómina»): nunca dibujar a los personajes ni sus trajes u objetos, imitar voces, copiar diálogos ni usar su música (regla 5). Tiene que entenderse sin haber visto la saga y no tapar la explicación.
- Siglas que se deletrean, con guiones en el texto de la voz: «I-R-P-F». Las que se leen como palabra van en minúscula para que no las deletree: «iva» (nadie dice «i uve a»).
- Guarda cada guion en `guiones/<tema>.md` (estado, fuentes y datos por comprobar), para que lo vea también el socio.

### Lo que funciona (análisis de los 6 primeros vídeos, 19/12/2026)

- **Modelo a copiar: el vídeo de oro, acciones o ETF.** Retuvo el 81 % del vídeo de media, frente al 50–65 % del resto, y es el que más se guarda. Su estructura:
  1. Una decisión con una cifra concreta («tienes 1.000 €…»).
  2. Varias opciones que se comparan.
  3. La respuesta al final.
  4. Una regla corta que merece guardarse.
- **Ganchos:** entre el 50 y el 59 % se quedan. Mejoran con:
  - una pregunta directa sobre el dinero de quien mira («¿Por qué **tu** paga extra es tan pequeña?»);
  - el problema escrito en grande en el primer fotograma;
  - la voz desde el segundo 0, sin silencio;
  - algo moviéndose desde el principio.
- Hacia el segundo 15–20, un aviso para que no se vayan («y lo último es lo que casi nadie sabe…»).
- **Comentarios:** casi ninguno. Cierra con una pregunta concreta («¿Cuánto te quitan a ti de IRPF? Te leo»), no solo «sígueme».
- **La inversión es el tema más buscado** (en TikTok se busca «invertir en acciones en España»).
- La paga extra prometía «3 motivos» y no retuvo: enumerar no basta, tiene que haber una decisión que resolver.

## Ideas y calendario

Las fechas clave del año, los plazos de los autónomos y las ideas pendientes están en `ideas-y-fechas.md`. Al proponer ideas o cuando el usuario proponga una fecha, avisa de lo que se acerca («para esa fecha está la Semana Santa, podríamos hablar de…»).

## Estilo visual (2,5D)

- Vertical 9:16, 1080×1920, 30 fps, MP4 < 10 MB.
- **Alex** (protagonista): pelo castaño de punta, sudadera coral `#ff6b6b`. **Lucía** (la que sabe): gafas, pelo largo caoba, jersey turquesa `#20c997`. Secundarios en `CAST` (`toon3d/lib2d.js`): Hacienda, jefe, SEPE… Se pueden crear nuevos (ver `CAST.duende` en `toon3d/sc_paga.js`).
- Los personajes son recortes 2D tipo pegatina dentro de escenarios 3D (Three.js): sets `salon`, `estudio`, `oficina` (`E.SETS`), cámara que se mueve, monedas/tarjetas 3D, luces.
- Subtítulos palabra a palabra arriba, aviso abajo, barra de progreso: los pone el motor.
- Que nada tape caras, subtítulos ni carteles. **Revisa siempre hojas de capturas** antes de dar un vídeo por bueno.
- **No cambies el diseño de Alex y Lucía.** El 18/12/2026 se probaron los estilos cómic, chibi y plano y se descartaron. Los secundarios nuevos van en el mismo estilo.
- **Zona segura de TikTok** en los vídeos nuevos: aviso arriba y nada importante en la franja de abajo.

## Cómo está montado el repo

| Ruta | Qué es |
|---|---|
| `toon3d/engine25.js` | Motor (`window.E`): `E.shots`, `E.put`, `E.card`, `E.title`, `E.stamp`, `E.tag`, `E.coin`, `E.stack`, `E.burst`, `E.officeSign`, `E.w(palabra, n)`… |
| `toon3d/salon2.js` | Decorado del salón (desde el 22/12/2026) y desenfoque del fondo. El anterior sigue con `?salon=viejo`. |
| `toon3d/sets2.js` | Decorados de oficina y estudio (desde el 22/12/2026). Los anteriores siguen con `?sets=viejo`. |
| `toon3d/personajes2.js` | Dibujo de los personajes (desde el 22/12/2026): boca que sigue la voz (`audio/<id>.wav` y `words.js`) cuando llevan `talk`, dedos, luz y gestos suaves. Sustituye `arm`, `head` y `toon` de `lib2d.js`: los cambios de dibujo se hacen aquí. Los anteriores siguen con `?personajes=viejo`. |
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

- **Dónde (desde el 21/12/2026, por el límite gratis de Metricool):** TikTok con el conector de **Metricool**; YouTube e Instagram con el conector de **Postiz** (integraciones «Adulto En Apuros» de YouTube y «adultoenapuros» de Instagram).
- Horas (Madrid): Instagram Reel 10:00, TikTok 12:00, YouTube Short 16:00 (elegidas el 13/12/2026 según las «mejores horas» de Metricool; revisar cuando haya datos propios). Postiz trabaja en UTC.
- YouTube: no hecho para niños (Postiz no tiene categoría). TikTok: marcar contenido generado con IA. Instagram en Postiz: `post_type` «post» con vídeo = reel.
- El vídeo se sube primero a Google Drive (compartido «cualquiera con el enlace»); se le da a Metricool el enlace `/view` en la publicación de TikTok, y la URL de `static.metricool.com` que devuelve se pasa a Postiz con `uploadFromUrlTool` para YouTube e Instagram.
- Pie: gancho en 1–2 frases + «📌 Guárdalo…» + aviso educativo + 6–8 hashtags (#finanzaspersonales #educacionfinanciera #adultoenapuros + los del tema).
- Después de crear/cambiar publicaciones, compruébalas (`getScheduledPosts` en Metricool, `postsListTool` en Postiz).
- **YouTube Shorts es la red principal** (unas 7.600 visualizaciones en la primera semana, frente a 5.200 en Instagram y 460 en TikTok). Títulos de YouTube: pregunta con cifra (p. ej., «¿1.000 € en oro, acciones o ETF?»).
- Metricool **no trae bien los datos de YouTube**: para analizar, pide capturas de YouTube Studio (Estadísticas → Modo avanzado → Contenido).
- En la descripción de TikTok, mete las palabras que busca la gente (p. ej., «invertir en acciones en España»).

## Revisar si un vídeo dice la verdad

Saca cada afirmación (texto en pantalla y voz), compruébala en fuentes oficiales actuales y devuelve una tabla: afirmación · ✅ Verdadero / ⚠️ Matizable / ❌ Falso · explicación corta. Luego frases a matizar, omisiones importantes y la lista de fuentes con enlaces. Solo verificación, sin consejos de producción salvo que los pidan.
