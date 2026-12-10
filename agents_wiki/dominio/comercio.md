---
description: Lo que da de alta una empresa para cobrar con tarjeta, con su FUC
---

# Comercio

Lo que da de alta una empresa (cliente de tipo `EMPRESA`) para cobrar con tarjeta, asociado a la cuenta en la que cobra. Tiene su nombre, su número de comercio (FUC) y una o varias terminales.

## Qué puede hacer la empresa

- **Darlo de alta**: le pone un nombre y elige la cuenta en la que cobrará; el banco le da su FUC, y después añade sus terminales.
- **Consultarlos**: sus comercios con sus terminales y, en cada terminal, los cobros que ha recibido.
- **Cambiarlo o darlo de baja**: le cambia el nombre o la cuenta en la que cobra, o lo da de baja, tras confirmarlo.

## Reglas

- Solo las empresas tienen comercios.
- El **FUC** tiene 9 dígitos y los 4 primeros son el código del banco: el de Muebles Pérez en Banco Mislata es el `123400017`. Por los primeros dígitos del FUC sabe VISA de qué banco es el comercio.
- Un comercio dado de baja ya no cobra: el banco se lo dice a VISA.
