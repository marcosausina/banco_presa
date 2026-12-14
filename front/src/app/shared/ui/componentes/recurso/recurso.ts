import { Injectable, ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';

import { Cargando } from '../cargando/cargando';

/** Lo que mlt-recurso necesita de un httpResource de api/. */
export interface EstadoRecurso {
  value(): unknown | null | undefined;
  error(): unknown;
  isLoading(): boolean;
}

/** Lo que mlt-recurso pone a disposición de lo que hay dentro (la tabla o la ficha). */
@Injectable()
export class DatosRecurso {
  /** true mientras el recurso está cargando. */
  readonly cargando = signal(false);
  /** Los mensajes de error si la carga ha fallado. */
  readonly error = signal<string[] | null>(null);
  /** El valor del recurso cuando ha cargado: una lista, una ficha... */
  readonly valor = signal<unknown | null>(null);

  actualizar(cargando: boolean, error: string[] | null, valor: unknown): void {
    this.cargando.set(cargando);
    this.error.set(error);
    this.valor.set(valor);
  }
}

// Recibe un httpResource de api/ y pasa sus datos a la tabla o la ficha de dentro, mientras
// muestra la carga y los errores (ADR-01 del front). El formato de los errores del back no
// está decidido todavía (comun/api.md): mientras tanto, el mensaje es genérico.
@Component({
  selector: 'mlt-recurso',
  imports: [Cargando],
  templateUrl: './recurso.html',
  providers: [DatosRecurso],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Recurso {
  /** El httpResource de api/ cuyo estado se muestra. */
  readonly recurso = input.required<EstadoRecurso>();

  protected readonly datosRecurso = inject(DatosRecurso);

  constructor() {
    effect(() => {
      const estado = this.recurso();
      const error = estado.error();
      this.datosRecurso.actualizar(
        estado.isLoading(),
        error === null ? null : ['No se ha podido cargar.'],
        estado.value() ?? null,
      );
    });
  }
}
