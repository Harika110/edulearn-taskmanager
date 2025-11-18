// controllers/authController.js
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// POST /auth/signup
exports.signup = async (req, res, next) => {
  try {
    const { email, password, role, teacherId } = req.body;

    // If student role, teacherId must reference an existing teacher
    if (role === "student") {
      const teacher = await User.findById(teacherId);
      if (!teacher || teacher.role !== "teacher") {
        return res.status(400).json({ success: false, message: "teacherId must reference an existing teacher" });
      }
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ success: false, message: "Email already registered" });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = new User({ email, passwordHash, role, teacherId: role === "student" ? teacherId : undefined });
    await user.save();

    return res.status(201).json({ success: true, message: "User created" });
  } catch (err) {
    next(err);
  }
};

// POST /auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "12h" });

    return res.json({
      success: true,
      token,
      user: { id: user._id, email: user.email, role: user.role, teacherId: user.teacherId }
    });
  } catch (err) {
    next(err);
  }
};
