package com.bancopresa;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Aplicación del Banco Presa: un monolito modular.
 *
 * <p>Cada paquete hijo directo de {@code com.bancopresa} es un módulo de negocio,
 * con su API pública en la raíz del paquete y su implementación en {@code internal}
 * (ver agents_wiki/back/arquitectura.md).</p>
 */
@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
