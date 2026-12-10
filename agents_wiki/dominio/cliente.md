---
description: El titular de las cuentas: particular o empresa, sus datos y su acceso
---

# Cliente

El titular de las cuentas. Un particular tiene nombre y DNI; una empresa, nombre, CIF y una API key (con su fecha de creación) para usar el banco desde su aplicación. Los dos entran en la banca online con su DNI o su CIF y su contraseña.

## Qué puede hacer

- **Registrarse**: él solo, como particular o como empresa. Al registrarse llega a sus cuentas.
- **Entrar**: con su documento y su contraseña. Al **cuarto intento fallido** su acceso se bloquea, con la fecha del bloqueo, y solo lo desbloquea un trabajador.
- **Ver sus datos y cambiar su contraseña**: en «Mis datos». No se da de baja.

## Reglas

- Dos tipos (`PARTICULAR`, `EMPRESA`); lo demás es igual para los dos.
- Sin baja de clientes: nadie da de baja, y los trabajadores no dan de alta, cambian ni dan de baja clientes.
- La API key la crea un trabajador; si la vuelve a crear, la nueva sustituye a la anterior.
- Solo puede ser del banco propio: su `bancoId` nunca es el de otro banco de la lista.
