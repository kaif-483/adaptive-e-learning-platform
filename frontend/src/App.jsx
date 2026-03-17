import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicLayout from "./layouts/PublicLayout";

// Lazy load pages
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const Home = lazy(() => import("./pages/public/Home"));
const About = lazy(() => import("./pages/public/About"));
const Courses = lazy(() => import("./pages/public/Courses"));
const Contact = lazy(() => import("./pages/public/Contact"));

// Layouts
const StudentLayout = lazy(() => import("./layouts/StudentLayout"));
const TeacherLayout = lazy(() => import("./layouts/TeacherLayout"));
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));

// Admin pages
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const AdminUsers = lazy(() => import("./pages/admin/Users"));
const AdminCourses = lazy(() => import("./pages/admin/Courses"));
const AdminSettings = lazy(() => import("./pages/admin/Settings"));

// Teacher pages
const TeacherDashboard = lazy(() => import("./pages/teacher/Dashboard"));
const TeacherCourses = lazy(() => import("./pages/teacher/Courses"));
const TeacherCreate = lazy(() => import("./pages/teacher/Create"));
const TeacherSettings = lazy(() => import("./pages/teacher/Settings"));

// Student pages
const StudentDashboard = lazy(() => import("./pages/student/Dashboard"));
const StudentCourses = lazy(() => import("./pages/student/Courses"));
const StudentBrowse = lazy(() => import("./pages/student/Browse"));
const StudentProgress = lazy(() => import("./pages/student/Progress"));
const StudentSettings = lazy(() => import("./pages/student/Settings"));

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
        <p className="text-sm text-slate-500">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route
          path="/student/*"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="courses" element={<StudentCourses />} />
          <Route path="browse" element={<StudentBrowse />} />
          <Route path="progress" element={<StudentProgress />} />
          <Route path="settings" element={<StudentSettings />} />
        </Route>

        {/* Teacher/Instructor Routes */}
        <Route
          path="/teacher/*"
          element={
            <ProtectedRoute allowedRoles={["instructor"]}>
              <TeacherLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="courses" element={<TeacherCourses />} />
          <Route path="create" element={<TeacherCreate />} />
          <Route path="settings" element={<TeacherSettings />} />
        </Route>

        {/* Admin Routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
