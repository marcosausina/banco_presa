import { HttpErrorResponse } from '@angular/common/http';

/** La ruta base de toda la API del back. Los servicios de api/ no escriben URLs a mano. */
export const API_BASE_URL = '/api';

/** Monta la URL de un endpoint de la API: apiUrl('Cuenta', id) → /api/Cuenta/7 */
export function apiUrl(...trozos: (string | number)[]): string {
  return `${API_BASE_URL}/${trozos.map((t) => t.toString()).join('/')}`;
}

/**
 * Saca los mensajes de una respuesta de error del back. El formato de los errores se fija
 * con el primer módulo que los devuelva (comun/api.md); esta versión de arranque entiende
 * lo más común — un texto plano o un JSON con sus mensajes en un campo — y se adaptará
 * cuando el formato esté decidido.
 */
export function mensajesError(error: unknown): string[] {
  if (!(error instanceof HttpErrorResponse)) {
    return ['No se ha podido hablar con el servidor.'];
  }

  const cuerpo = error.error;

  if (typeof cuerpo === 'string' && cuerpo.trim() !== '') {
    return [cuerpo];
  }

  if (cuerpo && typeof cuerpo === 'object') {
    const mensajes = Object.values(cuerpo as Record<string, unknown>)
      .filter((valor): valor is string => typeof valor === 'string')
      .flatMap((texto) => texto.split('\n'))
      .filter((texto) => texto.trim() !== '');

    if (mensajes.length > 0) {
      return mensajes;
    }
  }

  return [`Error ${error.status} al hablar con el servidor.`];
}
