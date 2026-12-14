import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

// El título de una página: Material no tiene nada parecido (ADR-01 del front).
@Component({
  selector: 'mlt-titulo',
  imports: [MatIcon],
  templateUrl: './titulo.html',
  styleUrl: './titulo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Titulo {
  readonly titulo = input.required<string>();
  readonly icono = input<string | null>(null);
  readonly descripcion = input<string | null>(null);
  /** El tamaño del título: s, m, l (por defecto) o xl. */
  readonly tamanyo = input<'s' | 'm' | 'l' | 'xl'>('l');
}
