---
description: Con qué paga el cliente en las tiendas: número, estados y límite diario
---

# Tarjeta

Ligada a una cuenta: lo que se paga con ella se resta de esa cuenta. Tiene su número, su caducidad, su CVV, su estado y su límite diario.

## Qué puede hacer el cliente

- **Pedirla**: la tiene al momento, sin aprobación; el número, la caducidad y el CVV se generan solos, con un límite diario de **3.000 €**.
- **Consultarla**: número, caducidad, CVV, límite diario, lo retenido y los cargos hechos con ella.
- **Cambiar el límite diario**: hasta **5.000 €** al momento; por encima, se queda pendiente de que lo autorice un trabajador.
- **Bloquear, desbloquear y cancelar**: la bloquea si no la encuentra y la desbloquea cuando aparece; la cancela para siempre, tras confirmarlo.

## Reglas

- El **BIN** (los 6 primeros dígitos) empieza por 4 y es del banco: las nuestras empiezan por `411111`.
- Estados: `ACTIVA`, `BLOQUEADA`, `CANCELADA`. Una bloqueada se desbloquea; una cancelada, no.
- Ni bloqueada ni cancelada admiten pagos nuevos, pero lo ya retenido se carga igual.
- Si el trabajador **autoriza** el límite pedido, el pedido pasa a ser su límite; si lo **rechaza**, se queda el que tenía. En los dos casos deja de haber límite pendiente.
- El CVV no se guarda en el banco: la tienda lo manda a VISA al cobrar y nadie más lo guarda.
