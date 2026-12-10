---
description: Las tablas de MariaDB y su esquema con Flyway
---

# Datos

Las tablas de MariaDB, con los campos como se llaman en Java. El esquema se crea con **Flyway**.

## Tablas

**Cliente**: `id: Long`, `tipo: TipoCliente`, `nombre: String`, `documento: String`, `contrasena: String`, `apiKey: String`, `fechaApiKey: LocalDateTime`, `intentosFallidos: int`, `fechaBloqueo: LocalDateTime`, `bancoId: Long`

**Cuenta**: `id: Long`, `iban: String`, `saldo: BigDecimal`, `cerrada: boolean`, `clienteId: Long`

**Movimiento**: `id: Long`, `fecha: LocalDateTime`, `concepto: String`, `importe: BigDecimal`, `saldo: BigDecimal`, `comercio: String`, `referencia: String`, `cuentaId: Long`, `tarjetaId: Long`, `terminalId: Long`, `transferenciaId: Long`

**Retencion**: `id: Long`, `idOperacion: String`, `fecha: LocalDateTime`, `importe: BigDecimal`, `fuc: String`, `terminal: String`, `comercio: String`, `referencia: String`, `tarjetaId: Long`

**Transferencia**: `id: String`, `fecha: LocalDateTime`, `nombreDestino: String`, `ibanDestino: String`, `importe: BigDecimal`, `concepto: String`, `cuentaOrigenId: Long`

**Tarjeta**: `id: Long`, `numero: String`, `caducidad: String`, `cvv: String`, `estado: EstadoTarjeta`, `limiteDiario: BigDecimal`, `limitePedido: BigDecimal`, `fechaLimitePedido: LocalDateTime`, `cuentaId: Long`

**Comercio**: `id: Long`, `fuc: String`, `nombre: String`, `dadoDeBaja: boolean`, `cuentaId: Long`

**Terminal**: `id: Long`, `numero: String`, `comercioId: Long`

**Banco**: `id: Long`, `codigo: String`, `nombre: String`, `propio: boolean`

**Trabajador**: `id: Long`, `nombre: String`, `email: String`, `contrasena: String`, `fechaAlta: LocalDate`, `bancoId: Long`

## Enumeraciones

- `TipoCliente`: `PARTICULAR`, `EMPRESA`
- `EstadoTarjeta`: `ACTIVA`, `BLOQUEADA`, `CANCELADA`

## Relaciones

- Cliente 1—\* Cuenta
- Cuenta 1—\* Movimiento
- Cuenta 1—\* Tarjeta
- Tarjeta 1—\* Retencion
- Transferencia 1—\* Movimiento (origen)
- Cuenta 1—\* Comercio
- Comercio 1—\* Terminal
- Banco 1—\* Cliente y Banco 1—\* Trabajador

## Reglas de datos

- Los importes son `BigDecimal`.
- El CVV de la tarjeta **no se guarda** (ver [Seguridad](seguridad.md)); el campo solo existe en el enunciado porque la tarjeta lo tiene al crearse.
- El id de `Transferencia` es un `String` con el formato `1234-2026-000871`.
- El diagrama entidad-relación completo está en el enunciado: <https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:banco>
