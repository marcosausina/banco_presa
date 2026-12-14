---
description: Cómo nos repartimos el trabajo Marcos y Pablo y las reglas para trabajar los dos con agentes
---

# Colaboración

El equipo somos Marcos y Pablo. Trabajamos **en paralelo por issues**: cada uno, en cada momento, está en un issue distinto — da igual si los dos son del back, los dos del front o uno de cada. Lo que no se hace nunca es los dos sobre el mismo issue. Y **cambiamos de capa a mitad de cada corte**, para que los dos toquemos back y front siempre.

## Cómo se trabaja en paralelo

- Cada uno abre su sesión de agente, coge un issue libre del orden y trabaja en su rama y su worktree.
- **Solo van en paralelo los issues que no dependen uno del otro.** Si uno necesita lo que sale del otro, espera o ayuda.
- Cada issue se hace **entero**: su API, sus pantallas y sus tests. Nada de dividir por capas entre personas. (Excepción: el primer corte va **sin tests** — lo que toca ahora es asentar la arquitectura; los tests llegan después, en el #10.)
- **El cambio de capa**: dentro de un corte, quien monta el esqueleto del back luego pasa a issues del front, y quien monta el del front pasa al back. Así, en cada corte, los dos hemos tocado las dos capas.
- Con dos empujando a `develop`: antes de empezar, `git pull`; al cerrar un issue, squash a `develop` y push. Si el push falla, fetch y rebase sobre `develop`.
- Los **ficheros compartidos** (`compose.yaml`, el `openapi.yaml`, `app.routes.ts`) solo los toca el issue que le toca, avisando en el otro issue si afectan.
- Para el resto del proyecto seguimos alternando: quien lleva el back de un corte, lleva el front del siguiente.

## El primer corte (para el 22 de diciembre)

Un corte vertical de cuentas y movimientos — listado de cuentas, detalle de cuenta con sus movimientos y detalle del movimiento — sin login todavía, para asentar la arquitectura y la forma de trabajar. Plan en carriles, con cambio de capa:

| Momento | Pablo | Marcos |
| --- | --- | --- |
| 1. Paralelo | #3 · Esqueleto del **back** (Spring Boot, Compose, MariaDB) | #6 · Esqueleto del **front** (Angular, Material, sistema de diseño) |
| 2. Paralelo, capa cambiada | #7 · Listado → #8 · Detalle de cuenta → #9 · Detalle del movimiento (**front**, con datos de ejemplo hasta que la API esté) | #4 · Esquema Flyway + datos → #5 · API (**back**, con sus rutas y su JSON en el `openapi.yaml`) |
| 3. Juntos | #11 · Despliegue en el servidor del instituto | #11 · Despliegue en el servidor del instituto |

Al terminar el corte: Pablo ha hecho back y front, y Marcos también. El momento 2 empieza cuando los dos esqueletos (#3 y #6) están ya en `develop`: Marcos recoge el #4 sobre el #3 que hizo Pablo, y Pablo recoge el #7 sobre el #6 que hizo Marcos.

Este corte va **sin tests** (el #10 queda para el corte siguiente) y **sin paso previo de contrato**: la forma de la API —sus rutas y su JSON— la decide quien hace el back en su `openapi.yaml` (que el enunciado pide igualmente en el producto final), y el front se conecta a lo que sale; si hace falta cambiar algo ya hecho del front, se avisa.

## El resto del proyecto

También por **módulos de negocio completos**, cada uno con su back y su front: registro y login (con el bloqueo), tarjetas y VISA, comercios y terminales, transferencias, panel del trabajador, la API de empresas. Los módulos son independientes entre sí, así que se reparten uno por persona y van en paralelo de forma natural; con el cambio de capa de por medio, los dos seguimos tocando todo. Los que comparten algo (p. ej. VISA y comercios) se coordinan por su API o su cola.

## Reglas

- **La API la define quien hace el back** (rutas y JSON, en el `openapi.yaml` del back); el front se conecta a lo que sale, y si hay que cambiar algo del front ya hecho, se avisa en los issues.
- **Todo pasa por issues**: `develop` recibe un commit por issue con el formato `<tipo>(#<nnn>):<título del issue>`, y la rama se borra al cerrar (ver [Git](git.md)).
- **El otro mira el diff** de tus issues cerrados: es el control de calidad sobre lo que hizo el agente.
- **Lo que se decide en una conversación se escribe en la wiki** (página o ADR) antes de cerrarla: la wiki es la memoria compartida de los dos agentes.
