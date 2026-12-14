---
description: Cómo nos repartimos el trabajo Marcos y Pablo y las reglas para trabajar los dos con agentes
---

# Colaboración

El equipo somos Marcos y Pablo. Trabajamos **los dos juntos y full-stack**: cada issue se hace entero — su API, sus pantallas y sus tests — sin dividir por capas. Así los dos aprendemos de todo y cualquiera puede tocar cualquier parte.

## Cómo se trabaja un issue

- Uno **conduce** el agente (le pide y le corrige) y el otro **revisa** lo que va saliendo; se turnan dentro del mismo issue.
- Un issue se termina entero antes de pasar al siguiente, siguiendo el orden acordado.
- Antes de juntar en `develop`, los dos miramos el diff.

## El primer corte (para el 22 de diciembre)

Un corte vertical de cuentas y movimientos — listado de cuentas, detalle de cuenta con sus movimientos y detalle del movimiento — sin login todavía, para asentar la arquitectura y la forma de trabajar. Sus issues, en orden:

| Orden | Issue | Qué |
| --- | --- | --- |
| 1 | #2 | El contrato OpenAPI del corte |
| 2 | #3 | El esqueleto del backend (Spring Boot, Compose, MariaDB) |
| 3 | #4 | El esquema de datos con Flyway y los datos de ejemplo |
| 4 | #5 | La API de cuentas y movimientos |
| 5 | #6 | El esqueleto del frontend (Angular, Material, sistema de diseño) |
| 6 | #7 | La pantalla de listado de cuentas |
| 7 | #8 | La pantalla de detalle de cuenta con sus movimientos |
| 8 | #9 | La pantalla de detalle del movimiento |
| 9 | #10 | Los tests del corte |
| 10 | #11 | El despliegue en el servidor del instituto |

El #3 y el #6 pueden hacerse en cualquiera de los dos órdenes: el esqueleto del front no depende del back.

## El resto del proyecto

También por **módulos de negocio completos**, cada uno con su back y su front: registro y login (con el bloqueo), tarjetas y VISA, comercios y terminales, transferencias, panel del trabajador, la API de empresas. De momento, juntos y por orden. Si algún día hay que paralelizar, el reparto es por módulos completos — nunca por capas.

## Reglas

- **El contrato OpenAPI primero**: se pacta juntos y nadie programa contra otra cosa.
- **Los ficheros compartidos** (`compose.yaml`, el contrato, `app.routes.ts`) se tocan avisando en el issue.
- **Todo pasa por issues**: `develop` recibe un commit por issue con el formato `<tipo>(#<nnn>):<título del issue>`, y la rama se borra al cerrar (ver [Git](git.md)).
- **Lo que se decide en una conversación se escribe en la wiki** (página o ADR) antes de cerrarla: la wiki es la memoria compartida de los dos agentes.
