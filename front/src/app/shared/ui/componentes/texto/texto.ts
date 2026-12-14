import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// Un texto de la página: Material no tiene nada parecido (ADR-01 del front).
@Component({
  selector: 'mlt-texto',
  template: `
    <p class="texto" [class.texto--secundario]="variante() === 'secundario'">
      <ng-content />
    </p>
  `,
  styleUrl: './texto.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Texto {
  /** `secundario` lo apaga un poco: apoyos, descripciones, notas. */
  readonly variante = input<'normal' | 'secundario'>('normal');
}
