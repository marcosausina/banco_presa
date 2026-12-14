import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

// La tarjeta: envuelve mat-card y le añade el título con icono y que se pueda plegar
// (ADR-01 del front).
@Component({
  selector: 'mlt-tarjeta',
  imports: [MatCard, MatCardContent, MatIconButton, MatIcon],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tarjeta {
  readonly titulo = input.required<string>();
  readonly icono = input<string | null>(null);
  /** Si se puede plegar; al plegarse, se esconde el contenido. */
  readonly plegable = input(false);

  protected readonly plegada = signal(false);

  protected cambiar(): void {
    this.plegada.set(!this.plegada());
  }
}
