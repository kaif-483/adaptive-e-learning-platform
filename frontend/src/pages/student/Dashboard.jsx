import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user, token } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedLessons: 0,
    quizzesTaken: 0,
  });
  const [loading, setLoading] = useState(true);
  const [showBrowse, setShowBrowse] = useState(false);

  const API = "http://localhost:5000/api";
  const headers = { Authorization: `Bearer ${token}` };

  const fetchData = async () => {
    try {
      const [coursesRes, statsRes] = await Promise.all([
        axios.get(`${API}/student/enrolled-courses`, { headers }),
        axios.get(`${API}/student/stats`, { headers }),
      ]);
      setEnrolledCourses(coursesRes.data.courses);
      setStats(statsRes.data.stats);
    } catch (error) {
      console.error("Failed to fetch student data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllCourses = async () => {
    try {
      const res = await axios.get(`${API}/courses`);
      setAllCourses(res.data.courses);
      setShowBrowse(true);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEnroll = async (courseId) => {
    try {
      await axios.post(`${API}/student/enroll/${courseId}`, {}, { headers });
      fetchData();
      fetchAllCourses(); // Refresh to update enrolled status
    } catch (error) {
      alert(error.response?.data?.message || "Failed to enroll");
    }
  };

  const isEnrolled = (courseId) => {
    return enrolledCourses.some((c) => c.course_id === courseId);
  };

  const getProgress = (course) => {
    if (!course.total_lessons || course.total_lessons === 0) return 0;
    return Math.round(
      (course.completed_lessons / course.total_lessons) * 100
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.name}!
          </h2>
          <p className="text-slate-500 mt-1">
            Here's your learning progress
          </p>
        </div>
        <Button onClick={fetchAllCourses}>
          {showBrowse ? "Refresh Courses" : "Browse Courses"}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Enrolled Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">
              {stats.enrolledCourses}
            </p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Completed Lessons
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-emerald-600">
              {stats.completedLessons}
            </p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">
              Quizzes Taken
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">
              {stats.quizzesTaken}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* My Enrolled Courses */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          My Courses
        </h3>
        {enrolledCourses.length === 0 ? (
          <Card className="border-slate-200 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-slate-500 text-lg mb-2">
                No courses enrolled yet
              </p>
              <p className="text-slate-400 text-sm mb-4">
                Browse available courses and start learning
              </p>
              <Button onClick={fetchAllCourses}>Browse Courses</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrolledCourses.map((course) => (
              <Card key={course.course_id} className="border-slate-200">
                <CardHeader>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-500">
                    by {course.instructor_name || "Unknown"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Progress</span>
                      <span>{getProgress(course)}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${getProgress(course)}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-400">
                      {course.completed_lessons || 0} / {course.total_lessons || 0} lessons
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Browse All Courses */}
      {showBrowse && (
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Available Courses
          </h3>
          {allCourses.length === 0 ? (
            <p className="text-slate-500">No courses available yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allCourses.map((course) => (
                <Card key={course.course_id} className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-base font-semibold text-slate-900">
                      {course.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-500 line-clamp-2">
                      {course.description || "No description"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">
                        by {course.instructor_name || "Unknown"}
                      </span>
                      {isEnrolled(course.course_id) ? (
                        <span className="text-sm text-emerald-600 font-medium">
                          ✓ Enrolled
                        </span>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleEnroll(course.course_id)}
                        >
                          Enroll
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}