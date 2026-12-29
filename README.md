# CorePack

![Estado](https://img.shields.io/badge/estado-aplicacion_react-163F7A)
![Pantallas](https://img.shields.io/badge/pantallas-110-F15B36)
![Stack](https://img.shields.io/badge/stack-React_Vite_TypeScript-0F172A)
![Gobierno](https://img.shields.io/badge/gobierno-VEXARQ-0F5C4C)
![Idioma](https://img.shields.io/badge/idioma-espanol-475569)

Aplicacion React de CorePack para Produempak S.A.S. Publica el sitio institucional, el acceso y cada portal interno a partir de datos mock generados desde las pantallas de Google Stitch.

## Archivo principal

Ejecute la aplicacion y abra la ruta raiz. El sitio institucional es el punto de entrada. El boton flotante `Mapa` permite buscar pantallas y abrir cada portal.

```powershell
npm install
npm run generate
npm run dev
```

Luego visite `http://127.0.0.1:5173/`.

## Que incluye

- Sitio institucional de Produempak.
- Acceso, recuperacion y restablecimiento de contrasena.
- Portales de direccion, gerencia, manufactura, nomina, contratacion, novedades, recepcion, SST y visitantes.
- Catalogo mock en `src/data/mock`.
- Pantallas publicadas en `public/screens`.
- Imagenes de marca y de producto en `public/media`.

## Estructura

```text
proyecto/
  index.html
  package.json
  Makefile
  README.md
  CHANGELOG.md
  docs/
  scripts/generate.mjs
  src/
    app/
    pages/
    components/
    data/mock/
    test/
  public/
    screens/
    media/
    thumbs/
  legacy/
  .github/workflows/ci.yml
```

## Scripts

| Script | Proposito |
|---|---|
| `npm run generate` | Extrae catalogo, HTML, estilos e imagenes hacia datos mock |
| `npm run dev` | Sirve la aplicacion en desarrollo |
| `npm run build` | Compila TypeScript y genera `dist/` |
| `npm run lint` | Ejecuta ESLint |
| `npm run typecheck` | Verifica tipos |
| `npm run test` | Ejecuta pruebas unitarias |
| `npm run test:a11y` | Ejecuta pruebas de accesibilidad |
| `npm run ci` | Corre el pipeline local completo |
| `make ci` | Equivale al pipeline de calidad |

## Despliegue

La salida de `npm run build` queda en `dist/`.

- Netlify: el archivo `netlify.toml` define build y fallback SPA.
- Vercel: el archivo `vercel.json` define build y rewrites.
- Cualquier hosting estatico puede publicar `dist/` y redirigir rutas a `index.html`. La navegacion interna usa hash, por lo que tambien funciona sin rewrites.

## Navegacion

1. Abra la ruta raiz. Se muestra el sitio institucional.
2. Navegue el sitio publico o entre a CorePack desde el acceso.
3. Use el menu de cada portal o el boton flotante `Mapa` para saltar a una seccion.
4. El formulario de acceso dirige al tablero de gerencia.
5. Recuperar contrasena continua hacia restablecer contrasena.

## Documentacion

- [docs/README.md](docs/README.md)
- [CHANGELOG.md](CHANGELOG.md)
- [docs/quality/QUALITY_PIPELINE.md](docs/quality/QUALITY_PIPELINE.md)

## Limites

Este entregable es una aplicacion de navegacion fiel al diseno. No incluye backend, persistencia ni autenticacion real.
