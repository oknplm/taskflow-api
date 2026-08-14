const express = require("express");
const { store, nextTaskId } = require("../db");

const router = express.Router();

const VALID_STATUSES = ["todo", "in-progress", "done"];
const VALID_LABELS = ["bug", "feature", "tech-debt"];

// GET /api/v1/tasks?status=&label=&sprint=&page=&pageSize=
router.get("/", (req, res) => {
  let results = Array.from(store.tasks.values());

  const { status, label, sprint, page = 1, pageSize = 20 } = req.query;
  if (status) results = results.filter((t) => t.status === status);
  if (label) results = results.filter((t) => t.label === label);
  if (sprint) results = results.filter((t) => t.sprint === sprint);

  const p = Math.max(1, parseInt(page, 10) || 1);
  const size = Math.min(100, Math.max(1, parseInt(pageSize, 10) || 20));
  const start = (p - 1) * size;
  const paged = results.slice(start, start + size);

  res.json({
    data: paged,
    pagination: { page: p, pageSize: size, total: results.length },
  });
});

// POST /api/v1/tasks
router.post("/", (req, res, next) => {
  const { projectId, title, description, status, label, sprint } = req.body || {};

  if (!title || typeof title !== "string") {
    const err = new Error("`title` is required and must be a string");
    err.status = 400;
    return next(err);
  }
  if (!projectId || !store.projects.has(Number(projectId))) {
    const err = new Error("`projectId` must reference an existing project");
    err.status = 400;
    return next(err);
  }
  if (status && !VALID_STATUSES.includes(status)) {
    const err = new Error(`\`status\` must be one of: ${VALID_STATUSES.join(", ")}`);
    err.status = 400;
    return next(err);
  }
  if (label && !VALID_LABELS.includes(label)) {
    const err = new Error(`\`label\` must be one of: ${VALID_LABELS.join(", ")}`);
    err.status = 400;
    return next(err);
  }

  const task = {
    id: nextTaskId(),
    projectId: Number(projectId),
    title,
    description: description || "",
    status: status || "todo",
    label: label || "feature",
    sprint: sprint || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  store.tasks.set(task.id, task);
  res.status(201).json(task);
});

// GET /api/v1/tasks/:id
router.get("/:id", (req, res, next) => {
  const task = store.tasks.get(Number(req.params.id));
  if (!task) {
    const err = new Error("Task not found");
    err.status = 404;
    return next(err);
  }
  res.json(task);
});

// PATCH /api/v1/tasks/:id
router.patch("/:id", (req, res, next) => {
  const task = store.tasks.get(Number(req.params.id));
  if (!task) {
    const err = new Error("Task not found");
    err.status = 404;
    return next(err);
  }

  const { title, description, status, label, sprint } = req.body || {};
  if (status && !VALID_STATUSES.includes(status)) {
    const err = new Error(`\`status\` must be one of: ${VALID_STATUSES.join(", ")}`);
    err.status = 400;
    return next(err);
  }
  if (label && !VALID_LABELS.includes(label)) {
    const err = new Error(`\`label\` must be one of: ${VALID_LABELS.join(", ")}`);
    err.status = 400;
    return next(err);
  }

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;
  if (label !== undefined) task.label = label;
  if (sprint !== undefined) task.sprint = sprint;
  task.updatedAt = new Date().toISOString();

  store.tasks.set(task.id, task);
  res.json(task);
});

// DELETE /api/v1/tasks/:id
router.delete("/:id", (req, res, next) => {
  const existed = store.tasks.delete(Number(req.params.id));
  if (!existed) {
    const err = new Error("Task not found");
    err.status = 404;
    return next(err);
  }
  res.status(204).send();
});

module.exports = router;
