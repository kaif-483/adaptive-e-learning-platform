import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { BookOpen, Search, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function TeacherCourses() {
  const { token, user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const myCourses = (res.data.courses || []).filter(
          (c) => c.instructor_id === user?.user_id
        );
        setCourses(myCourses);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [token, user]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Courses</h1>
        <Link to="/teacher/create">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
            <Plus className="w-4 h-4 mr-2" /> New Course
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 bg-slate-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-600 mb-2">No courses yet</h3>
          <p className="text-slate-400 text-sm mb-4">Create your first course to get started.</p>
          <Link to="/teacher/create">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              Create First Course
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((c) => (
            <Card key={c.course_id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-slate-900 mb-1">{c.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-3">{c.description || "No description"}</p>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>{c.price > 0 ? `$${Number(c.price).toFixed(2)}` : "Free"}</span>
                  <span>•</span>
                  <span>{c.enrolled_count || 0} students</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
