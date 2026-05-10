const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");

router.get("/tasks", taskController.getTasks);
router.post("/tasks", taskController.addTask);
router.put("/tasks/:index", taskController.updateTask);
router.delete("/tasks/:index", taskController.deleteTask);

module.exports = router;