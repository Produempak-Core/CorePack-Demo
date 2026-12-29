# Documento de proyecto

| Campo | Valor |
|---|---|
| id | DOC-PROJECT-001 |
| title | CorePack, prototipo navegable |
| purpose | Registrar el problema, los actores y el alcance del prototipo |
| status | CURRENT |
| version | 1.0.0 |
| date | 2026-12-23 |
| scope | Navegacion completa de las pantallas Stitch |
| depends_on | Exportacion de Google Stitch |

## 1. Identidad

CorePack es el ecosistema digital de Produempak S.A.S. Este entregable publica un prototipo HTML navegable. El acronimo de trabajo es COREPACK.

## 2. Problema y resultado

CONFIRMADO: las pantallas existen como exportaciones aisladas de Google Stitch y no forman un sitio recorrible.

CONFIRMADO: el usuario pidio una web interactiva de principio a fin, navegable, aunque sea en HTML, con acceso a todos los usuarios y a todas sus pantallas.

Resultado observable: abrir `index.html` y llegar a cada rol y a cada pantalla.

## 3. Actores

| Actor | Objetivo | Relacion |
|---|---|---|
| Visitante institucional | Conocer la empresa y sus lineas | Usa el sitio publico |
| Candidato | Postularse | Usa la postulacion publica |
| Visitante de planta | Registrar ingreso, declaracion SST y salida | Usa el flujo publico o tablet |
| Usuario interno | Entrar a CorePack | Usa login y recuperacion |
| Gerencia | Observar operacion, inventario, planes y aprobaciones | Portal de gerencia |
| Direccion | Ver tablero gerencial y produccion | Vistas de direccion |
| Manufactura | Ejecutar ordenes, estaciones y tiempos | Portal de maquila |
| Nomina | Gestionar marcaciones, turnos y reportes | Portal de nomina |
| Contratacion | Gestionar convocatorias, candidatos y retiros | Portal de contratacion |
| Novedades | Registrar y seguir novedades | Portal transversal |
| Recepcion | Controlar visitantes y novedades de planta | Portal de recepcion |
| SST | Gestionar sistemas, indicadores y planes | Portal SST |

## 4. Modelo de negocio

Modelo primario: `interno`. STANDARD_ASSUMPTION: CorePack opera procesos internos de Produempak.

Modelo secundario: `contenido`. STANDARD_ASSUMPTION: el sitio institucional publica informacion comercial.

Evidencia: las pantallas cubren operacion interna y un portal publico de la empresa.

## 5. Alcance inicial

Incluido: publicacion navegable de las 105 pantallas, mapa por rol, documentacion y scripts.

Fuera de alcance: backend, base de datos, autenticacion real, contenedores y despliegue productivo.

## 6. MVP

El usuario no definio un MVP distinto. El cierre de este pedido es el prototipo navegable completo.

## 7. Contexto y restricciones

- Fuente visual: Google Stitch.
- Pedido explicito de HTML navegable.
- Pedido de README, changelog, docs, scripts y un archivo main.
- Gobierno VEXARQ.
- Equipo local: Windows PowerShell. No hay Node ni Python en el entorno detectado.

## 8. Opciones

| Opcion | Consecuencia |
|---|---|
| Reescribir cada pantalla en un framework | Mas tiempo y riesgo de perder fidelidad visual |
| Publicar el HTML de Stitch con rutas resueltas | Fidelidad alta y navegacion inmediata |

Recomendacion aplicada: publicar el HTML de Stitch. STANDARD_ASSUMPTION aceptada por el pedido de HTML navegable.

## 9. Decisiones abiertas

No hay decision que bloquee este prototipo. Un producto operable con API y sesion real queda para un ciclo posterior.

## 10. Procedencia

Pedido del usuario del 2026-12-23, inventario de 105 carpetas Stitch y lineamientos VEXARQ.
