import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';

// La cabecera del marco: el nombre de la app y, en móvil, la hamburguesa del menú.
@Component({
  selector: 'mlt-cabecera',
  imports: [MatToolbar, MatIconButton, MatIcon],
  template: `
    <mat-toolbar class="cabecera">
      @if (!fijo()) {
        <button matIconButton type="button" (click)="menuPulsado.emit()" aria-label="Abrir el menú">
          <mat-icon>menu</mat-icon>
        </button>
      }
      <span class="cabecera__titulo">Banco Mislata</span>
    </mat-toolbar>
  `,
  styleUrl: './cabecera.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cabecera {
  /** Si el menú está fijo en pantalla (tablet y arriba) o se abre con la hamburguesa. */
  readonly fijo = input(true);
  readonly menuPulsado = output<void>();
}
