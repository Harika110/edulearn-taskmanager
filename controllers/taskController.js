// controllers/taskController.js
const Task = require("../models/Task");
const User = require("../models/User");
const mongoose = require("mongoose");

// GET /tasks
// Students: own tasks only.
// Teachers: tasks created by the teacher OR tasks belonging to their assigned students.
exports.getTasks = async (req, res, next) => {
  try {
    const user = req.user; // { id, role, teacherId }
    if (user.role === "student") {
      const tasks = await Task.find({ userId: user.id }).sort({ createdAt: -1 });
      return res.json({ success: true, tasks });
    }

    // role === teacher
    const students = await User.find({ teacherId: user.id }).select("_id");
    const studentIds = students.map(s => s._id);

    const tasks = await Task.find({
      $or: [{ userId: user.id }, { userId: { $in: studentIds } }]
    }).sort({ createdAt: -1 });

    return res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// POST /tasks
// The userId of the new task must match the logged-in user's ID.
exports.createTask = async (req, res, next) => {
  try {
    const user = req.user;
    const { userId, title, description, dueDate, progress } = req.body;

    if (userId !== user.id) {
      return res.status(403).json({ success: false, message: "userId must match logged-in user" });
    }

    const task = new Task({ userId: mongoose.Types.ObjectId(userId), title, description, dueDate, progress });
    await task.save();
    return res.status(201).json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// PUT /tasks/:id
// Only the task owner can update
exports.updateTask = async (req, res, next) => {
  try {
    const user = req.user; // {id, role}
    const { id } = req.params;
    const updates = req.body;

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    if (task.userId.toString() !== user.id) {
      return res.status(403).json({ success: false, message: "Only task owner can update" });
    }

    ["title", "description", "progress", "dueDate"].forEach(field => {
      if (updates[field] !== undefined) task[field] = updates[field];
    });

    await task.save();
    return res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// DELETE /tasks/:id
// Only the task owner can delete
exports.deleteTask = async (req, res, next) => {
  try {
    const user = req.user;
    const { id } = req.params;

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    if (task.userId.toString() !== user.id) {
      return res.status(403).json({ success: false, message: "Only task owner can delete" });
    }

    await Task.deleteOne({ _id: id });
    return res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};
