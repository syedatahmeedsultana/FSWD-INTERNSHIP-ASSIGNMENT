const tasks = require("../models/taskModel");

exports.getTasks = (req, res) => {
  res.send(tasks);
};

exports.addTask = (req, res) => {
  tasks.push(req.body);
  res.send("Task added");
};

exports.updateTask = (req, res) => {
  const index = req.params.index;
  tasks[index] = req.body;
  res.send("Task updated");
};

exports.deleteTask = (req, res) => {
  const index = req.params.index;
  tasks.splice(index, 1);
  res.send("Task deleted");
};