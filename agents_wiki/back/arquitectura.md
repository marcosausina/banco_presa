---
description: Cómo está organizado el backend en Spring Boot
---

# Arquitectura del back

Backend en **Spring Boot con MariaDB y Flyway**, siguiendo lo visto en DWS: arquitectura limpia, API first con OpenAPI, login con JWT y validación.

## Lo que ya está decidido por el enunciado

- API first: el contrato OpenAPI se escribe antes que el código (ver [API](../comun/api.md)).
- Arquitectura limpia, con los controladores que solo validan y delegan.
- Los importes son `BigDecimal` (ver [Datos](datos.md)).
- Todo lo que se valida en el formulario se valida también aquí.
- Es el único que habla con MariaDB, con RabbitMQ y con las API externas.

## Pendiente de escribir

Cuando exista el código, aquí van los paquetes por funcionalidad, las reglas de dependencia y cómo se organizan repositories y servicios.
