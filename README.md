# Adulto en apuros 😅 — fábrica de vídeos

Vídeos cortos (Reels, TikTok, Shorts) de finanzas personales con **Alex y Lucía** en estilo dibujos 2,5D.
Todo se genera por código: no hay que grabar ni editar.

## Qué hay aquí

| Carpeta / archivo | Qué es |
|---|---|
| `*.mp4` | Vídeos terminados (los `-25d` son la versión actual en 2,5D) |
| `adultoenapuros-banner-*.jpg`, `foto-perfil-*.png` | Banner de YouTube y foto de perfil |
| `video-0X-*.html` | Versiones antiguas (2D) de cada vídeo, se abren en el navegador |
| `toon3d/` | **Motor actual 2,5D** (Three.js) |
| `toon3d/sc_<id>.js` | Guion visual de cada vídeo: planos, carteles, personajes |
| `toon3d/engine25.js`, `lib2d.js` | Motor 3D y dibujo de personajes |
| `toon3d/voz/` | Voces originales de Dani (`daniNN.mp3`) y tiempo de cada palabra (`wordsNN.json`) |
| `toon3d/audio/` | Voz ya montada de cada vídeo (`<id>.wav`), subtítulos (`<id>.words.js`) y efectos (`<id>.sfx.json`) |
| `toon3d/herramientas/` | Scripts auxiliares que se usaron para sacar los tiempos de las palabras |
| `kit-videos-adultoenapuros/` | Kit anterior (motor 2D, ejemplos y `PROMPT.md` con el estilo del canal) |

Vídeos disponibles (`<id>`): `pres` (presentación), `paga` (paga extra), `nomina`, `irpf1`, `irpf2`, `etf`. Además `banner`.

## Instalar (una vez)

Hace falta Windows con PowerShell, y:

```powershell
winget install OpenJS.NodeJS.LTS
winget install Gyan.FFmpeg
```

Después, dentro de la carpeta del proyecto:

```powershell
cd toon3d; npm install
```

## Hacer un vídeo

1. **Servidor local** (déjalo abierto en una ventana):
   ```powershell
   powershell -ExecutionPolicy Bypass -File toon3d\serve.ps1
   ```
2. **Montar la voz** (solo si cambias los cortes en `toon3d/edit.js`):
   ```powershell
   cd toon3d; node edit.js paga
   ```
3. **Generar la página** del vídeo: `powershell -File toon3d\build25.ps1 -Ids paga`
4. Abrir `http://localhost:8765/toon3d/paga.html` en Chrome: se ve el vídeo en directo.
   Para exportar los fotogramas, en la consola del navegador: `renderAll('paga')` (espera a que ponga «HECHO»).
   Se guardan en `frames-demo/paga/`.
5. **Codificar el MP4** con voz y efectos:
   ```powershell
   powershell -File toon3d\enc25.ps1 -Id paga -Out adultoenapuros-paga-extra-25d.mp4
   ```

## Un vídeo nuevo

- Voz: generarla con ElevenLabs (voz de Dani), guardarla en `toon3d/voz/daniNN.mp3` y sacar los tiempos de palabra (`wordsNN.json`, transcripción de ElevenLabs con marcas de tiempo).
- Añadir el plan de cortes en `PLAN` de `toon3d/edit.js`.
- Copiar un `sc_<id>.js` parecido y cambiar planos y carteles.

## Normas del canal

- Siempre con Alex y Lucía, tono cercano y con humor, para cualquier público.
- Todo vídeo lleva el aviso: contenido educativo, no es asesoramiento financiero. Nada de recomendar productos concretos.
- Nada de personajes con copyright.
- Comprobar cifras y normas con fuentes oficiales (Agencia Tributaria, BOE) antes de publicar.
- Las voces de ElevenLabs son para uso en este canal.
