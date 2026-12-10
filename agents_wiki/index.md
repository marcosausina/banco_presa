# Wiki de Banco Mislata

Banca online para particulares y empresas: cuentas, tarjetas y transferencias; cobros con tarjeta a través de VISA y transferencias entre bancos por RabbitMQ.
Front en Angular (`front/`), API REST en Spring Boot (`back/`), MariaDB y RabbitMQ.
Esta wiki cuenta qué hace la aplicación, cómo está construida y por qué.

- [Cómo funciona esta wiki](wiki.md) — Carpetas, nombres reservados y formato de cada fichero de la wiki

## Dominio

- [Glosario](dominio/glosario.md) — Las palabras del banco y qué significan
- [Usuarios](dominio/usuarios.md) — Quién usa la aplicación y qué puede hacer cada uno
- [Cliente](dominio/cliente.md) — El titular de las cuentas: particular o empresa, sus datos y su acceso
- [Cuenta](dominio/cuenta.md) — Dónde está el dinero: IBAN, saldo, disponible y cierre
- [Movimiento](dominio/movimiento.md) — Cada entrada o salida de dinero y qué guarda según su origen
- [Retención](dominio/retencion.md) — El dinero que VISA aparta al autorizar un pago, hasta que llega el cargo
- [Transferencia](dominio/transferencia.md) — La orden de mandar dinero entre cuentas y entre bancos
- [Tarjeta](dominio/tarjeta.md) — Con qué paga el cliente en las tiendas: número, estados y límite diario
- [Comercio](dominio/comercio.md) — Lo que da de alta una empresa para cobrar con tarjeta, con su FUC
- [Terminal](dominio/terminal.md) — El datáfono con el que un comercio cobra, con su número
- [Banco](dominio/banco.md) — La lista de bancos de la clase y el código que forma los IBAN y las colas
- [Trabajador](dominio/trabajador.md) — El empleado del banco y lo que gestiona desde el panel
- [Cobro con tarjeta](dominio/cobro-con-tarjeta.md) — El proceso completo de un cobro con tarjeta, de la retención al cargo y al abono
- [Transferencias](dominio/transferencias.md) — Cómo se mueve el dinero: ordenar, mismo banco, otro banco, devolución y aviso
- [Integraciones](dominio/integraciones.md) — Rutas HTTP y colas RabbitMQ del banco, con sus reglas de idempotencia

## Común

- [Decisiones comunes](comun/ADR.md) — Decisiones que afectan a todo el proyecto
- [Arquitectura](comun/arquitectura.md) — Las piezas de la aplicación y cómo se comunican
- [API](comun/api.md) — El contrato REST entre front y back: JWT, API key y errores
- [Compilar y arrancar](comun/compilar-y-arrancar.md) — Cómo construir y levantar la aplicación en local
- [Despliegue](comun/despliegue.md) — Cómo se despliega en el servidor del instituto
- [Tests](comun/e2e.md) — Los tests: unitarios, de arquitectura, de API y E2E
- [Git](comun/git.md) — Cómo trabajamos con git: ramas, commits e issues

## Front

- [Decisiones del front](front/ADR.md) — Decisiones del frontend
- [Arquitectura del front](front/arquitectura.md) — Cómo está organizado el frontend en Angular
- [Pantallas](front/pantallas.md) — Las pantallas de la banca online y del panel, con su navegación

## Back

- [Decisiones del back](back/ADR.md) — Decisiones del backend
- [Arquitectura del back](back/arquitectura.md) — Cómo está organizado el backend en Spring Boot
- [Seguridad](back/seguridad.md) — Login con JWT, bloqueo por intentos y API key
- [Datos](back/datos.md) — Las tablas de MariaDB y su esquema con Flyway
