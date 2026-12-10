---
description: Cómo se despliega en el servidor del instituto
---

# Despliegue

La aplicación se despliega en el servidor del instituto, en `http://<alumno>.daw.cip.fpmislata.com`.

## Cómo

- El despliegue lo lleva el repositorio `<proyecto>-devops` del tema 7, con su `compose.yaml`.
- Todo va por `http`, sin `https`, porque es una red interna.
- nginx es la única pieza expuesta; las demás quedan dentro de la red de compose.

## Regla

**Lo que no está desplegado no existe**: cada funcionalidad termina cuando está en el servidor.
