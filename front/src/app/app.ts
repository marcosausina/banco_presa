import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// El componente raíz no pinta nada: solo el router-outlet. El marco de la app va en
// shared/common/main-layout, para que lo que salga fuera del marco (el login) no lo lleve.
@Component({
  selector: 'mlt-app',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
