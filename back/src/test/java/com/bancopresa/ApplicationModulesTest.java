package com.bancopresa;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

/**
 * Verificación de la estructura modular: detecta ciclos entre módulos, accesos a
 * paquetes internos y dependencias no permitidas. No arranca el contexto de Spring.
 */
class ApplicationModulesTest {

    @Test
    void verifiesModuleStructure() {
        ApplicationModules.of(Application.class).verify();
    }
}
