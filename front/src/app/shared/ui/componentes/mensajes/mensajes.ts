import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

// Los mensajes de error, de aviso o de información: Material no tiene nada parecido
// (ADR-01 del front).
@Component({
  selector: 'mlt-mensajes',
  imports: [MatIcon],
  templateUrl: './mensajes.html',
  styleUrl: './mensajes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Mensajes {
  /** Los mensajes a mostrar; no pinta nada con null o con la lista vacía. */
  readonly mensajes = input<string[] | null>(null);
  readonly severidad = input<'error' | 'aviso' | 'info'>('error');

  protected readonly icono = computed(() => {
    switch (this.severidad()) {
      case 'aviso':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'error';
    }
  });
}
