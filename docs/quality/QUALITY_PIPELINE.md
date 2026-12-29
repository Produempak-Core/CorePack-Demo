# Quality pipeline

| Campo | Valor |
|---|---|
| id | DOC-QP-001 |
| status | CURRENT |
| date | 2026-12-23 |

| Gate | Resultado | Justificacion |
|---|---|---|
| G-00 | PASSED | Stack React, Vite y TypeScript detectados |
| G-01 | PASSED | El prototipo HTML previo queda en `legacy/` como fuente |
| G-02 | PASSED | Existe `package-lock.json`; no hay `.env` de secretos |
| G-03 | NOT_APPLICABLE | No hay esquemas XML de producto |
| G-04 | PASSED | ESLint configurado en `eslint.config.js` |
| G-05 | PASSED | TypeScript en modo estricto |
| G-06 | PASSED | `tsc --noEmit` forma parte del pipeline |
| G-07 | PASSED | Fronteras: `src/app`, `src/screens`, `src/shared`, `scripts`, `docs` |
| G-08 | NOT_APPLICABLE | No hay unidad de dominio ejecutable |
| G-09 | NOT_APPLICABLE | No hay integracion de servicios |
| G-10 | NOT_APPLICABLE | No hay base de datos |
| G-11 | NOT_APPLICABLE | No hay API |
| G-12 | PASSED | No hay secretos en el prototipo; las pantallas no publican credenciales de entorno |
| G-13 | NOT_APPLICABLE | No hay umbral de rendimiento |
| G-14 | PASSED | Recorrido de navegacion del prototipo estatico, con la limitacion de no ser un E2E contra backend |
| G-15 | PASSED | `npm run build` genera `dist/` |
| G-16 | NOT_APPLICABLE | No hay imagen ni paquete |
| G-17 | Ver TEST_EVIDENCE | Regresion de enlaces |
| G-18 | PASSED | README, changelog, docs y scripts alineados con el arbol publicado |
