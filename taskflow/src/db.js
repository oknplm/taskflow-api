/**
 * db.js
 * ------------------------------------------------------------------
 * Minimal in-memory data store so the API runs with zero setup
 * (no external database required) for demo / portfolio purposes.
 *
 * Swap `store` for a real persistence layer (Postgres, SQLite, etc.)
 * behind the same method signatures to move this to production —
 * see docs/POSTMORTEM.md, "What we'd do differently", item #1.
 * ------------------------------------------------------------------
 */

let nextProjectId = 1;
let nextTaskId = 1;

const store = {
  projects: new Map(),
  tasks: new Map(),
};

function seed() {
  const project = {
    id: nextProjectId++,
    name: "TaskFlow Launch",
    description: "Internal dogfood project used to build TaskFlow itself.",
    createdAt: new Date().toISOString(),
  };
  store.projects.set(project.id, project);

  const sampleTasks = [
    { title: "Set up CI pipeline", status: "done", label: "tech-debt", sprint: "Sprint 1" },
    { title: "Design OpenAPI schema", status: "done", label: "feature", sprint: "Sprint 1" },
    { title: "Fix pagination off-by-one", status: "in-progress", label: "bug", sprint: "Sprint 2" },
    { title: "Add task filtering by label", status: "todo", label: "feature", sprint: "Sprint 2" },
  ];

  for (const t of sampleTasks) {
    const task = {
      id: nextTaskId++,
      projectId: project.id,
      title: t.title,
      description: "",
      status: t.status,
      label: t.label,
      sprint: t.sprint,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.tasks.set(task.id, task);
  }
}

seed();

module.exports = {
  store,
  nextProjectId: () => nextProjectId++,
  nextTaskId: () => nextTaskId++,
};
