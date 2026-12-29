# Verifies that every published screen exists and that internal links resolve.
# Purpose: navigation smoke test for the static prototype.
# Exit code is non-zero when a required file or link is missing.

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$mapPath = Join-Path $PSScriptRoot "screen-map.csv"
$screensOut = Join-Path $projectRoot "src\screens"
$failures = New-Object System.Collections.Generic.List[string]

$rows = Import-Csv -Path $mapPath
if ($rows.Count -ne 105) {
  $failures.Add("El mapa debe declarar 105 pantallas de origen y declara $($rows.Count).")
}

foreach ($row in $rows) {
  $htmlPath = Join-Path $screensOut ($row.route + "\" + $row.file)
  if (-not (Test-Path $htmlPath)) {
    $failures.Add("Falta la pantalla publicada: $htmlPath")
  }
}

$indexPath = Join-Path $projectRoot "index.html"
if (-not (Test-Path $indexPath)) {
  $failures.Add("Falta index.html")
}

$htmlFiles = Get-ChildItem -Path $screensOut -Recurse -Filter *.html
foreach ($file in $htmlFiles) {
  $html = [System.IO.File]::ReadAllText($file.FullName)
  $matches = [regex]::Matches($html, '(?:href|action)=["'']([^"'']+)["'']')
  foreach ($match in $matches) {
    $href = $match.Groups[1].Value
    if ($href.StartsWith("http") -or $href.StartsWith("#") -or $href.StartsWith("mailto") -or $href.StartsWith("tel") -or $href.StartsWith("javascript") -or $href.StartsWith("data:")) {
      continue
    }
    $clean = $href.Split("#")[0].Split("?")[0]
    if (-not $clean) { continue }
    $resolved = [System.IO.Path]::GetFullPath((Join-Path $file.DirectoryName $clean))
    if (-not (Test-Path $resolved)) {
      $failures.Add("$($file.FullName) -> $href")
    }
  }
}

$indexHtml = [System.IO.File]::ReadAllText($indexPath)
foreach ($row in $rows) {
  $expected = "src/screens/$($row.route)/$($row.file)"
  if ($indexHtml.IndexOf($expected) -lt 0 -and $indexHtml.IndexOf("src/shared/catalog.js") -lt 0) {
    $failures.Add("index.html no referencia el catalogo ni $expected")
    break
  }
}

if ($failures.Count -gt 0) {
  Write-Host "FALLOS: $($failures.Count)"
  $failures | Select-Object -First 40 | ForEach-Object { Write-Host $_ }
  exit 1
}

Write-Host "Verificacion correcta: $($rows.Count) pantallas y $($htmlFiles.Count) archivos HTML con enlaces internos resueltos."
exit 0
