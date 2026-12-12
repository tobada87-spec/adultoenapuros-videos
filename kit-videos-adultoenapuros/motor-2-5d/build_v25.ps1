$k = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent  # carpeta raíz del proyecto
$m = "$k\kit-videos-adultoenapuros\motor"; $u = New-Object System.Text.UTF8Encoding $false
$h = [IO.File]::ReadAllText("$m\video02.template.html", $u)
$a = $h.IndexOf('const cv = document.getElementById'); $b = $h.IndexOf('// ---------- fondo y "c' + [char]0x00E1 + 'mara" ----------')
if ($a -lt 0 -or $b -lt 0) { throw "marcadores no encontrados $a $b" }
$helpers = $h.Substring($a, $b - $a)
$html = '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>2,5D demo</title>' +
 '<style>html,body{margin:0;height:100%;background:#07070c;color:#eee;font-family:Segoe UI}body{display:flex;gap:20px;align-items:center;justify-content:center}canvas{height:calc(100vh - 24px);aspect-ratio:9/16;border-radius:14px;background:#000}</style>' +
 '<script type="importmap">{"imports":{"three":"/toon3d/node_modules/three/build/three.module.js","three/addons/":"/toon3d/node_modules/three/examples/jsm/"}}</script></head>' +
 '<body><canvas id="c" width="1080" height="1920"></canvas><p id="st"></p><script>' + "`n" + $helpers + "`n" +
 [IO.File]::ReadAllText("$m\toon_world.js", $u) + "`n" + [IO.File]::ReadAllText("$m\toon_extra.js", $u) + "`n</script>`n" +
 '<script type="module">' + "`n" + [IO.File]::ReadAllText("$k\toon3d\v25.js", $u) + "`n</script></body></html>"
[IO.File]::WriteAllText("$k\toon3d\v25.html", $html, $u); "ok " + $html.Length
