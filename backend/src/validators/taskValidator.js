const { body } = require(
  "express-validator"
);

exports.taskValidator = [
  body("title")
    .notEmpty()
    .withMessage("Title is required"),
];