---
description: Cómo nos repartimos el trabajo Marcos y Pablo y las reglas para trabajar los dos con agentes
---

# Colaboración

El equipo somos Marcos y Pablo. Trabajamos **en paralelo por issues**: cada uno, en cada momento, está en un issue distinto — da igual si los dos son del back, los dos del front o uno de cada. Lo que no se hace nunca es los dos sobre el mismo issue. Así los dos tocamos todo a lo largo del proyecto.

## Cómo se trabaja en paralelo

- Cada uno abre su sesión de agente, coge un issue libre del orden y trabaja en su rama y su worktree.
- **Solo van en paralelo los issues que no dependen uno del otro.** Si uno necesita lo que sale del otro, espera o ayuda.
- Cada issue se hace **entero**: su API, sus pantallas y sus tests. Nada de dividir por capas entre personas.
- Con dos empujando a `develop`: antes de empezar, `git pull`; al cerrar un issue, squash a `develop` y push. Si el push falla, fetch y rebase sobre `develop`.
- Los **ficheros compartidos** (`compose.yaml`, el contrato OpenAPI, `app.routes.ts`) solo los toca el issue que le toca, avisando en el otro issue si afectan.
- Para que los dos sigamos siendo full-stack, **alternamos papeles en cada corte**: quien llevó el back del último corte, lleva el front del siguiente, y al revés.

## El primer corte (para el 22 de diciembre)

Un corte vertical de cuentas y movimientos — listado de cuentas, detalle de cuenta con sus movimientos y detalle del movimiento — sin login todavía. Plan en carriles:

| Momento | Carril A | Carril B |
| --- | --- | --- |
| 1. Juntos | #2 · El contrato OpenAPI | #2 · El contrato OpenAPI |
| 2. Paralelo | Pablo: #3 · Esqueleto del backend | Marcos: #6 · Esqueleto del frontend |
| 3. Paralelo | Pablo: #4 · Esquema Flyway + datos → #5 · API | Marcos: #7 · Listado → #8 · Detalle de cuenta → #9 · Detalle del movimiento (contra el contrato, con datos simulados hasta que la API esté) |
| 4. Juntos | #10 · Tests (cada uno en su parte) | #10 · Tests (cada uno en su parte) |
| 5. Juntos | #11 · Despliegue en el servidor del instituto | #11 · Despliegue en el servidor del instituto |

Por qué no va todo en paralelo: el #4 y el #5 necesitan el esqueleto del #3, y las pantallas #7–#9 necesitan el esqueleto del #6. Por eso primero hay dos esqueletos en paralelo y luego dos cadenas en paralelo.

## El resto del proyecto

También por **módulos de negocio completos**, cada uno con su back y su front: registro y login (con el bloqueo), tarjetas y VISA, comercios y terminales, transferencias, panel del trabajador, la API de empresas. Los módulos son independientes entre sí, así que se reparten uno por persona y van en paralelo de forma natural; los que comparten algo (p. ej. VISA y comercios) se coordinan por su contrato o su cola.

## Reglas

- **El contrato OpenAPI primero**: se pacta juntos y nadie programa contra otra cosa.
- **Todo pasa por issues**: `develop` recibe un commit por issue con el formato `<tipo>(#<nnn>):<título del issue>`, y la rama se borra al cerrar (ver [Git](git.md)).
- **El otro mira el diff** de tus issues cerrados: es el control de calidad sobre lo que hizo el agente.
- **Lo que se decide en una conversación se escribe en la wiki** (página o ADR) antes de cerrarla: la wiki es la memoria compartida de los dos agentes.
