package com.bancopresa.cuentas;

/**
 * API pública del módulo de cuentas.
 *
 * <p>Es lo único que otros módulos conocen y usan de este módulo, junto con los
 * DTO de {@code com.bancopresa.cuentas.dto}. La implementación vive en
 * {@code internal/application} ({@code CuentasModuleImpl}) y delega en el servicio
 * de dominio; todo lo demás queda privado en {@code internal}.</p>
 *
 * <p>Las operaciones del contrato se definen con la API del primer corte (issue #5);
 * aquí solo está el esqueleto del módulo (issue #3).</p>
 */
public interface CuentasModule {
}
