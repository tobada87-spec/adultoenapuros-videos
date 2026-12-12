# Motor 2,5D (Alex y Lucía 2D dentro de un mundo 3D)

- Requisitos: Node.js y `npm install` en esta carpeta (instala three).
- `v25.js`: escena 3D (salón, cámara, monedas, facturas) + personajes 2D como recortes. Usa las funciones de `../motor/` (toon_world.js, toon_extra.js y la plantilla).
- `build_v25.ps1`: une todo en `v25.html` (cambia la ruta `$k` del principio por la tuya).
- Abrir `v25.html` con un servidor local (serve.ps1), ejecutar `renderAll()` en la consola y unir los fotogramas con ffmpeg:
  `ffmpeg -framerate 60 -i f%04d.jpg -i sfx.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -shortest video.mp4`
- `sfx.js`: genera los efectos de sonido gratis (`node sfx.js sfx.wav`).
- Ejemplo del resultado: `../ejemplos/demo-2-5d.mp4`.
