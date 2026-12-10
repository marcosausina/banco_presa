---
description: Las piezas de la aplicación y cómo se comunican
---

# Arquitectura

La aplicación son cuatro contenedores, los que levanta el `compose.yaml` del repositorio de despliegue.

## Piezas

| Contenedor | Qué hace |
| --- | --- |
| **nginx** | Sirve el frontend en Angular (lo que genera `ng build`) y pasa al servidor Java las peticiones de `/api`. Es la única pieza a la que se llega desde fuera, también las otras aplicaciones que llaman a su API. |
| **Servidor Java** | El backend en Spring Boot, con toda la lógica de negocio. Es el único que habla con la base de datos, con RabbitMQ y con las API externas. |
| **MariaDB** | La base de datos, con el esquema creado con Flyway. |
| **RabbitMQ** | Compartido con el resto de aplicaciones de la clase. Ver [Integraciones](../dominio/integraciones.md). |

## Cómo se comunican

- El cliente y el trabajador usan las pantallas del frontend (ver [Pantallas](../front/pantallas.md)).
- El frontend llama al backend por `/api`, con login por JWT (ver [API](api.md)).
- Las empresas y VISA llaman a la API HTTP del backend a través de nginx, con `X-API-Key`.
- Otros bancos y VISA mandan mensajes por las colas de RabbitMQ.
