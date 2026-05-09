const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const roleMiddleware = require(
  "../middleware/roleMiddleware"
);

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const {
  taskValidator,
} = require(
  "../validators/taskValidator"
);

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getAllTasks,
} = require(
  "../controllers/taskController"
);

router.use(authMiddleware);

router.post(
  "/",
  taskValidator,
  validateMiddleware,
  createTask
);

router.get("/", getTasks);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

router.get(
  "/all",
  roleMiddleware("admin"),
  getAllTasks
);

module.exports = router;