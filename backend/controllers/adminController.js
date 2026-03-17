const { db } = require("../config/db");

// @desc    Get all users
// @route   GET /api/admin/users
const getAllUsers = (req, res, next) => {
  db.query(
    "SELECT user_id, name, email, role, status, created_at FROM users ORDER BY created_at DESC",
    (err, results) => {
      if (err) return next(err);
      res.json({ success: true, users: results });
    }
  );
};

// @desc    Update user status (approve/reject)
// @route   PUT /api/admin/users/:id/status
const updateUserStatus = (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["pending", "approved", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  db.query(
    "UPDATE users SET status = ? WHERE user_id = ?",
    [status, id],
    (err, result) => {
      if (err) return next(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ success: true, message: `User status updated to ${status}` });
    }
  );
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
const deleteUser = (req, res, next) => {
  const { id } = req.params;

  db.query("DELETE FROM users WHERE user_id = ?", [id], (err, result) => {
    if (err) return next(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, message: "User deleted successfully" });
  });
};

// @desc    Get platform stats
// @route   GET /api/admin/stats
const getStats = (req, res, next) => {
  const stats = {};

  db.query("SELECT COUNT(*) as total FROM users", (err, results) => {
    if (err) return next(err);
    stats.totalUsers = results[0].total;

    db.query(
      "SELECT COUNT(*) as total FROM users WHERE role = 'student'",
      (err, results) => {
        if (err) return next(err);
        stats.totalStudents = results[0].total;

        db.query(
          "SELECT COUNT(*) as total FROM users WHERE role = 'instructor'",
          (err, results) => {
            if (err) return next(err);
            stats.totalInstructors = results[0].total;

            db.query(
              "SELECT COUNT(*) as total FROM courses",
              (err, results) => {
                if (err) return next(err);
                stats.totalCourses = results[0].total;

                res.json({ success: true, stats });
              }
            );
          }
        );
      }
    );
  });
};

module.exports = { getAllUsers, updateUserStatus, deleteUser, getStats };
