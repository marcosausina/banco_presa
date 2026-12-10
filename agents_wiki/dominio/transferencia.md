---
description: La orden de mandar dinero entre cuentas y entre bancos
---

# Transferencia

La orden de mandar dinero de una cuenta a un IBAN. Tiene su id, su fecha, la cuenta de origen, el IBAN y el nombre del destinatario, el importe y el concepto. Es la entidad central: es lo que mueve el dinero entre cuentas y entre bancos.

## Qué puede hacer el cliente

- **Hacer una transferencia**: elige la cuenta de origen, escribe el IBAN de destino, el nombre del destinatario, el importe y el concepto. Queda hecha al momento.
- **Consultarlas**: las que ha ordenado, de todas sus cuentas o de una, y el detalle de cada una.

Una empresa, desde su aplicación, ordena transferencias con `POST /api/transferencias`, con el número de pedido que paga como concepto.

## Reglas

- **No se modifica ni se borra**: está hecha desde que se envía. El banco la acepta o no al ordenar; si la acepta, el importe sale de la cuenta en ese momento. No tiene estados: ni pendiente ni rechazada.
- **Sin comisiones**: ninguna, tampoco las que van a otro banco.
- **Si el IBAN es del propio banco**, la transferencia se queda en el banco; si no, se manda al banco de destino por RabbitMQ.
- **A un banco que no está en la lista**: se da por enviada y no se publica nada.
- **Devolución**: si el banco de destino no tiene esa cuenta, devuelve el dinero con otra transferencia a la cuenta de origen, con el concepto `DEVOLUCION` y el id de la que devuelve.
- El id lleva el código del banco y el año: `1234-2026-000871`.
