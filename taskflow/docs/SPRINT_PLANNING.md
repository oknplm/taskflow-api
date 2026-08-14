# Sprint Planning

Two-week sprints. Each sprint below reflects what was actually
committed, what shipped, and what moved — the goal is an honest record,
not a tidy one.

---

## Sprint 1 — Foundations
**Goal:** Stand up a working API skeleton with CI and a documented contract.

| Issue | Label | Estimate | Outcome |
|---|---|---|---|
| Scaffold Express app + routing | feature | 3 pts | ✅ Done |
| Set up CI pipeline (test + lint) | tech-debt | 2 pts | ✅ Done |
| Design OpenAPI schema for Projects & Tasks | feature | 5 pts | ✅ Done |
| Add health check endpoint | feature | 1 pt | ✅ Done |
| Choose persistence approach | tech-debt | 3 pts | ⚠️ Descoped — see post-mortem |

**Committed:** 14 pts · **Completed:** 11 pts · **Velocity:** 11 pts

The persistence decision (SQLite vs. in-memory vs. Postgres) was
descoped mid-sprint once it became clear it would block the OpenAPI
work if tackled in parallel. See `POSTMORTEM.md` for the reasoning.

---

## Sprint 2 — Core CRUD & Validation
**Goal:** Full task lifecycle (create/read/update/delete) with input
validation and filtering, plus fix defects found in Sprint 1 dogfooding.

| Issue | Label | Estimate | Outcome |
|---|---|---|---|
| Implement task CRUD endpoints | feature | 5 pts | ✅ Done |
| Add status/label validation | feature | 2 pts | ✅ Done |
| Fix pagination off-by-one (found in dogfood testing) | bug | 1 pt | ✅ Done |
| Add filtering by status/label/sprint | feature | 3 pts | ✅ Done |
| Add task filtering by label to `/tasks` | feature | 2 pts | ✅ Done |
| Write acceptance test suite | tech-debt | 3 pts | ✅ Done |

**Committed:** 16 pts · **Completed:** 16 pts · **Velocity:** 16 pts

---

## Sprint 3 (planned, not yet started)
**Goal:** Harden for a real deployment.

- [ ] Swap in-memory store for persistent storage (carried over from Sprint 1, `tech-debt`)
- [ ] Add authentication (API keys) — `feature`
- [ ] Add rate limiting — `tech-debt`
- [ ] Add OpenAPI-driven request validation middleware — `tech-debt`

This backlog is intentionally left open in the repo so the board
reflects real, ongoing planning rather than a finished, static demo.
