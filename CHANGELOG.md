# Changelog

Todos los cambios relevantes de este producto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es/1.1.0/) y el versionado [Semantic Versioning](https://semver.org/lang/es/).

## [2.1.0] - 2026-12-29

### Added

- Pantallas actualizadas de gerencia, manufactura, contratacion y postulacion publica.
- Tres rutas de continuidad para enlaces iPro que no tenian carpeta de origen.

### Changed

- Manufactura deja de ejecutar planta y pasa a analizar expedientes importados desde iPro.
- La ruta raiz abre el sitio institucional. El mapa de la demo queda en el boton flotante y en `/mapa`.
- Gerencia consulta la analitica de maquilas a partir de los datos importados.

## [2.0.0] - 2026-12-28

### Added

- Aplicacion React con Vite, TypeScript y React Router.
- Catalogo y sesion de demostracion en `src/data/mock`.
- Generador `scripts/generate.mjs` para publicar pantallas, estilos e imagenes.
- Mapa principal simplificado con busqueda, filtro por rol y accesos directos.
- Pipeline de calidad en GitHub Actions con lint, typecheck, pruebas, accesibilidad y build.
- Makefile, `netlify.toml` y `vercel.json` para desarrollo y despliegue.

### Changed

- El prototipo HTML queda en `legacy/` como fuente de generacion.
- El punto de entrada pasa a ser la aplicacion React.

## [1.0.0] - 2026-12-23

### Added

- Mapa principal en `index.html` para recorrer roles y las 105 pantallas de Stitch.
- Publicacion de cada pantalla en una ruta estable, conservando el diseno original.
- Navegacion entre portales, detalles, formularios de acceso y flujos de visitantes.
- Mapa flotante en cada pantalla para cambiar de rol o buscar una vista.
- Dos rutas de continuidad para enlaces de Stitch que no tenian carpeta de origen.
- Documentacion de proyecto, catalogo, operacion y evidencia de verificacion.
- Scripts de construccion, inventario, servicio local y verificacion de enlaces.
