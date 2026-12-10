# Banco Mislata (`banco_presa`)

Aplicación de banca online del proyecto de DAW: los clientes (particulares y empresas) abren cuentas, hacen transferencias y piden tarjetas; los trabajadores atienden a los clientes desde su panel; los cobros con tarjeta llegan de VISA y las transferencias entre bancos van por RabbitMQ.

**Equipo:** Marcos Ausina y Pablo
**Módulo:** Despliegue y proyecto (DAW)
**Enunciado:** https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:banco

## Stack

- **Frontend:** Angular + Angular Material, servido por nginx
- **Backend:** Spring Boot (Java) como monolito modular, con MariaDB y Flyway
- **Mensajería:** RabbitMQ (compartido con el resto de aplicaciones de la clase)
- **Despliegue:** Docker Compose, en `http://<alumno>.daw.cip.fpmislata.com`

## Wiki del proyecto

Toda la documentación vive en [`agents_wiki/`](agents_wiki/index.md):

- [`agents_wiki/dominio/`](agents_wiki/dominio/glosario.md) — qué hace la aplicación y para quién (sin código)
- [`agents_wiki/comun/`](agents_wiki/comun/arquitectura.md) — lo técnico común: arquitectura, API, git, despliegue, tests
- [`agents_wiki/front/`](agents_wiki/front/arquitectura.md) — lo técnico del frontend, con el sistema de diseño
- [`agents_wiki/back/`](agents_wiki/back/arquitectura.md) — lo técnico del backend

La entrada es [`agents_wiki/index.md`](agents_wiki/index.md). La base técnica de la wiki (arquitectura del back y del front, sistema de diseño y diálogos) viene del repo del profesor (`lgonzalezmislata/prueba2`).

## Arnés de agentes

- **[Skills](.claude/skills/)**: `k-wiki` (reglas de la wiki), `do-git-commit`, `do-git-issue-create`, `do-git-issue-close`, `do-plan` y `do-plan-aplicar` (planes), `do-agent-progress` (progreso), `angular-developer`, `angular-material-developer` y `java-spring-framework` (referencias técnicas).
- **Planes**: en [`agents_plans/`](agents_plans), según la clave `planes` de [`agents.config.json`](agents.config.json).

## Estado

- [x] Wiki inicial (dominio del banco + arquitectura del kit del profesor)
- [x] Skills y arnés de agentes
- [ ] Breadboards / wireframes
- [ ] API OpenAPI
- [ ] Backend Spring Boot
- [ ] Frontend Angular
- [ ] Tests
- [ ] Despliegue
