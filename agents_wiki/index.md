# Wiki de Banco Mislata

Banca online para particulares y empresas: cuentas, tarjetas y transferencias; cobros con tarjeta a través de VISA y transferencias entre bancos por RabbitMQ.
El proyecto tiene dos partes: el back, en Java + Spring Boot como monolito modular con MariaDB y Flyway, y el front, en Angular con Angular Material y SASS. Todo se despliega con Docker Compose, con nginx por delante.
Esta wiki cuenta qué hace la aplicación, cómo está construida y por qué. Es la referencia tanto para quien programa como para los agentes que trabajen en el proyecto.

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

- [Arquitectura](comun/arquitectura.md) — Visión general de la arquitectura, las dos partes del sistema y cómo se comunican.
- [Decisiones comunes](comun/ADR.md) — Decisiones que afectan a todo el proyecto
- [Colaboración](comun/colaboracion.md) — Cómo nos repartimos el trabajo Marcos y Pablo y las reglas para trabajar los dos con agentes
- [API](comun/api.md) — El contrato REST entre front y back: JWT, API key y errores
- [Compilar y arrancar](comun/compilar-y-arrancar.md) — Cómo construir y levantar la aplicación en local
- [Despliegue](comun/despliegue.md) — Cómo se despliega en el servidor del instituto
- [Tests](comun/e2e.md) — Los tests: unitarios, de arquitectura, de API y E2E
- [Git](comun/git.md) — Cómo trabajamos con git: ramas, commits e issues

## Back

- [Arquitectura del back](back/arquitectura.md) — Monolito modular, módulos de negocio con API pública e internal, capas, dos flujos de entrada y verificación con Spring Modulith y ArchUnit.
- [Decisiones del back](back/ADR.md) — Decisiones de la arquitectura del back y por qué.
- [Glosario del back](back/glosario.md) — Las palabras propias del back y qué significan.
- [Seguridad](back/seguridad.md) — Login con JWT, bloqueo por intentos y API key
- [Datos](back/datos.md) — Las tablas de MariaDB y su esquema con Flyway

## Front

- [Arquitectura del front](front/arquitectura.md) — Estructura de carpetas del front en Angular, con api, core, shared y features, rutas y reglas de importación.
- [Decisiones del front](front/ADR.md) — Decisiones de la arquitectura del front y por qué.
- [Glosario del front](front/glosario.md) — Las palabras propias del front y qué significan.
- [Los diálogos](front/dialogos.md) — Cómo se crean y se abren los diálogos, con el marco mlt-dialogo, los servicios con ConfiguracionDialogo y dónde va cada fichero.
- [El sistema de diseño](front/sistema-diseno/TEMA.md) — El sistema de diseño propio, con las carpetas de SASS, BEM, tokens, globales, layouts y la personalización de Angular Material.
- [Pantallas](front/pantallas.md) — Las pantallas de la banca online y del panel, con su navegación
