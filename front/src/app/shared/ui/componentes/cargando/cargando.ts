import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';

import { Mensajes } from '../mensajes/mensajes';

// La barra mientras carga, los errores si falla y el contenido al terminar (ADR-01 del
// front).
@Component({
  selector: 'mlt-cargando',
  imports: [MatProgressBar, Mensajes],
  templateUrl: './cargando.html',
  styleUrl: './cargando.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cargando {
  /** true mientras se está cargando. */
  readonly cargando = input(false, { transform: booleanAttribute });
  /** Los mensajes de error si la carga falló; null mientras va bien. */
  readonly error = input<string[] | null>(null);
}
