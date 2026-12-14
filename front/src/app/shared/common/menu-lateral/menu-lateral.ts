import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MatListItem,
  MatListItemIcon,
  MatListItemTitle,
  MatNavList,
} from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface OpcionMenu {
  titulo: string;
  icono: string;
  ruta: string;
}

// El menú lateral del marco. Las opciones son las funcionalidades de la zona; en este
// esqueleto solo está la del primer corte (Cuentas), que el issue del listado pondrá en
// marcha. Cada funcionalidad que llegue añade aquí su opción.
@Component({
  selector: 'mlt-menu-lateral',
  imports: [
    MatNavList,
    MatListItem,
    MatListItemIcon,
    MatListItemTitle,
    MatIcon,
    RouterLink,
    RouterLinkActive,
  ],
  template: `
    <mat-nav-list>
      @for (opcion of opciones; track opcion.ruta) {
        <a
          mat-list-item
          [routerLink]="opcion.ruta"
          routerLinkActive="menu-lateral__opcion--activa"
        >
          <mat-icon matListItemIcon>{{ opcion.icono }}</mat-icon>
          <span matListItemTitle>{{ opcion.titulo }}</span>
        </a>
      }
    </mat-nav-list>
  `,
  styleUrl: './menu-lateral.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuLateral {
  protected readonly opciones: OpcionMenu[] = [
    { titulo: 'Cuentas', icono: 'account_balance', ruta: 'cuentas' },
  ];
}
