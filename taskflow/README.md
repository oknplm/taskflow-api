# TaskFlow

A lightweight Agile project & task management REST API — built as a
**Technical Project Delivery & Agile Execution portfolio piece**. The
code is intentionally small; the point of this repo is to document a
*real, complete delivery cycle* around it: planning, execution,
release, and retrospective.

[![CI](https://github.com/YOUR_ORG/taskflow/actions/workflows/ci.yml/badge.svg)](.github/workflows/ci.yml)

## What's here

| Deliverable | Where |
|---|---|
| Functional app | `src/`, tested in `tests/` |
| API spec (OpenAPI/Swagger) | [`docs/openapi.yaml`](docs/openapi.yaml) |
| Kanban / GitHub Projects setup | [`docs/KANBAN_SETUP.md`](docs/KANBAN_SETUP.md) |
| Sprint plans & backlog | [`docs/SPRINT_PLANNING.md`](docs/SPRINT_PLANNING.md) |
| Release notes | [`docs/RELEASE_NOTES.md`](docs/RELEASE_NOTES.md) |
| Changelog | [`docs/CHANGELOG.md`](docs/CHANGELOG.md) |
| Post-mortem (scope changes, risk, trade-offs) | [`docs/POSTMORTEM.md`](docs/POSTMORTEM.md) |
| Issue templates (bug/feature/tech-debt) | [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE) |
| PR template | [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) |
| Label definitions | [`.github/labels.yml`](.github/labels.yml) |
| CI (tests + OpenAPI lint + label sync) | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) |

## Quickstart

```bash
npm install
npm test        # run the acceptance test suite
npm start        # start the API on http://localhost:3000
```

Try it:

```bash
curl http://localhost:3000/health
curl http://localhost:3000/api/v1/projects
curl http://localhost:3000/api/v1/tasks?label=bug
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"projectId":1,"title":"Ship it","label":"feature"}'
```

The full API contract is in [`docs/openapi.yaml`](docs/openapi.yaml)
(or fetch it live from a running server at `/openapi.yaml`) — paste it
into [editor.swagger.io](https://editor.swagger.io) for an interactive view.

## Project structure

```
taskflow/
├── src/                  # Express app: routes, in-memory store, middleware
├── tests/                # Node's built-in test runner + acceptance tests
├── docs/
│   ├── openapi.yaml       # API spec (Swagger/OpenAPI 3.0)
│   ├── KANBAN_SETUP.md    # How the board/labels/sprints were run
│   ├── SPRINT_PLANNING.md # Sprint-by-sprint committed scope & outcomes
│   ├── RELEASE_NOTES.md   # What shipped, per version
│   ├── CHANGELOG.md       # Keep-a-Changelog style log
│   └── POSTMORTEM.md      # Scope changes, defects, risk calls, trade-offs
└── .github/
    ├── ISSUE_TEMPLATE/    # bug / feature / tech-debt templates
    ├── PULL_REQUEST_TEMPLATE.md
    ├── labels.yml         # bug / feature / tech-debt + priority labels
    └── workflows/ci.yml   # test matrix, OpenAPI lint, label sync
```

## How this was actually run

This isn't a code sample with docs bolted on afterward — the process
docs describe two real, completed sprints:

- **Sprint 1** shipped the API skeleton and the OpenAPI contract, and
  *deliberately descoped* the persistence layer mid-sprint once it
  started colliding with contract work (full reasoning in
  [`POSTMORTEM.md §2.1`](docs/POSTMORTEM.md#21-persistence-layer-descoped-from-sprint-1)).
- **Sprint 2** shipped full task CRUD, filtering, and validation, and
  fixed a pagination off-by-one caught by the acceptance-test policy
  introduced that sprint ([`POSTMORTEM.md §3.1`](docs/POSTMORTEM.md#31-pagination-off-by-one-sprint-2)).
- Every PR is required (via the PR template) to update the OpenAPI
  spec and changelog in the same change as any API-surface edit, so
  the docs in this repo never drift from the code.

## License

MIT — see [LICENSE](LICENSE).
