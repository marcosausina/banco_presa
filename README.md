# Banco Mislata (`banco_presa`)

Aplicación de banca online del proyecto de DAW: los clientes (particulares y empresas) abren cuentas, hacen transferencias y piden tarjetas; los trabajadores atienden a los clientes desde su panel; los cobros con tarjeta llegan de VISA y las transferencias entre bancos van por RabbitMQ.

**Equipo:** Marcos Ausina y Pablo
**Módulo:** Despliegue y proyecto (DAW)
**Enunciado:** https://logongas.es/doku.php?id=clase:daw:daw-proyecto:aplicaciones:banco

## Stack

- **Frontend:** Angular + Angular Material, servido por nginx
- **Backend:** Spring Boot (Java), con MariaDB y Flyway
- **Mensajería:** RabbitMQ (compartido con el resto de aplicaciones de la clase)
- **Despliegue:** Docker Compose, en `http://<alumno>.daw.cip.fpmislata.com`

## Wiki del proyecto

Toda la documentación vive en [`agents_wiki/`](agents_wiki/index.md):

- [`agents_wiki/dominio/`](agents_wiki/dominio/glosario.md) — qué hace la aplicación y para quién (sin código)
- [`agents_wiki/comun/`](agents_wiki/comun/arquitectura.md) — lo técnico común: arquitectura, API, git, despliegue, tests
- [`agents_wiki/front/`](agents_wiki/front/arquitectura.md) — lo técnico del frontend
- [`agents_wiki/back/`](agents_wiki/back/arquitectura.md) — lo técnico del backend

La entrada es [`agents_wiki/index.md`](agents_wiki/index.md) y las reglas de la wiki están en [`agents_wiki/wiki.md`](agents_wiki/wiki.md).

## Estado

- [x] Wiki inicial (dominio completo a partir del enunciado)
- [ ] Breadboards / wireframes
- [ ] API OpenAPI
- [ ] Backend Spring Boot
- [ ] Frontend Angular
- [ ] Tests
- [ ] Despliegue
