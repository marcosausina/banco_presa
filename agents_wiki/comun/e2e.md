---
description: Los tests: unitarios, de arquitectura, de API y E2E
---

# Tests

- **Backend**: tests unitarios y de arquitectura en `mvn package`.
- **API**: tests de API en `npm run test:api`.
- **E2E**: tests de extremo a extremo en `npm run test:e2e`.

## Qué probar primero

Las reglas de negocio son el mejor guion de tests:

- Una cuenta nunca queda en negativo (se mira el disponible).
- Bloqueo del acceso al cuarto intento fallido de login.
- La retención baja el disponible y el cargo baja el saldo.
- Idempotencia: lo repetido (misma retención, mismo cargo, mismo abono, misma transferencia) no se hace dos veces.
- Límite diario: hasta 5.000 € el cliente, por encima el trabajador.
