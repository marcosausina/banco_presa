---
description: Cómo construir y levantar la aplicación en local
---

# Compilar y arrancar

## Backend (`back/`)

- **Compilar y pasar los tests**: `mvnw package` (en Windows, `mvnw.cmd package`). Pasa los tests de arquitectura, entre ellos `ApplicationModulesTest`, que verifica los límites entre módulos (ver [la arquitectura del back](../back/arquitectura.md)).
- **Arrancar solo el servidor**: `mvnw spring-boot:run`, con una MariaDB en `localhost:3306` (ver más abajo «Desarrollar el back en local»).
- Requiere **Java 21** (el proyecto compila con release 21; un JDK más nuevo también vale).

## Todo junto (Docker Compose)

`docker compose up --build` (desde la raíz del repo) levanta las tres piezas y deja todo en **`http://localhost:8080`**:

| Contenedor | Qué hace | Dónde |
| --- | --- | --- |
| **nginx** | Sirve la web y pasa a Java las peticiones de `/api` | Puerto **8080** del anfitrión → 80. El único expuesto |
| **app** (Java) | El backend de Spring Boot, con toda la lógica | Dentro de la red de compose |
| **db** (MariaDB) | La base de datos `banco` (usuario `banco`), con el esquema de Flyway | Dentro de la red de compose |

- Los datos persisten en el volumen `db-data`; `docker compose down -v` la vacía.
- El frontend de Angular todavía no existe (issue #6): nginx sirve un placeholder.
- RabbitMQ se añadirá al compose cuando toque (ver [Integraciones](../dominio/integraciones.md)); en el servidor del instituto va compartido con el resto de la clase.

## Desarrollar el back en local, sin reconstruir la imagen

Para `mvnw spring-boot:run` hace falta una MariaDB en `localhost:3306`, y el compose no publica la base de datos (regla de [despliegue](despliegue.md): solo nginx queda expuesto). Cada uno la publica en su máquina con un `compose.override.yaml` junto al `compose.yaml`, que git no versiona:

```yaml
services:
  db:
    ports:
      - "127.0.0.1:3306:3306"
```

Después: `docker compose up -d db` y `mvnw spring-boot:run` en `back/`. Los valores por defecto del datasource (`banco`/`banco` en la base `banco`) ya coinciden con los del compose.

## Pendiente de escribir

- Cómo se cargan los datos de prueba (llegarán con las migraciones Flyway del #4).
