# Post-Mortem: TaskFlow v1.0 → v1.2

**Scope of this document:** Sprints 1–2, covering the initial API
skeleton through full task CRUD with filtering. Written after the
v1.2.0 release, before Sprint 3 planning closed.

## 1. Summary

Two sprints, two releases, 27 committed story points, 27 delivered
(11/14 in Sprint 1 due to a deliberate descope, 16/16 in Sprint 2).
The API contract (OpenAPI spec) was treated as a first-class deliverable
alongside the code, which paid off when Sprint 2 added five new
endpoints without any breaking changes to Sprint 1 consumers.

## 2. Scope changes

### 2.1 Persistence layer descoped from Sprint 1
**Original plan:** Ship Sprint 1 with SQLite-backed storage.

**What happened:** Mid-sprint, it became clear that finalizing a
database schema in parallel with an actively-changing OpenAPI contract
was going to produce churn in both places at once — every field added
to the API discussion meant a migration file *and* a schema doc
change. That coupling was slowing down the one thing Sprint 1 was
actually trying to prove: the shape of the API.

**Decision:** Swap in an in-memory `Map`-based store behind the same
method signatures a real DB adapter would use (`store.projects`,
`store.tasks`), and move persistence to the Sprint 3 backlog.

**Trade-off accepted:** Data doesn't survive a restart. Acceptable for
an API-contract-first milestone; not acceptable for the eventual
production release, which is why it's flagged explicitly in
`RELEASE_NOTES.md` under "Known limitations" rather than left implicit.

**Would we do it again?** Yes. The alternative — holding the whole
release until persistence was done — would have delayed OpenAPI
validation by real API consumers by at least a sprint, for a component
we already knew we'd want to swap for a managed DB later.

### 2.2 Task filtering split across two sprints
"Add filtering by status/label/sprint" (Sprint 2) and "Add task
filtering by label to `/tasks`" (also Sprint 2, originally a separate
Sprint 1 stretch goal) ended up overlapping. The second ticket was
effectively already solved by the first, more general implementation.
We closed it as a duplicate rather than padding the sprint report —
documented here instead of silently dropped, since a velocity number
that hides a duplicate ticket is a worse artifact than one that shows it.

## 3. Defects found and root causes

### 3.1 Pagination off-by-one (Sprint 2)
**Symptom:** Requesting `pageSize=20` on a 21-item list returned 21
items on page 1 instead of 20.

**Root cause:** The initial slice used `results.slice(start, start +
size)` where `size` had already been decremented by one under the
(incorrect) assumption that `pageSize` meant "last index" rather than
"count." Caught by an acceptance test asserting `pagination.pageSize`
matched `data.length` on a full page.

**Fix:** Removed the decrement; `slice(start, start + size)` is
correct as-is when `size` is a count. Regression test added
(`tests/api.test.js`, filtering test) and the fix line-referenced in
`CHANGELOG.md`.

**Process takeaway:** This class of bug is exactly what an
acceptance-test-per-endpoint policy is for. It was caught before
release, not after, because "does pagination math work at a page
boundary" was written into the Definition of Done for the filtering
ticket rather than left to manual testing.

## 4. Risk mitigation decisions

| Risk | Mitigation | Status |
|---|---|---|
| API contract drifts from implementation | OpenAPI spec lives in the same PR as the route change; CI lints it on every push | Holding |
| No input validation on task fields | Enum validation added for `status`/`label` before Sprint 2 close, not deferred | Done |
| In-memory store gives false confidence about "done" | Explicitly called out in Release Notes + tracked as open Sprint 3 item, not closed silently | Holding |
| No auth on a "real" deployment | Called out as a known limitation; deployment is out of scope until Sprint 3 | Open — accepted risk for current milestone |

## 5. What we'd do differently

1. **Decide the persistence strategy before Sprint 1, not during it.**
   The descope was the right call once we were mid-sprint, but the
   churn could have been avoided by resolving "in-memory now, real DB
   later" as an explicit architectural decision in sprint *planning*
   rather than discovering it as a blocker mid-sprint.
2. **Write the acceptance test for a ticket before closing it, not
   after.** The pagination bug shipped internally (caught in dogfood
   testing, not CI) because the test was added retroactively. Sprint 2
   corrected this going forward — see `SPRINT_PLANNING.md` Definition
   of Done.
3. **Catch duplicate/overlapping tickets at sprint planning, not sprint
   review.** The filtering-ticket overlap (§2.2) was a planning-time
   catch we made too late; a backlog-grooming pass against open
   tickets before sprint start would have caught it before either was
   estimated.

## 6. What went well

- Keeping the OpenAPI spec in the same PR as any route change meant it
  never drifted — reviewers rejected PRs where the two were out of
  sync, which cost a little review time but avoided any silent
  contract breaks.
- The `bug` / `feature` / `tech-debt` label split made the Sprint 2
  report legible at a glance: reviewers could see immediately that the
  sprint was mostly net-new capability with one bug fix folded in,
  not a sprint that was quietly firefighting.
