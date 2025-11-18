// routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { signupValidator, loginValidator } = require("../validators/authValidators");
const { signup, login } = require("../controllers/authController");
const { validationResult } = require("express-validator");

const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: errors.array()[0].msg });
  next();
};

router.post("/signup", signupValidator, runValidation, signup);
router.post("/login", loginValidator, runValidation, login);

module.exports = router;
