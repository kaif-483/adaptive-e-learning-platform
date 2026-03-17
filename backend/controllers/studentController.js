const { db } = require("../config/db");

// @desc    Get enrolled courses for a student
// @route   GET /api/student/enrolled-courses
const getEnrolledCourses = (req, res, next) => {
  db.query(
    `SELECT c.*, u.name as instructor_name, e.enrolled_at,
     (SELECT COUNT(*) FROM lessons WHERE course_id = c.course_id) as total_lessons,
     (SELECT COUNT(*) FROM progress p 
      WHERE p.user_id = ? AND p.lesson_id IN 
        (SELECT lesson_id FROM lessons WHERE course_id = c.course_id) 
        AND p.completion_status = 'completed') as completed_lessons
     FROM enrollments e
     JOIN courses c ON e.course_id = c.course_id
     LEFT JOIN users u ON c.instructor_id = u.user_id
     WHERE e.user_id = ?
     ORDER BY e.enrolled_at DESC`,
    [req.user.id, req.user.id],
    (err, results) => {
      if (err) return next(err);
      res.json({ success: true, courses: results });
    }
  );
};

// @desc    Enroll in a course
// @route   POST /api/student/enroll/:courseId
const enrollCourse = (req, res, next) => {
  const { courseId } = req.params;

  // Check if already enrolled
  db.query(
    "SELECT enrollment_id FROM enrollments WHERE user_id = ? AND course_id = ?",
    [req.user.id, courseId],
    (err, results) => {
      if (err) return next(err);

      if (results.length > 0) {
        return res
          .status(400)
          .json({ message: "Already enrolled in this course" });
      }

      db.query(
        "INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)",
        [req.user.id, courseId],
        (err, result) => {
          if (err) return next(err);
          res.status(201).json({
            success: true,
            message: "Enrolled successfully",
          });
        }
      );
    }
  );
};

// @desc    Get student stats
// @route   GET /api/student/stats
const getStudentStats = (req, res, next) => {
  const stats = {};

  db.query(
    "SELECT COUNT(*) as total FROM enrollments WHERE user_id = ?",
    [req.user.id],
    (err, results) => {
      if (err) return next(err);
      stats.enrolledCourses = results[0].total;

      db.query(
        `SELECT COUNT(*) as total FROM progress 
         WHERE user_id = ? AND completion_status = 'completed'`,
        [req.user.id],
        (err, results) => {
          if (err) return next(err);
          stats.completedLessons = results[0].total;

          db.query(
            `SELECT COUNT(*) as total FROM quiz_attempts WHERE user_id = ?`,
            [req.user.id],
            (err, results) => {
              if (err) return next(err);
              stats.quizzesTaken = results[0].total;

              res.json({ success: true, stats });
            }
          );
        }
      );
    }
  );
};

module.exports = { getEnrolledCourses, enrollCourse, getStudentStats };
