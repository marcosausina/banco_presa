---
description: Cómo construir y levantar la aplicación en local
---

# Compilar y arrancar

Todavía no hay código. Esta página se rellena con los comandos reales en cuanto existan el front, el back y el `compose.yaml`.

## Lo que habrá

- **Backend**: `mvn package` compila y pasa los tests unitarios y de arquitectura (ver [Tests](e2e.md)).
- **Frontend**: `npm install` y `ng build` generan lo que sirve nginx.
- **Todo junto**: `docker compose up` levanta nginx, el servidor Java, MariaDB y RabbitMQ.

## Pendiente de escribir

- Los comandos exactos de cada pieza y sus puertos.
- Cómo se cargan los datos de prueba.
