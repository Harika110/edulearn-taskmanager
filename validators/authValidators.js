// validators/authValidators.js
const { body } = require("express-validator");

const signupValidator = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").isLength({ min: 6 }).withMessage("Password min length 6"),
  body("role").isIn(["student", "teacher"]).withMessage("Role must be 'student' or 'teacher'"),
  body("teacherId").if(body("role").equals("student")).notEmpty().withMessage("teacherId required for student")
];

const loginValidator = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").exists().withMessage("Password required")
];

module.exports = { signupValidator, loginValidator };
