---
description: Cómo se despliega en el servidor del instituto
---

# Despliegue

La aplicación se despliega en el servidor del instituto, en `http://<alumno>.daw.cip.fpmislata.com`, con el repositorio `<proyecto>-devops` del tema 7 y su `compose.yaml`.

## Los contenedores

| Contenedor | Qué hace |
| --- | --- |
| **nginx** | Sirve el frontend en Angular (lo que genera `ng build`) y pasa al servidor Java las peticiones de `/api`. Es la única pieza a la que se llega desde fuera, también las otras aplicaciones que llaman a su API. |
| **Servidor Java** | El backend en Spring Boot, con toda la lógica de negocio. Es el único que habla con la base de datos, con RabbitMQ y con las API externas. |
| **MariaDB** | La base de datos, con el esquema creado con Flyway. |
| **RabbitMQ** | Compartido con el resto de aplicaciones de la clase. Ver [Integraciones](../dominio/integraciones.md). |

Las dos partes del sistema —back y front— y cómo se comunican están en [la arquitectura común](arquitectura.md).

## Reglas

- Todo va por `http`, sin `https`, porque es una red interna.
- nginx es la única pieza expuesta; las demás quedan dentro de la red de compose.
- **Lo que no está desplegado no existe**: cada funcionalidad termina cuando está en el servidor.
