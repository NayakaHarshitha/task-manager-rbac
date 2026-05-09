const express = require("express");

const router = express.Router();

const {
  register,
  login,
} = require(
  "../controllers/authController"
);

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const {
  registerValidator,
  loginValidator,
} = require(
  "../validators/authValidator"
);

router.post(
  "/register",
  registerValidator,
  validateMiddleware,
  register
);

router.post(
  "/login",
  loginValidator,
  validateMiddleware,
  login
);

module.exports = router;