---
description: El proceso completo de un cobro con tarjeta, de la retención al cargo y al abono
---

# Cobro con tarjeta

Un cliente paga en una tienda con su tarjeta. VISA es quien manda: le pide al banco que retenga y, después, le manda cargar y abonar por RabbitMQ.

## Escenario

1. El banco de la **tienda** recibe de VISA `GET /api/visa/comercios/{fuc}`: responde con el nombre del comercio y sus terminales.
2. El banco del que **paga** recibe de VISA `POST /api/visa/tarjetas/retenciones`: retiene el importe en su cuenta y responde `AUTORIZADO`.
3. El banco del que **paga** lee de la cola `banco.tarjeta.cargo.{banco}` el mensaje de VISA: convierte la retención en el **cargo** en la cuenta del que paga.
4. El banco de la **tienda** lee de la cola `banco.comercio.abono.{banco}` el mensaje de VISA: **abona** el importe en la cuenta en la que cobra el comercio.

Si la tienda y el que pagan son del mismo banco, ese banco hace los cuatro pasos.

## Autorización de la retención

La retención comprueba, **en orden**, y responde con el primer motivo que falla sin tocar nada:

1. Que la tarjeta existe.
2. Que no está caducada, bloqueada ni cancelada.
3. Que el CVV coincide.
4. Que hay disponible.
5. Que no se pasa el límite diario.

## Reglas

- Lo retenido baja el disponible, no el saldo; el cargo baja el saldo.
- Lo repetido no se hace dos veces: misma retención con el mismo `idOperacion`, mismo cargo o mismo abono no se repiten.
- Los mensajes de VISA no fallan: lo que había que comprobar se comprobó al retener, así que el cargo y el abono se hacen siempre y no se responden.
