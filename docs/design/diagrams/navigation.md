# Diagrama de navegacion

```mermaid
flowchart TD
  main[index.html] --> public[Sitio institucional]
  main --> login[Login CorePack]
  main --> roles[Portales por rol]
  public --> login
  login --> recover[Recuperar contrasena]
  recover --> reset[Restablecer contrasena]
  reset --> login
  login --> gerencia[Gerencia]
  login --> nomina[Nomina]
  login --> sst[SST]
  login --> contratacion[Contratacion]
  login --> manufactura[Manufactura]
  login --> recepcion[Recepcion]
  login --> novedades[Novedades]
  login --> visitantes[Visitantes]
  login --> public
  roles --> catalog[Catalogo de 105 pantallas]
```
