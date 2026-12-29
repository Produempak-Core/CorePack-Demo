# Evidencia de pruebas

| Campo | Valor |
|---|---|
| id | DOC-TE-001 |
| status | CURRENT |
| date | 2026-12-23 |
| tree | working tree posterior al build 1.0.0 |

## Comandos ejecutados

```text
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build.ps1
Pantallas publicadas: 105
Rutas totales: 107

powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\verify-links.ps1
Verificacion correcta: 105 pantallas y 107 archivos HTML con enlaces internos resueltos.
```

## Casos

| Id | Caso | Resultado |
|---|---|---|
| NAV-01 | Las 105 fuentes se publican | PASSED |
| NAV-02 | Todo href o action interno resuelve a un archivo | PASSED |
| NAV-03 | El mapa principal carga el catalogo | PASSED. `index.html` mostro 11 roles y 107 entradas |
| NAV-04 | Login envia a gerencia | PASSED. El formulario de login abrio `GerenteDashboard.html` |
| NAV-05 | Un portal interno navega a otra pantalla del mismo rol | PASSED. Nomina abrio `NominaMarcacionesCargar.html`; direccion abrio `ProduccionMaquila.html`; visitantes tablet abrio la declaracion SST |
| NAV-06 | Cada portal de entrada responde HTTP 200 | PASSED. Sitio publico, acceso, direccion, gerencia, manufactura, nomina, contratacion, novedades, recepcion, SST y visitantes |

La pasada de navegador recorrio el mapa principal, login, gerencia, inventario, detalle de material, nomina, SST, manufactura, contratacion, recepcion, novedades, visitantes, recuperacion y dashboard gerencial. No se recorrio a mano cada una de las 105 pantallas; la cobertura completa de archivos y enlaces queda en `scripts/verify-links.ps1`.
