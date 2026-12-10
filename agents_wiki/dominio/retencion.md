---
description: El dinero que VISA aparta al autorizar un pago, hasta que llega el cargo
---

# Retención

El dinero que VISA aparta de una cuenta al autorizar un pago con tarjeta, hasta que le llega el cargo. Tiene el `idOperacion` de VISA, la fecha, el importe, el FUC, la terminal, el comercio, la referencia de la tienda y la tarjeta.

## Ciclo

1. VISA pide **retener** el importe (`POST /api/visa/tarjetas/retenciones`). Si el banco lo autoriza, baja el **disponible**, pero no el saldo, y no hay movimiento.
2. El cliente ve la retención como **pendiente** en el detalle de su cuenta y de su tarjeta.
3. VISA manda por RabbitMQ el **cargo** con el mismo `idOperacion`: la retención desaparece y se convierte en el movimiento del cargo, que baja el saldo.

## Reglas

- Mientras hay una retención, ese dinero ya no se puede gastar: se mira el disponible.
- Si VISA repite una retención con el mismo `idOperacion`, no se vuelve a retener y se responde lo mismo que la primera vez.
- Las retenciones las crea VISA: el cliente solo las ve.
