const express = require("express");
const router = express.Router();
const {
  getEnrolledCourses,
  enrollCourse,
  getStudentStats,
} = require("../controllers/studentController");
const { protect, authorize } = require("../middleware/authMiddleware");

// All student routes require login + student role
router.use(protect, authorize("student"));

router.get("/enrolled-courses", getEnrolledCourses);
router.post("/enroll/:courseId", enrollCourse);
router.get("/stats", getStudentStats);

module.exports = router;
