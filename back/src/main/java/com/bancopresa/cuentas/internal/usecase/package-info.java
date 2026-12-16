/**
 * Casos de uso del módulo de cuentas: los flujos iniciados por una persona usuaria.
 *
 * <p>Comprueban las políticas de acceso del flujo antes de llamar al servicio.
 * No se llaman entre sí ni desde la API pública; la operación compartida baja
 * al servicio.</p>
 */
package com.bancopresa.cuentas.internal.usecase;
