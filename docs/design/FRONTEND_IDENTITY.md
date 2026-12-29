# Identidad de frontend

| Campo | Valor |
|---|---|
| id | DOC-FE-001 |
| status | CURRENT |
| version | 1.0.0 |
| date | 2026-12-23 |

- Stack actual: HTML estatico exportado por Google Stitch, Tailwind via CDN, Inter, Montserrat y Material Symbols.
- Sistema de diseno conservado: paleta CorePack de las pantallas, con navy `#163F7A`, naranja `#F15B36` y primario `#AD2B07`.
- Navegacion: el mapa principal tiene encabezado y catalogo. Cada pantalla conserva su propio encabezado, barra lateral o flujo. El pie legal aparece en el sitio institucional. En movil se conserva el menu de cada diseno.
- Estados de esta entrega: carga dependiente de CDN, pantalla publicada, ruta de continuidad y 404.
- Notificaciones: se conservan las de cada pantalla de Stitch. El mapa principal usa un conteo vivo de resultados.
- Accesibilidad: objetivo WCAG 2.2 AA en el mapa principal y en el puente de navegacion. Las pantallas de origen se conservan y no se rediseñan en este ciclo.
- Rutas publicas: sitio institucional, postulacion, visitantes, login y recuperacion.
- Rutas internas: portales por rol. En este prototipo no hay guarda de sesion. STANDARD_ASSUMPTION: la proteccion real pertenece a un ciclo con backend.
