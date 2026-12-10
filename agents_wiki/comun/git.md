---
description: Cómo trabajamos con git: ramas, commits e issues
---

# Git

El repo es `https://github.com/marcosausina/banco_presa` y trabajamos Marcos y Pablo.

## Ramas

- `main` es la rama buena: siempre compila y pasa los tests.
- Cada funcionalidad sale en su propia rama desde `main`: `feature/abrir-cuenta`, `feature/retenciones`…
- La rama se fusiona en `main` con pull request, revisada por el otro.
- Esta wiki vive en el mismo repo: los cambios de la wiki van en la rama de la funcionalidad que los motivó.

## Commits

- En español, en presente, y que digan qué cambia: `Añade la regla del disponible en las transferencias`.
- Un commit, un cambio con sentido; nada de `cambios` ni `arreglado`.

## Issues

- Cada funcionalidad del enunciado es una issue antes de empezar a programarla.
- La issue enlaza a su página de la wiki y a las decisiones (`ADR`) que la afectan.
