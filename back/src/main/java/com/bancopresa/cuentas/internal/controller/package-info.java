/**
 * Entrada por HTTP del módulo de cuentas: los controllers.
 *
 * <p>El flujo que empieza aquí es Controller → UseCase → Service; las políticas
 * de acceso las comprueba el caso de uso, no el controller. Las rutas y su JSON
 * los define la API del primer corte (issue #5).</p>
 */
package com.bancopresa.cuentas.internal.controller;
