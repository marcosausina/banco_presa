import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// El botón del sistema de diseño: no usa matButton, lleva su propio CSS con BEM y tokens,
// porque es el bloque con el que se construye el sistema (ADR-03 del sistema de diseño).
// Se usa así: <button boton funcion="peligrosa" importancia="secundaria">Borrar</button>.
@Component({
  selector: 'button[boton]',
  template: '<ng-content />',
  styleUrl: './boton.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.c-boton]': 'true',
    '[class.c-boton--funcion-normal]': "funcion() === 'normal'",
    '[class.c-boton--funcion-alternativa]': "funcion() === 'alternativa'",
    '[class.c-boton--funcion-peligrosa]': "funcion() === 'peligrosa'",
    '[class.c-boton--importancia-primaria]': "importancia() === 'primaria'",
    '[class.c-boton--importancia-secundaria]': "importancia() === 'secundaria'",
    '[class.c-boton--importancia-terciaria]': "importancia() === 'terciaria'",
  },
})
export class Boton {
  /** La función elige el color: normal, alternativa o peligrosa. */
  readonly funcion = input<'normal' | 'alternativa' | 'peligrosa'>('normal');
  /** La importancia decide dónde va el color: fondo, borde o texto. */
  readonly importancia = input<'primaria' | 'secundaria' | 'terciaria'>('primaria');
}
