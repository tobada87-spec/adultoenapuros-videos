param([string]$Id, [string]$Out)
$ErrorActionPreference = 'Stop'
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
$root = Split-Path $PSScriptRoot -Parent
$frames = Join-Path $root "frames-demo\$Id"
$n = (Get-ChildItem $frames -Filter 'f*.jpg').Count
$dur = $n / 30
$tmp = Join-Path $env:TEMP "enc25_$Id"; New-Item -ItemType Directory -Force $tmp | Out-Null
node (Join-Path $PSScriptRoot 'sfx25.js') (Join-Path $PSScriptRoot "audio\$Id.sfx.json") $dur "$tmp\sfx.wav"
$voice = Join-Path $PSScriptRoot "audio\$Id.wav"
ffmpeg -y -loglevel error -i $voice -i "$tmp\sfx.wav" -filter_complex "[0:a]aformat=channel_layouts=stereo,apad[v];[1:a]volume=0.55[s];[v][s]amix=inputs=2:duration=longest:normalize=0,atrim=0:$dur,alimiter=limit=0.95[a]" -map "[a]" -ar 48000 "$tmp\mix.wav"
# bitrate para <= 9.3 MB
$kbps = [int]((9.3 * 8 * 1024) / $dur - 128)
if ($kbps -gt 6000) { $kbps = 6000 }
ffmpeg -y -loglevel error -framerate 30 -i "$frames\f%04d.jpg" -i "$tmp\mix.wav" -c:v libx264 -preset slow -b:v "${kbps}k" -maxrate "$([int]($kbps*1.3))k" -bufsize "$($kbps*2)k" -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart -shortest $Out
$sz = (Get-Item $Out).Length / 1MB
"{0} frames, {1:N2}s, {2} kbps, {3:N2} MB" -f $n, $dur, $kbps, $sz
