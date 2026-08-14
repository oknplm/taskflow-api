# Changelog

All notable changes to this project are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

## [1.2.0] - Sprint 2
### Added
- `PATCH /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`
- Filtering (`status`, `label`, `sprint`) and pagination on `GET /api/v1/tasks`
- Validation for `status` and `label` enums on create/update
- Full test suite (`tests/api.test.js`)

### Fixed
- Off-by-one error in task list pagination (`src/routes/tasks.js`)

### Docs
- `docs/openapi.yaml` updated for new endpoints and params

## [1.1.0] - Sprint 1
### Added
- Express app skeleton, `/health` endpoint
- Projects endpoints: list, create, get by id
- Tasks endpoints: list, create, get by id
- OpenAPI 3.0 spec, served at `/openapi.yaml`
- GitHub Actions CI (test matrix on Node 18/20)

### Descoped
- Persistent storage layer moved to backlog (Sprint 3)

## [1.0.0] - Project kickoff
### Added
- Repository scaffolding
- Agile process docs: `KANBAN_SETUP.md`, `SPRINT_PLANNING.md`
- Issue templates, PR template, label definitions
