# StudyBuddy — Project Guide

A simple explanation of everything built so far, why it exists, and how it all connects.

---

## 📁 Project Structure

```
adaptive-learning-major/
├── backend/                    ← Server-side (Node.js + Express)
│   ├── config/
│   │   ├── db.js               ← Database connection
│   │   └── schema.sql          ← All 14 table definitions
│   ├── controllers/
│   │   ├── authController.js   ← Register / Login / GetMe
│   │   ├── adminController.js  ← User management + platform stats
│   │   ├── courseController.js ← Course CRUD
│   │   └── studentController.js ← Enrollment + progress + stats
│   ├── middleware/
│   │   ├── authMiddleware.js   ← JWT token verification + role check
│   │   └── errorHandler.js     ← Catches and formats errors
│   ├── routes/
│   │   ├── authRoutes.js       ← /api/auth/*
│   │   ├── adminRoutes.js      ← /api/admin/*
│   │   ├── courseRoutes.js     ← /api/courses/*
│   │   └── studentRoutes.js   ← /api/student/*
│   ├── .env                    ← Secret credentials (not pushed to git)
│   ├── server.js               ← Main entry point (starts everything)
│   └── package.json
│
├── frontend/                   ← Client-side (React + Vite)
│   └── src/
│       ├── context/
│       │   └── AuthContext.jsx  ← Manages logged-in user state globally
│       ├── components/
│       │   ├── auth/
│       │   │   └── ProtectedRoute.jsx  ← Guards dashboard pages
│       │   ├── layout/
│       │   │   ├── Navbar.jsx, Footer.jsx, Sidebar.jsx, Header.jsx
│       │   └── ui/             ← shadcn/ui components (Button, Card, etc.)
│       ├── layouts/
│       │   ├── PublicLayout.jsx, StudentLayout.jsx
│       │   ├── TeacherLayout.jsx, AdminLayout.jsx
│       ├── pages/
│       │   ├── auth/           ← Login.jsx, Register.jsx
│       │   ├── public/         ← Home, About, Courses, Contact
│       │   ├── student/        ← Student Dashboard (stats + courses + enroll)
│       │   ├── teacher/        ← Instructor Dashboard (course CRUD)
│       │   └── admin/          ← Admin Dashboard (user management + stats)
│       ├── App.jsx             ← All routes defined here
│       └── main.jsx            ← App entry point
└── .gitignore
```

---

## 🔧 Backend — File-by-File Explanation

### 1. `.env` — Environment Variables
**Why?** To keep sensitive info (passwords, secret keys) OUT of your code. If you push code to GitHub, `.env` is ignored by `.gitignore` so your secrets stay safe.

```env
DB_HOST=localhost       # Where your database is running
DB_USER=root            # MySQL username
DB_PASSWORD=Ig@2232     # MySQL password
DB_NAME=studybuddy      # Database name
DB_PORT=3308            # MySQL port
JWT_SECRET=...          # Secret key used to create login tokens
JWT_EXPIRES_IN=7d       # Token is valid for 7 days
PORT=5000               # Backend server port
```

---

### 2. `config/db.js` — Database Connection
**Why?** The app needs to talk to MySQL. This file creates that connection.

**How it works:**
- Uses `mysql2` package to connect to your MySQL database
- Reads credentials from `.env` (not hardcoded)
- Exports two things:
  - `db` → the connection object (used to run SQL queries)
  - `connectDB()` → function that actually connects and logs success/failure

---

### 3. `server.js` — Main Server File
**Why?** This is the "brain" of the backend. It starts Express, connects to the database, and registers all routes.

**What it does (in order):**
1. `require("dotenv").config()` → Loads `.env` variables
2. Sets up Express with CORS (allows frontend to call backend) and JSON parsing
3. Calls `connectDB()` → connects to MySQL
4. Mounts all routes:
   - `/api/auth` → authRoutes
   - `/api/admin` → adminRoutes
   - `/api/courses` → courseRoutes
   - `/api/student` → studentRoutes
5. Adds error handler as the last middleware
6. Starts listening on port 5000

---

### 4. `routes/authRoutes.js` — Auth API Routes
**Why?** Separates URL paths from the actual logic. Keeps code organized.

**What it defines:**
| Method | URL | Who can access | What it does |
|--------|-----|----------------|-------------|
| POST | `/api/auth/register` | Anyone | Create a new account |
| POST | `/api/auth/login` | Anyone | Login and get a token |
| GET | `/api/auth/me` | Logged-in users only | Get your profile |

**How it connects:** Each route points to a function in the controller →  
`router.post("/register", register)` means "when someone POSTs to /register, run the `register` function"

---

### 5. `controllers/authController.js` — Auth Logic
**Why?** Contains the real code that runs when an API is called. Separated from routes so routes stay clean.

**Three functions:**

#### `register(req, res)`
1. Gets `name, email, password, role` from request body
2. Checks if the email is already taken
3. Hashes the password with bcrypt (never store plain text passwords!)
4. Inserts user into `users` table
5. Creates a JWT token and sends it back

#### `login(req, res)`
1. Gets `email, password` from request body
2. Finds user by email in the database
3. Checks if account is approved (from `status` field)
4. Compares password with stored hash using bcrypt
5. Creates a JWT token and sends it back with user data

#### `getMe(req, res)`
1. Uses `req.user.id` (set by middleware) to find the current user
2. Returns profile info (without password)

---

### 6. `middleware/authMiddleware.js` — Security Layer
**Why?** Some APIs (like "get my profile") should only work if you're logged in. This middleware checks that.

**Two functions:**

#### `protect`
- Looks for `Authorization: Bearer <token>` in the request header
- If no token → rejects with 401 (Unauthorized)
- If token exists → verifies it with JWT_SECRET and attaches user info to `req.user`
- If token is expired/fake → rejects with 401

#### `authorize(...roles)`
- Used AFTER `protect`
- Checks if the logged-in user's role matches the allowed roles
- Example: `authorize("admin")` → only admins can access this route
- If wrong role → rejects with 403 (Forbidden)

---

### 7. `middleware/errorHandler.js` — Error Catcher
**Why?** Without this, unhandled errors crash the server. This catches them and returns a clean JSON error response instead.

---

### 8. `controllers/adminController.js` — Admin Logic (Phase 3)
**Why?** Admins need to manage all users and see platform-wide stats.

**Four functions:**

#### `getAllUsers` — Gets every user from the database (name, email, role, status, join date)
#### `updateUserStatus` — Changes a user's status to approved/pending/rejected
#### `deleteUser` — Permanently removes a user from the database
#### `getStats` — Counts total users, students, instructors, and courses

---

### 9. `routes/adminRoutes.js` — Admin API Routes (Phase 3)
**All routes require login + admin role** (uses `router.use(protect, authorize("admin"))`)

| Method | URL | What it does |
|--------|-----|-------------|
| GET | `/api/admin/users` | Get all users |
| PUT | `/api/admin/users/:id/status` | Approve/reject a user |
| DELETE | `/api/admin/users/:id` | Delete a user |
| GET | `/api/admin/stats` | Get platform statistics |

---

### 10. `controllers/courseController.js` — Course Logic (Phase 3)
**Why?** Instructors need to create and manage courses. Students need to browse them.

**Seven functions:**

#### `getAllCourses` — Lists all courses with instructor name and enrollment count (public)
#### `getCourse` — Gets a single course by ID (public)
#### `getCategories` — Lists all categories (public)
#### `getMyCourses` — Gets only the logged-in instructor's courses (instructor-only)
#### `createCourse` — Creates a new course (instructor-only)
#### `updateCourse` — Updates a course (only the owner instructor)
#### `deleteCourse` — Deletes a course (only the owner instructor)

---

### 11. `routes/courseRoutes.js` — Course API Routes (Phase 3)

| Method | URL | Who | What it does |
|--------|-----|-----|-------------|
| GET | `/api/courses` | Anyone | List all courses |
| GET | `/api/courses/categories/all` | Anyone | List categories |
| GET | `/api/courses/:id` | Anyone | Get single course |
| GET | `/api/courses/instructor/my-courses` | Instructor | Get my courses |
| POST | `/api/courses` | Instructor | Create course |
| PUT | `/api/courses/:id` | Instructor | Update course |
| DELETE | `/api/courses/:id` | Instructor | Delete course |

---

### 12. `controllers/studentController.js` — Student Logic (Phase 3)
**Why?** Students need to see their enrolled courses, enroll in new ones, and track progress.

**Three functions:**

#### `getEnrolledCourses` — Lists courses the student is enrolled in, with lesson progress
#### `enrollCourse` — Enrolls the student in a course (checks for duplicates)
#### `getStudentStats` — Counts enrolled courses, completed lessons, quizzes taken

---

### 13. `routes/studentRoutes.js` — Student API Routes (Phase 3)
**All routes require login + student role.**

| Method | URL | What it does |
|--------|-----|-------------|
| GET | `/api/student/enrolled-courses` | Get my enrolled courses |
| POST | `/api/student/enroll/:courseId` | Enroll in a course |
| GET | `/api/student/stats` | Get my learning stats |

---

## ⚛️ Frontend — File-by-File Explanation

### 1. `context/AuthContext.jsx` — Global Auth State
**Why?** Multiple pages need to know "is the user logged in?" and "who is the user?". Instead of passing this data through every component, we use React Context to make it available everywhere.

**What it provides to all components:**
- `user` → current user object (or null)
- `token` → JWT token (or null)
- `loading` → true while checking auth on page load
- `login(email, password)` → calls API, stores token, redirects by role
- `register(name, email, password, role)` → calls API, stores token, redirects
- `logout()` → clears everything, redirects to /login

**Token persistence:** Token is stored in `localStorage` so you stay logged in even after refreshing the page.

---

### 2. `components/auth/ProtectedRoute.jsx` — Route Guard
**Why?** Without this, anyone could type `/admin/dashboard` in the URL and see the admin page.

**What it does:**
- If still loading → shows "Loading..."
- If not logged in → redirects to `/login`
- If logged in but wrong role → redirects to your correct dashboard
- If all good → renders the page

---

### 3. `pages/auth/Login.jsx` — Login Page
**What it does:**
- Shows email + password form
- On submit → calls `login()` from AuthContext
- Shows error message if login fails (wrong password, account not approved, etc.)
- Shows "Logging in..." on the button while waiting

---

### 4. `pages/auth/Register.jsx` — Register Page
**What it does:**
- Shows name, email, password, confirm password, and role selection form
- Validates passwords match and are at least 6 characters
- On submit → calls `register()` from AuthContext
- Shows error if email is already taken, etc.

---

### 5. `pages/admin/Dashboard.jsx` — Admin Dashboard (Phase 3)
**What it shows:**
- **4 Stats Cards** — Total Users, Students, Instructors, Courses (with color-coded numbers)
- **Users Table** — All users with Name, Email, Role badge, Status badge, Join date
- **Action Dropdown** per user — Approve ✓, Reject ✕, Delete 🗑

**How it works:**
- On load → fetches `/api/admin/users` and `/api/admin/stats`
- Approve/Reject → calls PUT `/api/admin/users/:id/status`
- Delete → calls DELETE `/api/admin/users/:id` (with confirmation)

---

### 6. `pages/teacher/Dashboard.jsx` — Instructor Dashboard (Phase 3)
**What it shows:**
- **Welcome header** with course count
- **"+ New Course" button** → toggles a create course form
- **Course cards grid** — each card shows title, description, enrollment count, and a delete button

**How it works:**
- On load → fetches `/api/courses/instructor/my-courses`
- Create → POST to `/api/courses`
- Delete → DELETE `/api/courses/:id`

---

### 7. `pages/student/Dashboard.jsx` — Student Dashboard (Phase 3)
**What it shows:**
- **3 Stats Cards** — Enrolled Courses, Completed Lessons, Quizzes Taken
- **My Courses section** — enrolled courses with progress bars (% completed lessons)
- **Browse Courses section** — all available courses with "Enroll" button (or "✓ Enrolled" badge)

**How it works:**
- On load → fetches `/api/student/enrolled-courses` and `/api/student/stats`
- Browse → fetches `/api/courses`
- Enroll → POST to `/api/student/enroll/:courseId`

---

### 8. `App.jsx` — All Routes
**What it does:**
- Defines every page URL in the app
- Public pages (Home, About, etc.) → no login needed
- Dashboard pages → wrapped in `ProtectedRoute` with allowed roles

---

### 9. `main.jsx` — Entry Point
**What it does:**
- Wraps everything in `BrowserRouter` (enables URL routing)
- Wraps everything in `AuthProvider` (enables auth state everywhere)
- Renders the App

---

## 🔄 How Everything Connects

### Auth Flow
```
User clicks "Register" → Register.jsx → AuthContext.register()
  → POST /api/auth/register → authController → bcrypt hash → MySQL
  → JWT token created → sent to frontend
  → AuthContext stores token → redirectByRole() → Dashboard
```

### Dashboard Data Flow
```
User lands on Dashboard → useEffect runs fetchData()
  → axios.get("/api/admin/stats") with Bearer token
  → authMiddleware.protect verifies JWT → authorize checks role
  → adminController.getStats queries MySQL → returns JSON
  → React setState → UI re-renders with stats
```

---

## 📦 Packages Used

### Backend
| Package | Why |
|---------|-----|
| `express` | Web framework — handles HTTP requests |
| `cors` | Allows frontend (port 5173) to call backend (port 5000) |
| `mysql2` | Connects to MySQL database |
| `dotenv` | Loads `.env` file into `process.env` |
| `bcryptjs` | Hashes passwords securely |
| `jsonwebtoken` | Creates and verifies login tokens (JWT) |

### Frontend
| Package | Why |
|---------|-----|
| `react` + `react-dom` | UI framework |
| `react-router-dom` | Page routing (URLs → components) |
| `axios` | Makes HTTP requests to the backend API |
| `@radix-ui/*` | UI primitives used by shadcn/ui components |
| `tailwindcss` | Utility-first CSS framework |

---

## 📅 Progress Log

| Date | Phase | What was done |
|------|-------|---------------|
| Mar 12, 2026 | Phase 1 | Backend foundation — `.env`, `db.js`, folder structure, installed packages |
| Mar 12, 2026 | Phase 2 | Auth integration — AuthContext, ProtectedRoute, Login/Register wired to API |
| Mar 12, 2026 | Phase 3 | All 3 dashboards — Admin (user mgmt), Instructor (course CRUD), Student (enroll + progress) |
