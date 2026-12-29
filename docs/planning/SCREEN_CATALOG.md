# Catalogo de pantallas

| Campo | Valor |
|---|---|
| id | DOC-CATALOG-001 |
| status | CURRENT |
| version | 1.0.0 |
| date | 2026-12-23 |

Fuente de verdad de rutas: [`scripts/screen-map.csv`](../../scripts/screen-map.csv).

## Conteos

| Rol | Pantallas de origen |
|---|---|
| Sitio publico | 8 |
| Acceso | 3 |
| Direccion | 2 |
| Gerencia | 13 |
| Manufactura | 13 |
| Nomina | 17 |
| Contratacion | 12 |
| Novedades | 4 |
| Recepcion | 10 |
| SST | 17 |
| Visitantes | 6 |
| Total | 105 |

## Rutas de continuidad

Stitch enlaza dos destinos sin carpeta de origen:

| Ruta publicada | Motivo | Continuidad |
|---|---|---|
| `contratacion-vinculacion` | Enlace presente en colaboradores | Colaboradores y registro de retiro |
| `gerente-registrar-novedad` | Enlace presente en gerencia | Registro transversal de novedades |

Estas rutas no sustituyen una pantalla de origen. Evitan un enlace roto y declaran el hueco.

## Portales de entrada

| Rol | Entrada |
|---|---|
| Sitio publico | `src/screens/home-institucional/HomeInstitucional.html` |
| Acceso | `src/screens/login-corepack/LoginCorepack.html` |
| Direccion | `src/screens/dashboard-gerencial/DashboardGerencial.html` |
| Gerencia | `src/screens/gerente-dashboard/GerenteDashboard.html` |
| Manufactura | `src/screens/maquila-inicio/MaquilaInicio.html` |
| Nomina | `src/screens/nomina-dashboard/NominaDashboard.html` |
| Contratacion | `src/screens/contratacion-inicio/ContratacionInicio.html` |
| Novedades | `src/screens/novedades-inicio/NovedadesInicio.html` |
| Recepcion | `src/screens/recepcion-inicio/RecepcionInicio.html` |
| SST | `src/screens/sst-dashboard/SstDashboard.html` |
| Visitantes | `src/screens/visitantes-ingreso-tablet/VisitantesIngresoTablet.html` |
