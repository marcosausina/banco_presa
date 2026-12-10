---
description: Rutas HTTP y colas RabbitMQ del banco, con sus reglas de idempotencia
---

# Integraciones

El banco no está solo: habla con VISA, con los otros bancos y con las empresas clientes.

## API HTTP (con la cabecera `X-API-Key`)

| Ruta | Quién la llama | Para qué |
| --- | --- | --- |
| `GET /api/cuentas/{iban}/movimientos?desde={fecha}` | Empresas | Consulta los movimientos de una de sus cuentas desde una fecha, del más antiguo al más reciente. |
| `POST /api/transferencias` | Empresas | Ordena una transferencia desde una de sus cuentas, con el número de pedido que paga como concepto. |
| `GET /api/visa/comercios/{fuc}` | VISA | Comprueba que el comercio existe y saca su nombre y sus terminales. |
| `POST /api/visa/tarjetas/retenciones` | VISA | Pide retener el importe de un cobro en una tarjeta del banco, y el banco lo autoriza o lo deniega. |

## Colas que escucha

| Cola | Quién la envía | Para qué |
| --- | --- | --- |
| `banco.tarjeta.cargo.{banco}` | VISA | Cargar en la cuenta de la tarjeta lo que se retuvo al autorizar un cobro. |
| `banco.comercio.abono.{banco}` | VISA | Ingresar un cobro con tarjeta en la cuenta de un comercio del banco. |
| `banco.transferencia.orden.{banco}` | Otros bancos | Una transferencia a una cuenta de este banco, o la devolución de una que no pudo abonar. |

## Colas que publica

| Cola | A quién se envía | Para qué |
| --- | --- | --- |
| `banco.transferencia.orden.{otroBanco}` | Otros bancos | Una transferencia a una cuenta de otro banco; `{otroBanco}` es el código de ese banco, que va en el IBAN de destino. |
| `comercio.transferencia.recibida.{CIF}` | Empresas | El aviso de que le ha llegado una transferencia. |

## Reglas de integración

- **API key**: `/api/visa/…` solo acepta la clave de VISA; las demás, solo las de las empresas. Una petición sin cabecera o con una clave que no vale para esa ruta recibe `401`, sin cuerpo.
- **Lo repetido no se hace dos veces**: misma retención con el mismo `idOperacion`, mismo `tarjeta.cargo` o `comercio.abono` con el mismo `idOperacion`, o misma `transferencia.orden` con el mismo `id` no se vuelven a hacer.
- **Los mensajes de VISA no fallan**: el cargo y el abono se hacen siempre y no se responden.
- **Transferencia a un banco que no está en la lista**: se da por enviada y no se publica nada.
- **Devolución**: ver [Transferencias](transferencias.md).
- **Aviso a las empresas**: a toda empresa a la que le llega una transferencia; a un particular, nada.
