# Servidor local para ver y renderizar los vídeos: powershell -File toon3d\serve.ps1  →  http://localhost:8765/toon3d/paga.html
param([string]$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path, [int]$Port = 8765)
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
$l.Start()
Write-Output "Serving $Root on http://localhost:$Port/"
while ($l.IsListening) {
  $ctx = $l.GetContext()
  $name = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
  if (-not $name) { $name = 'demo-5s.html' }
  $path = Join-Path $Root $name
  if ($ctx.Request.HttpMethod -eq 'PUT' -and ($name -match '^[\w\-]+\.mp4$' -or $name -match '^frames-demo/(\w+/)?f\d{4}\.jpg$')) {
    $dir = Split-Path $path; if (-not (Test-Path $dir)) { New-Item -ItemType Directory $dir | Out-Null }
    $fs = [IO.File]::Create($path); $ctx.Request.InputStream.CopyTo($fs); $fs.Close(); $ctx.Response.StatusCode = 201
  } elseif ((Test-Path $path -PathType Leaf) -and ((Resolve-Path $path).Path.StartsWith($Root))) {
    $bytes = [IO.File]::ReadAllBytes($path)
    if ($path -like '*.html') { $ctx.Response.ContentType = 'text/html; charset=utf-8' }
    elseif ($path -like '*.js') { $ctx.Response.ContentType = 'text/javascript; charset=utf-8' }
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else { $ctx.Response.StatusCode = 404 }
  $ctx.Response.Close()
}
