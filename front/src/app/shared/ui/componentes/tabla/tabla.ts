import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  output,
} from '@angular/core';
import { MatCard } from '@angular/material/card';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
} from '@angular/material/table';

import { Columna } from '../columna/columna';
import { DatosRecurso } from '../recurso/recurso';

// La tabla: envuelve mat-card y mat-table. Con mlt-columna, cada columna es una línea
// (ADR-01 del front).
@Component({
  selector: 'mlt-tabla',
  imports: [
    MatCard,
    MatTable,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCellDef,
    MatCell,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRowDef,
    MatRow,
  ],
  templateUrl: './tabla.html',
  styleUrl: './tabla.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabla {
  /** Los datos, cuando no llegan de un mlt-recurso que los traiga. */
  readonly datos = input<unknown[] | null>(null);
  /** Filas que se pueden pulsar. */
  readonly pulsable = input(false, { transform: booleanAttribute });
  /** La fila que se ha pulsado. */
  readonly filaPulsada = output<unknown>();

  private readonly columnasProyectadas = contentChildren(Columna);
  private readonly datosRecurso = inject(DatosRecurso, { optional: true });

  protected readonly columnas = computed(() => this.columnasProyectadas());
  protected readonly nombresColumnas = computed(() =>
    this.columnas().map((columna) => columna.campo()),
  );

  protected readonly filas = computed<unknown[]>(() => {
    const valor = this.datosRecurso?.valor() ?? this.datos();
    return Array.isArray(valor) ? valor : [];
  });

  protected pulsar(fila: unknown): void {
    if (this.pulsable()) {
      this.filaPulsada.emit(fila);
    }
  }

  protected valor(fila: unknown, campo: string): unknown {
    return (fila as Record<string, unknown>)[campo];
  }
}
