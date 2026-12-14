import { Component, input, ViewEncapsulation } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDialogClose } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';

/** El título y, si hace falta, el tamaño de un diálogo; el primer argumento de todo open(). */
export interface ConfiguracionDialogo {
  titulo: string;
  width?: string;
  maxWidth?: string;
}

// El marco de todos los diálogos: la cabecera con el título y la ×, y el contenido de cada
// diálogo dentro. Sus ficheros se copian tal cual y no hay que modificarlos (dialogos.md).
@Component({
  selector: 'mlt-dialogo',
  imports: [MatDialogClose, MatIcon, MatIconButton],
  templateUrl: './dialogo.html',
  styleUrl: './dialogo.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-dialogo' },
})
export class Dialogo {
  readonly titulo = input.required<string>();
}
