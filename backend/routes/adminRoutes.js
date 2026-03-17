const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  updateUserStatus,
  deleteUser,
  getStats,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/authMiddleware");

// All admin routes require login + admin role
router.use(protect, authorize("admin"));

router.get("/users", getAllUsers);
router.put("/users/:id/status", updateUserStatus);
router.delete("/users/:id", deleteUser);
router.get("/stats", getStats);

module.exports = router;
