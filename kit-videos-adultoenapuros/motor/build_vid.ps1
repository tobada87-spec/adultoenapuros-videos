param([string]$OutHtml, [string]$Scenes, [string]$LinesFile, [string]$Narr, [string]$Mp3, [string]$Cuts, [string]$Title, [string]$Id, [string]$Extra = '')
$d = $PSScriptRoot; $u = New-Object System.Text.UTF8Encoding $false
$h = [IO.File]::ReadAllText("$d\video02.template.html", $u)
$a = $h.IndexOf('// ---------- fondo y "cámara" ----------'); $b = $h.IndexOf('// ---------- línea de tiempo ----------')
$c = $h.IndexOf('// ---------- escenas ----------'); $e = $h.IndexOf('// ---------- composición ----------')
$n = $h.Substring(0, $a) + [IO.File]::ReadAllText("$d\toon_world.js", $u) + "`n" + $h.Substring($b, $c - $b) + [IO.File]::ReadAllText("$d\toon_extra.js", $u) + "`n" + [IO.File]::ReadAllText($Scenes, $u) + "`n" + $h.Substring($e)
$lines = [IO.File]::ReadAllLines($LinesFile, [Text.Encoding]::UTF8) | Where-Object { $_.Trim() }
$js = "const SCRIPT = [`n" + (($lines | ForEach-Object { "  '" + $_.Replace("\", "\\").Replace("'", "\'") + "'," }) -join "`n") + "`n];"
$s1 = $n.IndexOf('const SCRIPT = ['); $s2 = $n.IndexOf('];', $s1) + 2
$n = $n.Substring(0, $s1) + $js + $n.Substring($s2)
$r = @(
  @('background(t, THEMES[i]);', 'background(t, THEMES[i], i);'),
  @('SC[i](lt, sc.len, t);', 'ctx.translate(540, 1050); ctx.scale(1.1, 1.1); ctx.translate(-540, -1050); SC[i](lt, sc.len, t);'),
  @('<title>Vídeo 2 · Oro, acciones o ETF</title>', "<title>$Title</title>"),
  @('<h1>🎬 Oro, acciones o ETF</h1>', "<h1>🎬 $Title</h1>"),
  @("const VIDEO_ID = 'oro-acciones-etf';", "const VIDEO_ID = '$Id';"),
  @("a.download = 'oro-acciones-etf.' + ext;", "a.download = 'adultoenapuros-$Id.' + ext;"),
  @('const DANI_CUTS = [8.72, 25.04, 37.76, 51.37, 71.16, 86.66];', "const DANI_CUTS = [$Cuts];"),
  @('    return processRecording(b, txt, { normalize: false });', "    const pr = processRecording(b, txt, { normalize: false });`n    if (i === SCRIPT.length - 1) { const pad = Math.round(sr * 2.2), nb = ac.createBuffer(1, pr.buf.length + pad, sr); nb.getChannelData(0).set(pr.buf.getChannelData(0)); pr.buf = nb; }`n    return pr;")
)
foreach ($x in $r) { if (-not $n.Contains($x[0])) { "NO: $($x[0])" }; $n = $n.Replace($x[0], $x[1]) }
$dani = if ($Mp3) { "window.DANI_MP3='data:audio/mpeg;base64," + [Convert]::ToBase64String([IO.File]::ReadAllBytes($Mp3)) + "';" } else { 'window.DANI_MP3=null;' }
$o = $n.Replace('/*__NARRACION__*/', [IO.File]::ReadAllText($Narr, $u)).Replace('/*__DANI__*/', $dani)
[IO.File]::WriteAllText($OutHtml, $o, $u)