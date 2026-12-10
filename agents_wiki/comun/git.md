---
description: Cómo trabajamos con git: main, develop, release y feature, con los skills del arnés
---

# Git

El repo es `https://github.com/marcosausina/banco_presa` y trabajamos Marcos y Pablo. `agents.config.json` fija `develop` como `ramaPrincipalDesarrollo`, y el arnés lo llevan los skills `do-git-issue-create`, `do-git-commit` y `do-git-issue-close` (cómo encajan los tres, en [su funcionamiento](/.claude/skills/do-git-commit/funcionamiento.md)).

## Las ramas

| Rama | Qué es | Regla |
| --- | --- | --- |
| `main` | Lo que está en producción | **Nadie trabaja en ella.** Solo recibe los merges de `release/*` y `hotfix/*`, con su etiqueta `vX.Y.Z` |
| `develop` | La rama principal de desarrollo | Donde acaba todo el trabajo; de ella salen las features y las releases |
| `feature/<nombre>` | Una funcionalidad o arreglo | Sale de `develop` y vuelve a `develop`. El nombre dice qué hace (`feature/abrir-cuenta`) |
| `release/<versión>` | La preparación de una entrega | Sale de `develop` cuando está lista para sacar; los arreglos de última hora van en ella; se junta en `main` (con etiqueta) y en `develop` |
| `hotfix/<versión>` | Un arreglo urgente de producción | Sale de `main`, se junta en `main` y en `develop` |

## El ciclo de una funcionalidad

1. `git checkout develop` y `git pull` — siempre sobre lo último.
2. `git checkout -b feature/abrir-cuenta` — la rama sale de `develop`.
3. Se trabaja y se commitea en la rama: commits con **solo la descripción**, en infinitivo, primera letra en mayúscula y sin punto final.
4. Push de la rama: `git push -u origin feature/abrir-cuenta`.
5. Se junta en `develop` y se borra la rama. En `develop` cada issue queda como **un solo commit** con el formato `<tipo>(#<nnn>):<título del issue>`.

## El ciclo de una release

1. `develop` está lista para sacar → `git checkout -b release/1.0.0` desde `develop`.
2. Los arreglos de última hora y el número de versión, solo en la rama `release`.
3. Se junta en `main` con `merge --no-ff` y etiqueta `v1.0.0`; también se junta en `develop`.

## Con el arnés de agentes

- **Cambios pequeños**: modo simple, directamente en `develop` con `/do-git-commit`: crea el issue, commitea `<tipo>(#<nnn>):<título del issue>`, hace push y cierra el issue.
- **Trabajos largos**: `/do-git-issue-create` (crea el issue, la rama `issue_<nnn>_<titulo>` y su worktree), se trabaja en el worktree, se commitea con `/do-git-commit` y se cierra con `/do-git-issue-close`, que junta todo en un solo commit en `develop`.
- Los skills necesitan la CLI de GitHub autenticada (`gh auth login`); hasta instalarla, se hace a mano con las mismas reglas.
- **`main` no la toca el arnés**: llevar `develop` a `main` se hace a mano, con una release.

## Commits

- En `develop` siempre `<tipo>(#<nnn>):<título del issue>`; en la rama de un issue, solo la descripción.
- Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`. El tipo va como etiqueta del issue.
- Un commit, un cambio con sentido; nada de «cambios» ni «arreglado».
- El mensaje nunca dice que lo ha hecho una IA.
