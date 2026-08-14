const express = require("express");
const projectsRouter = require("./routes/projects");
const tasksRouter = require("./routes/tasks");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", version: "1.2.0" });
});

app.use("/api/v1/projects", projectsRouter);
app.use("/api/v1/tasks", tasksRouter);

// Serve the raw OpenAPI spec so it's discoverable at runtime too
app.get("/openapi.yaml", (req, res) => {
  res.sendFile(require("path").join(__dirname, "..", "docs", "openapi.yaml"));
});

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`TaskFlow API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
