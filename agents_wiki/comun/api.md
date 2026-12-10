---
description: El contrato REST entre front y back: JWT, API key y errores
---

# API

El backend es **API first**: el contrato se escribe antes en OpenAPI y de él se genera el código.

## Autenticación

- **Banca online y panel**: login con JWT. El cliente entra con su DNI o su CIF; el trabajador, con su email. Ver [Seguridad](../back/seguridad.md).
- **API para empresas y VISA**: cabecera `X-API-Key`. Las rutas `/api/visa/…` solo aceptan la clave de VISA; las demás, solo las de las empresas. Sin clave o con una que no vale para esa ruta: `401`, sin cuerpo.

## Rutas de la API externa

Las rutas que llaman las empresas y VISA están en [Integraciones](../dominio/integraciones.md).

## Validación y errores

- Todo lo que se valida en el formulario se valida también en el backend.
- El formato de los errores se fija cuando se escriba el contrato OpenAPI.
