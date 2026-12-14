import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';

// El campo de edición: envuelve mat-form-field y matInput, con la etiqueta y el botón de
// ver la contraseña. Envolverlo quita trabajo a todas las pantallas (ADR-01 del front).
@Component({
  selector: 'mlt-campo-edicion',
  imports: [MatFormField, MatLabel, MatInput, MatIconButton, MatIcon, MatSuffix],
  templateUrl: './campo-edicion.html',
  styleUrl: './campo-edicion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampoEdicion {
  readonly etiqueta = input.required<string>();
  readonly tipo = input<'texto' | 'contrasena' | 'numero' | 'email' | 'fecha'>('texto');
  readonly deshabilitado = input(false);
  /** El valor del campo, con enlace de dos vías: [(valor)]="campo". */
  readonly valor = model<string>('');

  /** Si se está mostrando la contraseña en claro. */
  protected readonly ver = signal(false);

  protected readonly tipoHtml = computed(() => {
    switch (this.tipo()) {
      case 'contrasena':
        return this.ver() ? 'text' : 'password';
      case 'numero':
        return 'number';
      case 'email':
        return 'email';
      case 'fecha':
        return 'date';
      default:
        return 'text';
    }
  });

  protected cambiar(evento: Event): void {
    this.valor.set((evento.target as HTMLInputElement).value);
  }
}
