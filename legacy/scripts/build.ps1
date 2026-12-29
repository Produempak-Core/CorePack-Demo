# Builds the navigable CorePack prototype from the Stitch export.
# Purpose: copy every source screen, rewrite routes, inject the prototype map, and generate the catalog.
# Exit code is non-zero on failure.

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$workspaceRoot = Split-Path -Parent $projectRoot
$sourceRoot = Join-Path $workspaceRoot "stitch_corepack_produempak_digital_ecosystem"
$mapPath = Join-Path $PSScriptRoot "screen-map.csv"
$screensOut = Join-Path $projectRoot "src\screens"
$catalogOut = Join-Path $projectRoot "src\shared\catalog.js"

if (-not (Test-Path $sourceRoot)) {
  throw "No se encontro el directorio de pantallas Stitch: $sourceRoot"
}

$roleLabels = @{
  publico = "Sitio publico"
  acceso = "Acceso"
  direccion = "Direccion"
  gerencia = "Gerencia"
  manufactura = "Manufactura"
  nomina = "Nomina"
  contratacion = "Contratacion"
  novedades = "Novedades"
  recepcion = "Recepcion"
  sst = "SST"
  visitantes = "Visitantes"
}

function Get-StubHtml {
  param(
    [string]$Title,
    [string]$Heading,
    [string]$Body,
    [string]$PrimaryHref,
    [string]$PrimaryLabel,
    [string]$SecondaryHref,
    [string]$SecondaryLabel
  )
  return @"
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>$Title</title>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body { margin: 0; font-family: Inter, Segoe UI, sans-serif; background: #f8fafc; color: #0f172a; }
    main { max-width: 720px; margin: 0 auto; padding: 48px 20px; }
    h1 { font-family: Montserrat, sans-serif; color: #163f7a; }
    a { display: inline-flex; min-height: 44px; align-items: center; padding: 0 16px; border-radius: 999px; text-decoration: none; margin: 8px 8px 0 0; }
    .primary { background: #ad2b07; color: #fff; }
    .secondary { border: 1px solid #163f7a; color: #163f7a; }
  </style>
</head>
<body>
  <main>
    <p>CorePack · Produempak S.A.S.</p>
    <h1>$Heading</h1>
    <p>$Body</p>
    <p>
      <a class="primary" href="$PrimaryHref">$PrimaryLabel</a>
      <a class="secondary" href="$SecondaryHref">$SecondaryLabel</a>
    </p>
  </main>
</body>
</html>
"@
}

if (Test-Path $screensOut) {
  Remove-Item -Path $screensOut -Recurse -Force
}
New-Item -ItemType Directory -Path $screensOut | Out-Null

$rows = Import-Csv -Path $mapPath
$published = @()

foreach ($row in $rows) {
  $sourceHtml = Join-Path $sourceRoot ($row.source_folder + "\code.html")
  $sourcePng = Join-Path $sourceRoot ($row.source_folder + "\screen.png")
  if (-not (Test-Path $sourceHtml)) {
    throw "Falta la pantalla de origen: $sourceHtml"
  }

  $targetDir = Join-Path $screensOut $row.route
  New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
  $html = [System.IO.File]::ReadAllText($sourceHtml)

  $html = $html.Replace('href="${forms}"', 'href="#formularios"')
  $html = $html.Replace('href="${pdf}"', 'href="#documento"')
  $html = $html.Replace('href="{{enlace_induccion}}"', 'href="../contratacion-programas/ContratacionProgramas.html"')
  $html = $html.Replace('href="{{enlace_prueba}}"', 'href="../contratacion-candidato-detalle/ContratacionCandidatoDetalle.html"')

  $inject = @"
<link rel="stylesheet" href="../../shared/prototype-bridge.css">
<script src="../../shared/catalog.js"></script>
<script src="../../shared/prototype-bridge.js"></script>
"@

  if ($html -match "</body>") {
    $html = $html -replace "</body>", ($inject + "`r`n</body>")
  } else {
    $html = $html + $inject
  }

  $targetHtml = Join-Path $targetDir $row.file
  [System.IO.File]::WriteAllText($targetHtml, $html, [System.Text.UTF8Encoding]::new($false))

  if (Test-Path $sourcePng) {
    Copy-Item -Path $sourcePng -Destination (Join-Path $targetDir "screen.png") -Force
  }

  $published += [pscustomobject]@{
    source = $row.source_folder
    route = $row.route
    file = $row.file
    role = $row.role
    roleLabel = $roleLabels[$row.role]
    title = $row.title
    kind = $row.kind
  }
}

# The export references two routes that were not included as independent Stitch folders.
$stubs = @(
  @{
    route = "contratacion-vinculacion"
    file = "ContratacionVinculacion.html"
    role = "contratacion"
    title = "Vinculacion"
    heading = "Vinculacion de colaborador"
    body = "El diseno de Stitch enlaza esta ruta, pero no entrego una carpeta independiente. Desde aqui se continua hacia colaboradores, candidatos o el registro de retiro y reingreso."
    primaryHref = "../contratacion-colaboradores/ContratacionColaboradores.html"
    primaryLabel = "Ir a colaboradores"
    secondaryHref = "../contratacion-retiro-registro/ContratacionRetiroRegistro.html"
    secondaryLabel = "Registrar retiro o reingreso"
  },
  @{
    route = "gerente-registrar-novedad"
    file = "GerenteRegistrarNovedad.html"
    role = "gerencia"
    title = "Registrar novedad"
    heading = "Registro de novedad de gerencia"
    body = "El diseno de Stitch enlaza esta ruta, pero no entrego una carpeta independiente. El registro operativo de novedades esta disponible en el modulo transversal."
    primaryHref = "../novedades-registrar/NovedadesRegistrar.html"
    primaryLabel = "Registrar novedad"
    secondaryHref = "../gerente-mi-informacion/GerenteMiInformacion.html"
    secondaryLabel = "Volver a mi informacion"
  }
)

foreach ($stub in $stubs) {
  $targetDir = Join-Path $screensOut $stub.route
  New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
  $html = Get-StubHtml -Title ($stub.title + " — CorePack") -Heading $stub.heading -Body $stub.body -PrimaryHref $stub.primaryHref -PrimaryLabel $stub.primaryLabel -SecondaryHref $stub.secondaryHref -SecondaryLabel $stub.secondaryLabel
  $inject = @"
<link rel="stylesheet" href="../../shared/prototype-bridge.css">
<script src="../../shared/catalog.js"></script>
<script src="../../shared/prototype-bridge.js"></script>
"@
  $html = $html -replace "</body>", ($inject + "`r`n</body>")
  [System.IO.File]::WriteAllText((Join-Path $targetDir $stub.file), $html, [System.Text.UTF8Encoding]::new($false))
  $published += [pscustomobject]@{
    source = ""
    route = $stub.route
    file = $stub.file
    role = $stub.role
    roleLabel = $roleLabels[$stub.role]
    title = $stub.title
    kind = "stub"
  }
}

# Alias used by some Stitch sidebars.
$aliasDir = Join-Path $screensOut "nomina-programacion-centros"
# Keep the canonical route nomina-programacion; no extra alias folder is required.

$jsonScreens = $published | ForEach-Object {
  [pscustomobject]@{
    source = $_.source
    route = $_.route
    file = $_.file
    role = $_.role
    roleLabel = $_.roleLabel
    title = $_.title
    kind = $_.kind
    href = "src/screens/$($_.route)/$($_.file)"
    thumb = $(if ($_.kind -eq "page") { "src/screens/$($_.route)/screen.png" } else { "" })
  }
}

$roles = @(
  @{ id = "publico"; label = "Sitio publico"; home = "src/screens/home-institucional/HomeInstitucional.html"; summary = "Portal institucional de Produempak S.A.S." },
  @{ id = "acceso"; label = "Acceso"; home = "src/screens/login-corepack/LoginCorepack.html"; summary = "Inicio de sesion y recuperacion de clave." },
  @{ id = "direccion"; label = "Direccion"; home = "src/screens/dashboard-gerencial/DashboardGerencial.html"; summary = "Tablero gerencial y vista de produccion." },
  @{ id = "gerencia"; label = "Gerencia"; home = "src/screens/gerente-dashboard/GerenteDashboard.html"; summary = "Observabilidad, inventario, planes y aprobaciones." },
  @{ id = "manufactura"; label = "Manufactura"; home = "src/screens/maquila-inicio/MaquilaInicio.html"; summary = "Ordenes, estaciones, tiempos y expedientes." },
  @{ id = "nomina"; label = "Nomina"; home = "src/screens/nomina-dashboard/NominaDashboard.html"; summary = "Marcaciones, turnos, programacion y reportes." },
  @{ id = "contratacion"; label = "Contratacion"; home = "src/screens/contratacion-inicio/ContratacionInicio.html"; summary = "Convocatorias, candidatos, colaboradores y retiros." },
  @{ id = "novedades"; label = "Novedades"; home = "src/screens/novedades-inicio/NovedadesInicio.html"; summary = "Registro y seguimiento de novedades." },
  @{ id = "recepcion"; label = "Recepcion"; home = "src/screens/recepcion-inicio/RecepcionInicio.html"; summary = "Visitantes, historial y novedades de planta." },
  @{ id = "sst"; label = "SST"; home = "src/screens/sst-dashboard/SstDashboard.html"; summary = "Sistemas de gestion, indicadores y planes de accion." },
  @{ id = "visitantes"; label = "Visitantes"; home = "src/screens/visitantes-ingreso-tablet/VisitantesIngresoTablet.html"; summary = "Ingreso, declaracion SST y salida, en web y tablet." }
)

$catalogObject = [pscustomobject]@{
  product = "CorePack"
  company = "Produempak S.A.S."
  screens = $jsonScreens
  roles = $roles
}

$json = $catalogObject | ConvertTo-Json -Depth 6
$js = "window.COREPACK_CATALOG = $json;"
[System.IO.File]::WriteAllText($catalogOut, $js, [System.Text.UTF8Encoding]::new($false))

$pageCount = @($published | Where-Object { $_.kind -eq "page" }).Count
Write-Host "Pantallas publicadas: $pageCount"
Write-Host "Rutas totales: $($published.Count)"
Write-Host "Catalogo: $catalogOut"
