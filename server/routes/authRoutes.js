const express = require("express");

const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");

const {
  register,
  login,
  googleLogin,
  changePassword,
  forgotPassword,
  resetPassword,
  getUsers,
  deleteUser,
} = require("../controllers/authController");

// ================= AUTH =================

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Google Login
router.post("/google-login", googleLogin);

// Forgot Password
router.post("/forgot-password", forgotPassword);

// Reset Password
router.post("/reset-password/:token", resetPassword);

router.put("/password", verifyToken, changePassword);

// ================= USERS =================

// Get All Users
router.get("/users", verifyToken, verifyRole("admin"), getUsers);

// Delete User
router.delete("/users/:id", verifyToken, verifyRole("admin"), deleteUser);

module.exports = router;