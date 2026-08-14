const test = require("node:test");
const assert = require("node:assert");
const http = require("node:http");
const app = require("../src/server");

function listen() {
  const server = app.listen(0);
  const { port } = server.address();
  return { server, base: `http://127.0.0.1:${port}` };
}

async function req(base, method, path, body) {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  let json = null;
  try {
    json = await res.json();
  } catch (_) {
    /* empty body, e.g. 204 */
  }
  return { status: res.status, json };
}

test("GET /health returns ok", async () => {
  const { server, base } = listen();
  const { status, json } = await req(base, "GET", "/health");
  assert.strictEqual(status, 200);
  assert.strictEqual(json.status, "ok");
  server.close();
});

test("GET /api/v1/projects returns seeded project", async () => {
  const { server, base } = listen();
  const { status, json } = await req(base, "GET", "/api/v1/projects");
  assert.strictEqual(status, 200);
  assert.ok(Array.isArray(json));
  assert.ok(json.length >= 1);
  server.close();
});

test("POST /api/v1/tasks creates a task and enforces validation", async () => {
  const { server, base } = listen();

  const missingTitle = await req(base, "POST", "/api/v1/tasks", { projectId: 1 });
  assert.strictEqual(missingTitle.status, 400);

  const created = await req(base, "POST", "/api/v1/tasks", {
    projectId: 1,
    title: "Write acceptance tests",
    label: "tech-debt",
    sprint: "Sprint 3",
  });
  assert.strictEqual(created.status, 201);
  assert.strictEqual(created.json.title, "Write acceptance tests");
  assert.strictEqual(created.json.status, "todo");

  server.close();
});

test("GET /api/v1/tasks filters by label and status", async () => {
  const { server, base } = listen();
  const { status, json } = await req(base, "GET", "/api/v1/tasks?label=bug");
  assert.strictEqual(status, 200);
  assert.ok(json.data.every((t) => t.label === "bug"));
  server.close();
});

test("PATCH /api/v1/tasks/:id updates status", async () => {
  const { server, base } = listen();
  const create = await req(base, "POST", "/api/v1/tasks", {
    projectId: 1,
    title: "Temp task",
  });
  const patch = await req(base, "PATCH", `/api/v1/tasks/${create.json.id}`, {
    status: "in-progress",
  });
  assert.strictEqual(patch.status, 200);
  assert.strictEqual(patch.json.status, "in-progress");
  server.close();
});

test("DELETE /api/v1/tasks/:id removes a task", async () => {
  const { server, base } = listen();
  const create = await req(base, "POST", "/api/v1/tasks", {
    projectId: 1,
    title: "Task to delete",
  });
  const del = await req(base, "DELETE", `/api/v1/tasks/${create.json.id}`);
  assert.strictEqual(del.status, 204);

  const getAfter = await req(base, "GET", `/api/v1/tasks/${create.json.id}`);
  assert.strictEqual(getAfter.status, 404);
  server.close();
});

test("404 handler returns JSON for unknown routes", async () => {
  const { server, base } = listen();
  const { status, json } = await req(base, "GET", "/nope");
  assert.strictEqual(status, 404);
  assert.ok(json.error);
  server.close();
});
