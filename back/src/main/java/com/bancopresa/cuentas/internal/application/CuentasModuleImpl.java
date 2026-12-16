package com.bancopresa.cuentas.internal.application;

import com.bancopresa.cuentas.CuentasModule;
import org.springframework.stereotype.Component;

/**
 * Implementación de la API pública del módulo de cuentas.
 *
 * <p>Por aquí entra solo lo que viene de otro módulo: delega en el servicio de
 * dominio, que aplica sus reglas e invariantes sin contexto de persona usuaria.
 * Las políticas de acceso se comprueban en los casos de uso, no aquí.</p>
 *
 * <p>Las operaciones se definen con la API del primer corte (issue #5).</p>
 */
@Component
class CuentasModuleImpl implements CuentasModule {
}
