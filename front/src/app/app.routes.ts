import { Routes } from '@angular/router';

// Una ruta por funcionalidad, cargada con loadChildren, todas hijas del main-layout.
// Las funcionalidades se van añadiendo aquí con cada issue; de momento el marco queda
// montado y el comodín lleva a él. Cuando llegue el login (sin él en este corte) su ruta
// irá fuera del marco, con el loginGuard, como está en la wiki.
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/common/main-layout/main-layout').then((m) => m.MainLayout),
    children: [],
  },
  { path: '**', redirectTo: '' },
];
