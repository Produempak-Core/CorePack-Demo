# Lists source Stitch screens and published prototype routes.
# Purpose: inventory for documentation and audits.
# Exit code is non-zero if the source directory or the map is missing.

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$workspaceRoot = Split-Path -Parent $projectRoot
$sourceRoot = Join-Path $workspaceRoot "stitch_corepack_produempak_digital_ecosystem"
$mapPath = Join-Path $PSScriptRoot "screen-map.csv"

if (-not (Test-Path $sourceRoot)) { throw "No se encontro $sourceRoot" }
if (-not (Test-Path $mapPath)) { throw "No se encontro $mapPath" }

$sourceCount = @(Get-ChildItem $sourceRoot -Directory).Count
$map = Import-Csv $mapPath
Write-Host "Fuente Stitch: $sourceCount carpetas"
Write-Host "Mapa del prototipo: $($map.Count) pantallas"
$map | Group-Object role | Sort-Object Name | ForEach-Object {
  Write-Host ("{0}: {1}" -f $_.Name, $_.Count)
}
