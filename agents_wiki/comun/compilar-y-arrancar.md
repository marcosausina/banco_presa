---
description: Cómo construir y levantar la aplicación en local
---

# Compilar y arrancar

## Frontend

El front está en `front/`, en Angular 21 con Angular Material. Para trabajar en él:

```bash
cd front
npm install        # la primera vez
npm start          # ng serve, en http://localhost:4200
npm run build      # genera dist/front, lo que sirve nginx
```

Necesita Node 24. El proyecto es zoneless y los tests llegan más adelante (ver [Tests](e2e.md)).

## Backend

Todavía no hay back. Cuando exista: `mvn package` compila y pasa los tests unitarios y de arquitectura (ver [Tests](e2e.md)).

## Todo junto

Cuando esté el `compose.yaml`: `docker compose up` levanta nginx, el servidor Java, MariaDB y RabbitMQ.

## Pendiente de escribir

- Los comandos exactos del back y sus puertos.
- Cómo se cargan los datos de prueba.
