const express = require("express");
const { body } = require("express-validator");

const router = express.Router();

const taskController = require("../controllers/taskController");

const validate = require("../middlewares/validateMiddleware");

router.post(
  "/",
  [
    body("title").notEmpty().withMessage("Title is required"),

    body("status")
      .optional()
      .isIn(["pending", "completed"])
      .withMessage("Invalid status"),
  ],

  validate,
  taskController.createTask
);

router.get("/", taskController.getAllTasks);

router.get("/:id", taskController.getTaskById);

router.put("/:id", taskController.updateTask);

router.delete("/:id", taskController.deleteTask);

module.exports = router;
