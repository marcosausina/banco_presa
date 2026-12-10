---
description: Las palabras del banco y qué significan
---

# Glosario

- **API key**: la clave con la que una empresa (o VISA) usa la API del banco. La manda en la cabecera `X-API-Key` de cada petición. La crea un trabajador desde el panel.
- **Banco propio**: nuestro banco en la tabla de bancos. Es el único marcado como propio y no se borra.
- **BIN**: los 6 primeros dígitos del número de una tarjeta. Empiezan por 4 y no se repiten entre bancos: las nuestras empiezan por `411111`. VISA los tiene apuntados y así sabe de qué banco es cada tarjeta.
- **Cargo**: el movimiento que convierte una retención en dinero cobrado de la cuenta de la tarjeta.
- **Código de banco**: los 4 dígitos que identifican a cada banco de la clase. Va dentro del IBAN (posiciones 4-8), dentro del FUC (los 4 primeros) y forma el nombre de sus colas (`banco.transferencia.orden.1234`). El de Banco Mislata es el `1234`.
- **Comercio**: lo que da de alta una empresa para cobrar con tarjeta, asociado a la cuenta en la que cobra.
- **DEVOLUCION**: el concepto de la transferencia con la que un banco devuelve el dinero de otra que no pudo abonar. Cita el id de la que devuelve (`DEVOLUCION 1234-2026-000871`).
- **Disponible**: el saldo menos lo retenido. Es lo que se puede gastar.
- **FUC**: el número de comercio, de 9 dígitos; los 4 primeros son el código del banco (`123400017`). La empresa lo manda a VISA en cada cobro.
- **IBAN**: los 24 caracteres de una cuenta: `ES`, 2 dígitos de control, los 4 del código del banco, 4 de oficina, 2 de control y 10 de cuenta. Las cuentas del banco propio empiezan por `ES.. 1234 ….`.
- **Límite diario**: lo que se puede pagar con una tarjeta en un día, contando lo retenido. Una tarjeta nueva tiene 3.000 €; el cliente lo sube él solo hasta 5.000 €, y por encima lo autoriza un trabajador.
- **Límite pedido**: el límite diario que el cliente ha pedido por encima de 5.000 € y sigue pendiente de que lo autorice un trabajador.
- **Retención**: el dinero que VISA aparta de una cuenta al autorizar un pago con tarjeta. Baja el disponible, no el saldo, y no genera movimiento.
- **Saldo**: el dinero que de verdad está en la cuenta.
- **Terminal**: un datáfono de un comercio, con su número (`001`, `002`…). Su número queda apuntado en el movimiento de cada cobro.
