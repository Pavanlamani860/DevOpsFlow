const request = require("supertest");
const app = require("../src/app");

test("GET /tasks should return all tasks", async () => {
  const res = await request(app).get("/tasks");

  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});

test("POST /tasks should create a new task", async () => {
  const res = await request(app).post("/tasks").send({
    title: "Learn Docker",
    description: "Understand Docker basics",
  });

  expect(res.status).toBe(201);
  expect(res.body.title).toBe("Learn Docker");
  expect(res.body.description).toBe("Understand Docker basics");
  expect(res.body.completed).toBe(false);
});

test("PUT /tasks/:id should update a task", async () => {
  // Create a task
  const task = await request(app).post("/tasks").send({
    title: "Learn Docker",
    description: "Docker basics",
  });

  // Update the task
  const res = await request(app).put(`/tasks/${task.body.id}`).send({
    title: "Learn Docker Compose",
    description: "Understand Docker Compose",
    completed: true,
  });

  expect(res.status).toBe(200);
  expect(res.body.title).toBe("Learn Docker Compose");
  expect(res.body.completed).toBe(true);
});

test("DELETE /tasks/:id should delete a task", async () => {
  // Create a task
  const task = await request(app).post("/tasks").send({
    title: "Learn Linux",
  });

  // Delete the task
  const res = await request(app).delete(`/tasks/${task.body.id}`);

  expect(res.status).toBe(200);

  // Verify that the task no longer exists
  const deleted = await request(app).get(`/tasks/${task.body.id}`);

  expect(deleted.status).toBe(404);
});

test("POST /tasks should reject an empty title", async () => {
  const res = await request(app).post("/tasks").send({
    title: "",
    description: "Docker basics",
  });

  expect(res.status).toBe(400);
});

test("POST /tasks should reject an invalid title type", async () => {
  const res = await request(app).post("/tasks").send({
    title: 123,
    description: "Docker basics",
  });

  expect(res.status).toBe(400);
});

test("DELETE /tasks/:id should return 404 for nonexistent task", async () => {
  const res = await request(app).delete("/tasks/999999");

  expect(res.status).toBe(404);
});
