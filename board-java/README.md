# Board — Java (Spring Boot) — Eldryn

Projeto Kanban simples usando **Spring Boot** com REST API e front estático.
Pronto para rodar localmente com H2 (padrão).

## Requisitos
- JDK 17+
- Maven 3.8+

## Rodando
```bash
mvn spring-boot:run
# abre http://localhost:8080/index.html
```

## Endpoints
- `GET /api/tasks` — lista
- `POST /api/tasks` — cria { title, description?, status? }
- `GET /api/tasks/{id}` — detalhe
- `PATCH /api/tasks/{id}` — atualiza
- `DELETE /api/tasks/{id}` — deleta

## Configuração
- Altere `src/main/resources/application.properties` para mudar o banco.
- Para SQLite, configure `spring.datasource.url=jdbc:sqlite:board.db` e driver `org.sqlite.JDBC`.
