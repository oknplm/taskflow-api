# Kanban & Agile Setup

This document describes how TaskFlow's own delivery was run, so anyone
auditing the repo can see the actual process behind the code — not just
the code itself.

## Board

A public **GitHub Projects (beta)** board tracked all work:

> `https://github.com/orgs/YOUR_ORG/projects/1`
> *(replace with your real project URL once created — see "Recreating this board" below)*

**Columns (workflow states):**

| Column         | Meaning                                             |
|----------------|------------------------------------------------------|
| `Backlog`      | Triaged, not yet estimated or scheduled              |
| `Sprint Ready` | Estimated, acceptance criteria written, in the pool  |
| `In Progress`  | Actively being worked, linked to a branch            |
| `In Review`    | PR open, awaiting review/CI                          |
| `Done`         | Merged to `main` and included in a release           |

Every card is a linked GitHub **Issue**, using the templates in
`.github/ISSUE_TEMPLATE/`, so the board is always in sync with the repo
(no separate source of truth to keep updated).

## Labels

Three core labels categorize all work (defined in `.github/labels.yml`,
syncable via the `sync-labels` CI job or `gh label create`):

- `bug` — defect in existing functionality
- `feature` — new capability
- `tech-debt` — refactor, infra, dependency, or maintenance work

Supporting labels (`priority:high/medium/low`, `status:blocked`) layer
on top for triage.

## Sprints

Sprints are tracked as a custom field on the Project board (`Sprint`,
single-select: `Sprint 1`, `Sprint 2`, `Sprint 3`, ...) and mirrored on
each Task resource in the API (`task.sprint`) and in issue templates.
This repo's sample data (`src/db.js`) reflects two real sprints of
work; sprint-by-sprint scope is documented in `docs/SPRINT_PLANNING.md`.

## Recreating this board

```bash
# 1. Create the project
gh project create --owner YOUR_ORG --title "TaskFlow Delivery"

# 2. Sync labels
gh label create bug --color d73a4a -f
gh label create feature --color 0e8a16 -f
gh label create tech-debt --color fbca04 -f

# 3. Add the "Sprint" single-select custom field via the Projects UI
#    (Settings -> New field -> Single select), then bulk-import issues:
gh issue create --title "Design OpenAPI schema" --label feature --body-file .github/ISSUE_TEMPLATE/feature_request.md
```

## Definition of Done

A card only moves to `Done` when:
1. Linked PR is merged to `main` with a passing CI run (tests + OpenAPI lint).
2. `docs/openapi.yaml` is updated if the change touched the API surface.
3. `docs/CHANGELOG.md` has an entry.
4. No open `priority:high` follow-ups were created as a direct result of the change.
