import { ChangeDetectionStrategy, Component } from '@angular/core';

// El contenedor que coloca el contenido de una página dentro del marco (layout, en
// shared/ui/layout/).
@Component({
  selector: 'mlt-pagina',
  template: '<ng-content />',
  styleUrl: './pagina.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagina {}
