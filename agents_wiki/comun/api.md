---
description: El contrato REST entre front y back: JWT, API key y errores
---

# API

La API es lo que el back ofrece al front por HTTP: sus **rutas**, sus **métodos** y el **JSON** que devuelve y recibe. La define quien hace el back, y el front se conecta a ella; si más tarde hay que cambiar algo que ya afecta a pantallas hechas, se avisa en los issues.

## Autenticación

- **Banca online y panel**: login con JWT. El cliente entra con su DNI o su CIF; el trabajador, con su email. Ver [Seguridad](../back/seguridad.md).
- **API para empresas y VISA**: cabecera `X-API-Key`. Las rutas `/api/visa/…` solo aceptan la clave de VISA; las demás, solo las de las empresas. Sin cabecera o con una que no vale para esa ruta: `401`, sin cuerpo.

(En el primer corte no hay login todavía.)

## Rutas de la API externa

Las rutas que llaman las empresas y VISA están en [Integraciones](../dominio/integraciones.md).

## Validación y errores

- Todo lo que se valida en el formulario se valida también en el backend.
- El formato de los errores se decide con el primer módulo que los devuelva, y se anota aquí.
