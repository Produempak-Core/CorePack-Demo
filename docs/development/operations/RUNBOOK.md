# Runbook de operacion

| Campo | Valor |
|---|---|
| id | DOC-RUN-001 |
| status | CURRENT |
| version | 2.0.0 |
| date | 2026-12-28 |

## Proposito

Instalar, generar, verificar y publicar la aplicacion React de CorePack.

## Scripts

| Accion | Comando |
|---|---|
| Instalar | `npm install` |
| Generar mocks | `npm run generate` |
| Desarrollo | `npm run dev` |
| Pipeline | `npm run ci` |
| Build | `npm run build` |
| Preview | `npm run preview` |

## Arranque

1. Situarse en `proyecto/`.
2. Ejecutar `npm install`.
3. Ejecutar `npm run generate` si cambio `legacy/`.
4. Ejecutar `npm run dev` y abrir `http://127.0.0.1:5173/`.
5. Recorrer un portal desde el sitio institucional o desde el boton Mapa.

## Despliegue

1. Ejecutar `npm run ci`.
2. Publicar `dist/` en Netlify, Vercel u otro hosting estatico.
3. Confirmar que el sitio institucional, el acceso y el boton Mapa cargan.

## Rollback

Restaurar el commit anterior del repositorio y volver a publicar `dist/`.
