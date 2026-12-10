---
description: Cómo se mueve el dinero: ordenar, mismo banco, otro banco, devolución y aviso
---

# Transferencias

El dinero se mueve con transferencias, desde la banca online o desde la API de una empresa.

## Ordenar una transferencia

1. El cliente (o la empresa por `POST /api/transferencias`) ordena la transferencia desde una de sus cuentas.
2. El banco comprueba que hay **disponible**: si no, la rechaza al ordenarla; si sí, resta el importe en ese momento y queda hecha.
3. Mira el IBAN de destino: si es del propio banco, entra el dinero ahí mismo; si es de otro banco de la lista, publica en `banco.transferencia.orden.{otroBanco}`; si el banco no está en la lista, se simula que ha llegado y no se publica nada.

## Llega una transferencia de otro banco

1. El banco lee de su cola `banco.transferencia.orden.{banco}` el mensaje del otro banco.
2. Si la cuenta de destino existe, **abona** el importe, que no se puede rechazar.
3. Si el titular es una empresa, publica en `comercio.transferencia.recibida.{CIF}`.

## Devolución

Si la cuenta de destino no existe, el banco no abona nada y **devuelve** el dinero con otra `transferencia.orden` a la cola del banco de origen: a la cuenta de origen, por el mismo importe, con el concepto `DEVOLUCION` y el id de la que devuelve (`DEVOLUCION 1234-2026-000871`). Para el banco de origen es una transferencia que llega, como cualquier otra.

## Reglas

- Sin comisiones, y sin estados: una transferencia está hecha desde que se envía.
- Lo repetido no se hace dos veces: una `transferencia.orden` con un `id` que ya llegó no se vuelve a abonar.
- El aviso `comercio.transferencia.recibida.{CIF}` se publica a toda empresa a la que le llega una transferencia, use o no la API y venga de este banco o de otro. A un particular no se le publica nada.
