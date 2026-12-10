---
description: La lista de bancos de la clase y el código que forma los IBAN y las colas
---

# Banco

Todos los bancos de la clase, incluido el propio, con su código, su nombre y si es el propio (`propio`). Los clientes y los trabajadores son del banco propio.

## Qué puede hacer el trabajador

- **Dar de alta** cada banco con el que se conecta, con su código y su nombre.
- **Cambiarles el nombre** y **borrar** los que ya no están. El propio no se borra.

## Reglas

- El **código** son 4 dígitos que elige el grupo y que no puede repetir otro grupo. Se apunta en la tabla de bancos de la clase, y con él se forman los IBAN, los FUC y los nombres de las colas (`banco.transferencia.orden.1234`).
- El propio ya existe al instalar y va marcado como **propio**; solo hay uno.
- El código de un banco de la lista **no se cambia**: si está mal, se borra el banco y se da de alta otra vez.
- Entre bancos **no hay claves**: nadie se autentica contra otro banco; solo hay colas.
- Con el código del IBAN de destino se busca el banco en esta lista: si es el propio, la transferencia se queda; si no, va a ese banco; si no está en la lista, se simula que ha llegado.
