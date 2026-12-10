---
description: Login con JWT, bloqueo por intentos y API key
---

# Seguridad

## Login con JWT

- El **cliente** entra con su DNI (particular) o su CIF (empresa) y su contraseña.
- El **trabajador** entra al panel con su email y su contraseña.
- El primero es `admin` con contraseña `admin`, ya existe al instalar.

## Bloqueo por intentos

- Al **cuarto intento fallido** de login, el acceso del cliente se bloquea, con la fecha del bloqueo (`intentosFallidos` y `fechaBloqueo`).
- Solo lo desbloquea un trabajador, desde el listado de accesos bloqueados.

## API key

- La API externa (`/api/…`) solo responde a quien manda una API key válida en la cabecera `X-API-Key`.
- Las rutas `/api/visa/…` solo aceptan la clave de VISA; las demás, solo las de las empresas. Sin cabecera o con una clave que no vale para esa ruta: `401`, sin cuerpo.
- La clave la crea un trabajador desde el panel; si la vuelve a crear, la nueva sustituye a la anterior.
- VISA es una empresa cliente más y también recibe la suya.

## Permisos

- El panel solo es accesible para trabajadores.
- El trabajador solo cambia sus propios datos (nombre, email y contraseña); los de los demás, no.
- Nadie se da de baja a sí mismo.

## Datos sensibles

- El **CVV de la tarjeta no se guarda**: la tienda lo manda a VISA al cobrar y nadie más lo guarda nunca.
- Las contraseñas no se guardan en claro.
