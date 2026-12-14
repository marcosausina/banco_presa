import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// Un campo de solo lectura: Material no tiene nada parecido (ADR-01 del front).
@Component({
  selector: 'mlt-campo-lectura',
  templateUrl: './campo-lectura.html',
  styleUrl: './campo-lectura.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampoLectura {
  readonly etiqueta = input.required<string>();
  readonly valor = input<string | number | null | undefined>(null);
}
