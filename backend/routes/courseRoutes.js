const express = require("express");
const router = express.Router();
const {
  getMyCourses,
  getAllCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getCategories,
} = require("../controllers/courseController");
const { protect, authorize } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getAllCourses);
router.get("/categories/all", getCategories);

// Instructor-only routes (MUST be before /:id to avoid conflicts)
router.get(
  "/instructor/my-courses",
  protect,
  authorize("instructor"),
  getMyCourses
);
router.post("/", protect, authorize("instructor"), createCourse);
router.put("/:id", protect, authorize("instructor"), updateCourse);
router.delete("/:id", protect, authorize("instructor"), deleteCourse);

// Single course (keep last — /:id is a wildcard)
router.get("/:id", getCourse);

module.exports = router;
