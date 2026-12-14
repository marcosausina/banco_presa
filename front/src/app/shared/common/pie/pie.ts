import { ChangeDetectionStrategy, Component } from '@angular/core';

// El pie del marco.
@Component({
  selector: 'mlt-pie',
  template: `<footer class="pie">Banco Mislata</footer>`,
  styleUrl: './pie.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pie {}
