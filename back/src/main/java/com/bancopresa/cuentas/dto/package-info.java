/**
 * DTO públicos del módulo de cuentas: el contrato con el exterior.
 *
 * <p>Se exponen con la interfaz nombrada {@code dto} para que otros módulos puedan
 * depender solo de aquí ({@code cuentas::dto}), no del resto del módulo.</p>
 *
 * <p>Los DTO llegan con la API del primer corte (issue #5).</p>
 */
@org.springframework.modulith.NamedInterface("dto")
package com.bancopresa.cuentas.dto;
