---
description: El empleado del banco y lo que gestiona desde el panel
---

# Trabajador

Un empleado del banco, con su nombre, su email, su contraseña y su fecha de alta. Entra al panel con su email.

## Qué puede hacer

- **Atender a los clientes**: buscarlos por nombre, DNI o CIF, o filtrarlos por tipo, y ver en su detalle sus datos, sus cuentas, sus tarjetas y sus comercios, sin poder cambiar nada.
- **Desbloquear clientes**: ve el listado de accesos bloqueados por intentos fallidos y les devuelve el acceso desde el propio listado.
- **Dar la API key a una empresa**: la crea desde el detalle del cliente y se la da. Si la vuelve a crear, la nueva sustituye a la anterior.
- **Autorizar límites**: ve las tarjetas con un límite pedido por encima del máximo y, en el listado, lo autoriza o lo rechaza.
- **Llevar la lista de bancos**: ver [Banco](banco.md).
- **Gestionar trabajadores**: da de alta uno nuevo y da de baja a los que ya no están.
- **Ver sus datos y cambiarlos**: en «Mis datos», su nombre, su email y su contraseña; no los de los demás.

## Reglas

- **No se registran**: lo da de alta otro trabajador. El primero es `admin` con contraseña `admin`, ya existe al instalar.
- Nadie se da de baja a sí mismo: así el panel nunca se queda sin trabajadores.
- El panel solo es accesible para trabajadores.
