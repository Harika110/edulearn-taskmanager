// routes/taskRoutes.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { body, param } = require("express-validator");
const { createTask, getTasks, updateTask, deleteTask } = require("../controllers/taskController");
const { validationResult } = require("express-validator");

// validation
const taskCreateValidator = [
  body("title").notEmpty().withMessage("Title required"),
  body("userId").notEmpty().withMessage("userId required")
];

const taskUpdateValidator = [
  param("id").isMongoId().withMessage("Valid task id required"),
  body("title").optional().isString(),
  body("description").optional().isString(),
  body("progress").optional().isIn(["not-started", "in-progress", "completed"])
];

const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: errors.array()[0].msg });
  next();
};

router.use(authMiddleware);

router.get("/", getTasks);
router.post("/", taskCreateValidator, runValidation, createTask);
router.put("/:id", taskUpdateValidator, runValidation, updateTask);
router.delete("/:id", [param("id").isMongoId().withMessage("Valid task id required")], runValidation, deleteTask);

module.exports = router;
