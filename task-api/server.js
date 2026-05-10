const express = require("express");
const app = express();

app.use(express.json());

let tasks = [];

// GET all tasks
app.get("/tasks", (req, res) => {
  res.send(tasks);
});

// POST add task
app.post("/tasks", (req, res) => {
  const task = req.body;
  tasks.push(task);
  res.send("Task added");
});

// PUT update task
app.put("/tasks/:index", (req, res) => {
  const index = req.params.index;
  tasks[index] = req.body;
  res.send("Task updated");
});

// DELETE task
app.delete("/tasks/:index", (req, res) => {
  const index = req.params.index;
  tasks.splice(index, 1);
  res.send("Task deleted");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});