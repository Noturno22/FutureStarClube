param(
  [int]$HeroX = 862, [int]$HeroY = 88, [int]$HeroW = 810, [int]$HeroH = 400,
  [int]$StadX = 1318, [int]$StadY = 516, [int]$StadW = 274, [int]$StadH = 114,
  [int]$BallX = 0, [int]$BallY = 620, [int]$BallW = 175, [int]$BallH = 255
)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root "public\images"
New-Item -ItemType Directory -Force -Path $out | Out-Null

function Crop([string]$src, [int]$x, [int]$y, [int]$w, [int]$h, [string]$dest, [int]$quality = 92) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $root $src))
  $rect = New-Object System.Drawing.Rectangle $x, $y, $w, $h
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $w, $h), $rect, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose(); $img.Dispose()
  if ([IO.Path]::GetExtension($dest) -eq ".jpg") {
    $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
    $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $quality)
    $bmp.Save((Join-Path $out $dest), $enc, $ep)
  } else {
    $bmp.Save((Join-Path $out $dest), [System.Drawing.Imaging.ImageFormat]::Png)
  }
  $bmp.Dispose()
  "OK $dest ($w x $h)"
}

function Patch([string]$file, [int]$sx, [int]$sy, [int]$sw, [int]$sh, [int]$dx, [int]$dy, [int]$dw, [int]$dh) {
  $path = Join-Path $out $file
  $orig = [System.Drawing.Bitmap]::FromFile($path)
  $src = New-Object System.Drawing.Rectangle $sx, $sy, $sw, $sh
  $patch = $orig.Clone($src, $orig.PixelFormat)
  $bmp = New-Object System.Drawing.Bitmap $orig.Width, $orig.Height
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($orig, 0, 0, $orig.Width, $orig.Height)
  $dst = New-Object System.Drawing.Rectangle $dx, $dy, $dw, $dh
  $g.DrawImage($patch, $dst, 0, 0, $sw, $sh, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose(); $patch.Dispose(); $orig.Dispose()
  $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
  $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 92)
  $bmp.Save($path, $enc, $ep)
  $bmp.Dispose()
  "PATCH $file"
}

Crop "UI Landing Page.png" $HeroX $HeroY $HeroW $HeroH "hero-players.jpg"
Crop "UI Landing Page.png" $StadX $StadY $StadW $StadH "stadium.jpg"
# limpar botao "Saiba Mais" baked: esticar zona limpa (relvado a esquerda) por cima
Patch "stadium.jpg" 0 0 112 114 110 69 144 45
Crop "UI Landing Page.png" $BallX $BallY $BallW $BallH "ball.png"
Copy-Item (Join-Path $root "logo.png") (Join-Path $out "logo.png") -Force
"OK logo.png"

