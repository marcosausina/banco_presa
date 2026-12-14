import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

// Una columna de mlt-tabla: no pinta nada, solo dice qué muestra. Una tabla de Material
// necesita un matColumnDef, un matHeaderCellDef y un matCellDef por columna; con
// mlt-columna es una línea por columna (ADR-01 del front).
@Component({
  selector: 'mlt-columna',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Columna {
  /** El campo del objeto que muestra; es también el nombre interno de la columna. */
  readonly campo = input.required<string>();
  readonly titulo = input.required<string>();
  /** Columna protagonista: el nombre, el importe... */
  readonly destacada = input(false, { transform: booleanAttribute });
  /** Columna de apoyo: fechas, descripciones... */
  readonly secundaria = input(false, { transform: booleanAttribute });
}
