---
description: Cómo nos repartimos el trabajo Marcos y Pablo y las reglas para trabajar los dos con agentes
---

# Colaboración

El equipo somos Marcos y Pablo. Cada funcionalidad es un issue: una persona, un issue, una rama. Nunca los dos sobre el mismo issue.

## El primer corte (para el 22 de diciembre)

Un corte vertical de cuentas y movimientos — listado de cuentas, detalle de cuenta con sus movimientos y detalle del movimiento — sin login todavía, para asentar la arquitectura y la forma de trabajar. Sus issues son el #2 y del #3 al #11.

| Qué | Quién | Issues |
| --- | --- | --- |
| El contrato OpenAPI del corte | Los dos, juntos | #2 |
| El esqueleto del backend (Spring Boot, Compose, MariaDB) | Pablo | #3 |
| El esquema de datos con Flyway y los datos de ejemplo | Pablo | #4 |
| La API de cuentas y movimientos | Pablo | #5 |
| El esqueleto del frontend (Angular, Material, sistema de diseño) | Marcos | #6 |
| Las pantallas de cuentas, detalle de cuenta y detalle del movimiento | Marcos | #7, #8, #9 |
| Los tests del corte | Los dos, cada uno en su parte | #10 |
| El despliegue en el servidor del instituto | Los dos | #11 |

## El reparto del resto del proyecto

Por módulos de negocio completos — API, pantallas y tests de cada módulo:

| Pablo | Marcos |
| --- | --- |
| Registro y login (con el bloqueo al cuarto intento) | Tarjetas y cobros con VISA (retenciones, cargos y abonos) |
| Cuentas y movimientos (con el PDF) | Comercios y terminales |
| Transferencias en la banca online | Transferencias entre bancos por RabbitMQ (con devoluciones) |
| La API de empresas | El panel del trabajador |

## Reglas

- **El contrato OpenAPI primero**: se pacta juntos y nadie programa contra otra cosa.
- **Los ficheros compartidos** (`compose.yaml`, el contrato, `app.routes.ts`) se tocan avisando en el issue.
- **Todo pasa por issues**: `develop` recibe un commit por issue con el formato `<tipo>(#<nnn>):<título del issue>`, y la rama se borra al cerrar (ver [Git](git.md)).
- **Antes de cerrar un issue, el otro mira el diff**: es el control de calidad sobre lo que hizo el agente.
- **Lo que se decide en una conversación se escribe en la wiki** (página o ADR) antes de cerrarla: la wiki es la memoria compartida de los dos agentes.
