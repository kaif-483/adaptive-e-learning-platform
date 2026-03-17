const { db } = require("../config/db");

// @desc    Get courses by instructor
// @route   GET /api/courses/my-courses
const getMyCourses = (req, res, next) => {
  db.query(
    `SELECT c.*, cat.name as category_name,
     (SELECT COUNT(*) FROM enrollments WHERE course_id = c.course_id) as enrolled_count
     FROM courses c
     LEFT JOIN categories cat ON c.category_id = cat.category_id
     WHERE c.instructor_id = ?
     ORDER BY c.created_at DESC`,
    [req.user.id],
    (err, results) => {
      if (err) return next(err);
      res.json({ success: true, courses: results });
    }
  );
};

// @desc    Get all courses (public)
// @route   GET /api/courses
const getAllCourses = (req, res, next) => {
  db.query(
    `SELECT c.*, cat.name as category_name, u.name as instructor_name,
     (SELECT COUNT(*) FROM enrollments WHERE course_id = c.course_id) as enrolled_count
     FROM courses c
     LEFT JOIN categories cat ON c.category_id = cat.category_id
     LEFT JOIN users u ON c.instructor_id = u.user_id
     ORDER BY c.created_at DESC`,
    (err, results) => {
      if (err) return next(err);
      res.json({ success: true, courses: results });
    }
  );
};

// @desc    Get single course
// @route   GET /api/courses/:id
const getCourse = (req, res, next) => {
  db.query(
    `SELECT c.*, cat.name as category_name, u.name as instructor_name,
     (SELECT COUNT(*) FROM enrollments WHERE course_id = c.course_id) as enrolled_count
     FROM courses c
     LEFT JOIN categories cat ON c.category_id = cat.category_id
     LEFT JOIN users u ON c.instructor_id = u.user_id
     WHERE c.course_id = ?`,
    [req.params.id],
    (err, results) => {
      if (err) return next(err);
      if (results.length === 0) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json({ success: true, course: results[0] });
    }
  );
};

// @desc    Create a course
// @route   POST /api/courses
const createCourse = (req, res, next) => {
  const { title, description, category_id, price, duration, level } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Course title is required" });
  }

  db.query(
    "INSERT INTO courses (title, description, category_id, instructor_id, price, duration, level) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [title, description || null, category_id || null, req.user.id, price || 0, duration || null, level || 'Beginner'],
    (err, result) => {
      if (err) return next(err);
      res.status(201).json({
        success: true,
        message: "Course created successfully",
        course: {
          course_id: result.insertId,
          title,
          description,
          category_id,
          price: price || 0,
          duration,
          level: level || 'Beginner',
          instructor_id: req.user.id,
        },
      });
    }
  );
};

// @desc    Update a course
// @route   PUT /api/courses/:id
const updateCourse = (req, res, next) => {
  const { title, description, category_id, price, duration, level } = req.body;

  db.query(
    "UPDATE courses SET title = ?, description = ?, category_id = ?, price = ?, duration = ?, level = ? WHERE course_id = ? AND instructor_id = ?",
    [title, description, category_id || null, price || 0, duration || null, level || 'Beginner', req.params.id, req.user.id],
    (err, result) => {
      if (err) return next(err);
      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Course not found or not authorized" });
      }
      res.json({ success: true, message: "Course updated successfully" });
    }
  );
};

// @desc    Delete a course
// @route   DELETE /api/courses/:id
const deleteCourse = (req, res, next) => {
  db.query(
    "DELETE FROM courses WHERE course_id = ? AND instructor_id = ?",
    [req.params.id, req.user.id],
    (err, result) => {
      if (err) return next(err);
      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Course not found or not authorized" });
      }
      res.json({ success: true, message: "Course deleted successfully" });
    }
  );
};

// @desc    Get all categories
// @route   GET /api/courses/categories/all
const getCategories = (req, res, next) => {
  db.query("SELECT * FROM categories ORDER BY name", (err, results) => {
    if (err) return next(err);
    res.json({ success: true, categories: results });
  });
};

module.exports = {
  getMyCourses,
  getAllCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getCategories,
};
