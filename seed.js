// seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Task = require("./models/Task");
const bcrypt = require("bcryptjs");

const run = async () => {
  try {
    await connectDB();

    // Clear existing
    await User.deleteMany({});
    await Task.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const teacherPass = await bcrypt.hash("teachpass", salt);
    const studentPass = await bcrypt.hash("studpass", salt);

    const teacher = new User({ email: "teacher@example.com", passwordHash: teacherPass, role: "teacher" });
    await teacher.save();

    const student = new User({ email: "student@example.com", passwordHash: studentPass, role: "student", teacherId: teacher._id });
    await student.save();

    const t1 = new Task({ userId: teacher._id, title: "Teacher-created task", description: "Task by teacher", progress: "in-progress" });
    const t2 = new Task({ userId: student._id, title: "Student homework", description: "Complete chapter 1", progress: "not-started", dueDate: new Date(Date.now() + 3*24*60*60*1000) });

    await t1.save();
    await t2.save();

    console.log("Seed complete.");
    console.log("Teacher login: teacher@example.com / teachpass");
    console.log("Student login: student@example.com / studpass");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
