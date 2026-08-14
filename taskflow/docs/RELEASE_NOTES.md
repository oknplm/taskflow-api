# Release Notes

## v1.2.0 — Sprint 2 release
**Theme:** Complete task lifecycle management

### Added
- `PATCH /api/v1/tasks/:id` — partial task updates (status, label, sprint, etc.)
- `DELETE /api/v1/tasks/:id` — task deletion
- Query-param filtering on `GET /api/v1/tasks` by `status`, `label`, and `sprint`
- Pagination (`page`, `pageSize`) on task listing, capped at 100 per page
- Full input validation for `status` (`todo`/`in-progress`/`done`) and `label` (`bug`/`feature`/`tech-debt`)
- Acceptance test suite (`npm test`) covering all endpoints, including error paths

### Fixed
- **Pagination off-by-one**: the first page of results was silently
  dropping the last item on page boundaries due to an inclusive slice
  end. Root cause and fix are described in `POSTMORTEM.md`.

### Changed
- `docs/openapi.yaml` updated to reflect all new endpoints and query parameters.

### Known limitations
- Data is stored in-memory and resets on server restart (see Sprint 3 backlog).
- No authentication yet — not suitable for a public deployment as-is.

---

## v1.1.0 — Sprint 1 release
**Theme:** Foundations

### Added
- Initial Express API skeleton with `/health` endpoint
- `GET /api/v1/projects`, `POST /api/v1/projects`, `GET /api/v1/projects/:id`
- `GET /api/v1/tasks`, `POST /api/v1/tasks`, `GET /api/v1/tasks/:id`
- OpenAPI 3.0 specification (`docs/openapi.yaml`), served at runtime via `/openapi.yaml`
- CI pipeline running tests on Node 18.x and 20.x

### Descoped
- Persistent storage (SQLite/Postgres) — moved to Sprint 3 backlog.
  In-memory store used instead to unblock API-contract work. See `POSTMORTEM.md`.

---

## v1.0.0
- Repository initialized. Project charter and Agile process (`KANBAN_SETUP.md`, `SPRINT_PLANNING.md`) established before any code was written.
