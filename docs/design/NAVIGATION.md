# Navegacion

| Campo | Valor |
|---|---|
| id | DOC-NAV-001 |
| status | CURRENT |
| version | 1.0.0 |
| date | 2026-12-23 |

## Principio

Cada pantalla de Stitch ya declara enlaces relativos del tipo `../ruta/Archivo.html`. El build publica cada origen en esa ruta para que el enlace original resuelva.

## Recorrido

1. La ruta raiz abre el sitio institucional.
2. El sitio institucional navega entre inicio, nosotros, lineas, casos, blog y acceso.
3. Login ofrece acceso rapido a cada portal.
4. Cada portal usa su menu lateral o su flujo propio.
5. El boton flotante `Mapa` permite saltar a otra pantalla o buscar en todo el catalogo. El mapa completo permanece en `/mapa`.

## Flujos de acceso

- Login envia a `gerente-dashboard`, segun el `action` del diseno.
- Recuperar contrasena envia a `restablecer-contrasena`.
- Restablecer contrasena regresa a login.
- Cerrar sesion regresa a login.

## Diagrama

Ver [diagrams/navigation.md](diagrams/navigation.md).
