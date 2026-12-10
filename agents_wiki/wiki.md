---
description: Carpetas, nombres reservados y formato de cada fichero de la wiki
---

# Cómo funciona esta wiki

Cuenta cómo es ahora Banco Mislata y por qué. Su fuente es el código.

## Carpetas

- `dominio/`: qué hace la aplicación y para quién. Aquí no se habla de código.
- `front/` y `back/`: lo técnico de cada parte.
- `comun/`: lo técnico de las dos partes.

## Ficheros

- `index.md`: la entrada. Todas las páginas, una por línea con su `description`.
- `glosario.md`: las palabras propias de su carpeta. El código usa esos términos, no sinónimos.
- `ADR.md`: las decisiones de su carpeta, numeradas (`ADR-01`, `ADR-02`...) y sin reutilizar números.
- Cualquier otro: una página sobre un concepto, en minúsculas y con `-` entre palabras.

## Formato

- Cada página, salvo `index.md`, empieza con un frontmatter que solo lleva su `description`: la misma frase que la acompaña en `index.md`.
- Las rutas con `/` inicial parten de la raíz del repositorio; sin ella, de la carpeta del fichero.
- Al crear, mover o borrar una página, o al cambiar su `description`, se actualiza `index.md`.
- Al añadir o quitar una carpeta de primer nivel, se actualiza este fichero.
