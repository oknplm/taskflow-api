const express = require("express");
const { store, nextProjectId } = require("../db");

const router = express.Router();

// GET /api/v1/projects
router.get("/", (req, res) => {
  res.json(Array.from(store.projects.values()));
});

// POST /api/v1/projects
router.post("/", (req, res, next) => {
  const { name, description } = req.body || {};
  if (!name || typeof name !== "string") {
    const err = new Error("`name` is required and must be a string");
    err.status = 400;
    return next(err);
  }
  const project = {
    id: nextProjectId(),
    name,
    description: description || "",
    createdAt: new Date().toISOString(),
  };
  store.projects.set(project.id, project);
  res.status(201).json(project);
});

// GET /api/v1/projects/:id
router.get("/:id", (req, res, next) => {
  const project = store.projects.get(Number(req.params.id));
  if (!project) {
    const err = new Error("Project not found");
    err.status = 404;
    return next(err);
  }
  res.json(project);
});

module.exports = router;
