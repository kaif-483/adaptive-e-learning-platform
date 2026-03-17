studybuddy/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │
│   │   ├── assets/                # images, icons, logos
│   │   │
│   │   ├── components/
│   │   │   ├── ui/                # shadcn generated components
│   │   │   ├── layout/            # sidebar, header, navbar, footer
│   │   │   ├── shared/            # reusable small components (CardItem, CourseCard etc.)
│   │   │
│   │   ├── layouts/
│   │   │   ├── PublicLayout.jsx
│   │   │   ├── StudentLayout.jsx
│   │   │   ├── TeacherLayout.jsx
│   │   │   └── AdminLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── About.jsx
│   │   │   │   ├── Courses.jsx
│   │   │   │   └── Contact.jsx
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   │
│   │   │   ├── student/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Courses.jsx
│   │   │   │   ├── CourseDetails.jsx
│   │   │   │   ├── Lesson.jsx
│   │   │   │   ├── Quiz.jsx
│   │   │   │   ├── Result.jsx
│   │   │   │   └── Analytics.jsx
│   │   │   │
│   │   │   ├── teacher/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── ManageCourses.jsx
│   │   │   │   ├── CreateCourse.jsx
│   │   │   │   ├── AddLesson.jsx
│   │   │   │   ├── CreateQuiz.jsx
│   │   │   │   └── Students.jsx
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── Users.jsx
│   │   │       ├── CourseOverview.jsx
│   │   │       ├── Analytics.jsx
│   │   │       └── Settings.jsx
│   │   │
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── services/              # API calls
│   │   │   ├── authService.js
│   │   │   ├── courseService.js
│   │   │   └── quizService.js
│   │   │
│   │   ├── utils/
│   │   │   └── adaptiveEngine.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   ├── quizController.js
│   │   └── adminController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── quizRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── utils/
│   │   └── adaptiveEngine.js
│   │
│   ├── server.js
│   └── package.json
│
└── documentation/
    ├── ProjectReport.docx
    ├── ER_Diagram.png
    └── System_Architecture.png




---------------------------BREAKDOWN-----------------------------



# 📁 ROOT PROJECT STRUCTURE

```text
studybuddy/
├── frontend/
├── backend/
└── documentation/
```

---

# 📁 FRONTEND STRUCTURE (React + Vite)

```text
frontend/
├── public/                 
├── src/
│
│  ├── assets/
│  ├── components/
│  ├── layouts/
│  ├── pages/
│  ├── routes/
│  ├── services/
│  ├── utils/
│  ├── App.jsx
│  ├── main.jsx
│  └── index.css
│
├── package.json
└── vite.config.js
```

Now let’s break this down properly.

---

## 🔹 public/

Static files like:

* favicon
* basic static assets

---

## 🔹 src/assets/

Images, logos, icons.

Example:

* logo.png
* hero-image.svg

---

## 🔹 src/components/

Reusable UI building blocks.

```text
components/
├── ui/           → shadcn generated components
├── layout/       → Navbar, Sidebar, Header, Footer
└── shared/       → Small reusable pieces (CourseCard, FeatureCard etc.)
```

### ui/

Auto-generated shadcn components like:

* button.jsx
* input.jsx
* card.jsx
* avatar.jsx

### layout/

Structural components:

* Navbar.jsx
* Footer.jsx
* Sidebar.jsx
* Header.jsx

### shared/

Reusable mini components:

* CourseCard.jsx
* FeatureCard.jsx
* ProgressBar.jsx

---

## 🔹 src/layouts/

Layout wrappers.

```text
layouts/
├── PublicLayout.jsx
├── StudentLayout.jsx
├── TeacherLayout.jsx
└── AdminLayout.jsx
```

### PublicLayout.jsx

Navbar + Footer wrapper for public pages.

### StudentLayout.jsx

Sidebar + Header + main content for student.

### TeacherLayout.jsx

Same structure but teacher role.

### AdminLayout.jsx

Admin dashboard wrapper.

---

## 🔹 src/pages/

Actual screens of the app.

```text
pages/
├── public/
├── auth/
├── student/
├── teacher/
└── admin/
```

---

### public/

Marketing pages:

* Home.jsx
* About.jsx
* Courses.jsx
* Contact.jsx

---

### auth/

Authentication pages:

* Login.jsx
* Register.jsx

---

### student/

Student dashboard pages:

* Dashboard.jsx
* Courses.jsx
* CourseDetails.jsx
* Lesson.jsx
* Quiz.jsx
* Result.jsx
* Analytics.jsx

---

### teacher/

Teacher control pages:

* Dashboard.jsx
* ManageCourses.jsx
* CreateCourse.jsx
* AddLesson.jsx
* CreateQuiz.jsx
* Students.jsx

---

### admin/

Admin management pages:

* Dashboard.jsx
* Users.jsx
* CourseOverview.jsx
* Analytics.jsx
* Settings.jsx

---

## 🔹 src/routes/

Contains route guards.

```text
routes/
└── ProtectedRoute.jsx
```

Used to protect dashboard routes after login.

---

## 🔹 src/services/

Handles API calls.

```text
services/
├── authService.js
├── courseService.js
└── quizService.js
```

Keeps API logic separate from UI.

---

## 🔹 src/utils/

Utility logic.

```text
utils/
└── adaptiveEngine.js
```

Contains adaptive recommendation logic.

---

# 📁 BACKEND STRUCTURE (Node + Express + MySQL)

```text
backend/
├── config/
├── controllers/
├── routes/
├── middleware/
├── utils/
├── server.js
└── package.json
```

---

### config/

Database connection (db.js)

---

### controllers/

Business logic:

* authController.js
* courseController.js
* quizController.js
* adminController.js

---

### routes/

API endpoints.

---

### middleware/

* authMiddleware.js
* roleMiddleware.js

---

### utils/

Adaptive engine logic (backend version if needed)

---

# 📁 DOCUMENTATION/

Project documentation files:

* ProjectReport.docx
* ER_Diagram.png
* System_Architecture.png

---


