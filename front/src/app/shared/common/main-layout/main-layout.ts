import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { map } from 'rxjs';

import { Cabecera } from '../cabecera/cabecera';
import { MenuLateral } from '../menu-lateral/menu-lateral';
import { Pie } from '../pie/pie';

// El marco: cabecera, menú lateral, contenido y pie. Las páginas van dentro de él; lo que
// sale fuera (el login) no pasa por aquí.
@Component({
  selector: 'mlt-main-layout',
  imports: [
    RouterOutlet,
    MatSidenavContainer,
    MatSidenav,
    MatSidenavContent,
    Cabecera,
    MenuLateral,
    Pie,
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayout {
  private readonly breakpoints = inject(BreakpointObserver);

  /** En móvil el menú se abre con la hamburguesa; a partir de tablet queda fijo y abierto. */
  protected readonly fijo = signal(true);
  protected readonly abierto = signal(true);

  constructor() {
    this.breakpoints
      .observe(Breakpoints.Handset)
      .pipe(takeUntilDestroyed(), map((estado) => estado.matches))
      .subscribe((movil) => {
        this.fijo.set(!movil);
        this.abierto.set(!movil);
      });
  }
}
