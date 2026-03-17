const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db } = require("../config/db");

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.user_id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

// @desc    Register a new user
// @route   POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    // Validate input
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if role is valid
    if (!["student", "instructor"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // Check if user already exists
    db.query(
      "SELECT user_id FROM users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) return next(err);

        if (results.length > 0) {
          return res
            .status(400)
            .json({ message: "User with this email already exists" });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Instructors need admin approval; students are auto-approved
        const userStatus = role === "instructor" ? "pending" : "approved";

        // Insert user
        db.query(
          "INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)",
          [name, email, hashedPassword, role, userStatus],
          (err, result) => {
            if (err) return next(err);

            const user = {
              user_id: result.insertId,
              name,
              email,
              role,
              status: userStatus,
            };

            res.status(201).json({
              success: true,
              message:
                userStatus === "pending"
                  ? "Registration successful. Your account is pending admin approval."
                  : "Registration successful",
              token: userStatus === "approved" ? generateToken(user) : null,
              user,
              pendingApproval: userStatus === "pending",
            });
          }
        );
      }
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Find user by email
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) return next(err);

        if (results.length === 0) {
          return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = results[0];

        // Check if user is approved
        if (user.status !== "approved") {
          return res.status(403).json({
            message: "Your account is not approved yet. Please wait for admin approval.",
          });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return res.status(401).json({ message: "Invalid email or password" });
        }

        // Return user data (without password)
        const userData = {
          user_id: user.user_id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
        };

        res.json({
          success: true,
          message: "Login successful",
          token: generateToken(user),
          user: userData,
        });
      }
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged-in user
// @route   GET /api/auth/me
const getMe = (req, res, next) => {
  db.query(
    "SELECT user_id, name, email, role, status, created_at FROM users WHERE user_id = ?",
    [req.user.id],
    (err, results) => {
      if (err) return next(err);

      if (results.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ success: true, user: results[0] });
    }
  );
};

module.exports = { register, login, getMe };
