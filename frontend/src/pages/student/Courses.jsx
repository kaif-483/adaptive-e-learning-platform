import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { GraduationCap } from "lucide-react";

export default function StudentCourses() {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrolled = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/student/enrolled", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCourses(res.data.courses || []);
      } catch (err) {
        console.error("Failed to fetch enrolled courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrolled();
  }, [token]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Courses</h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 bg-slate-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-600 mb-2">No enrolled courses</h3>
          <p className="text-slate-400 text-sm">Browse courses and enroll to start learning.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((c) => (
            <Card key={c.course_id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-slate-900 mb-1">{c.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-3">{c.description || "No description"}</p>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${c.progress || 0}%` }} />
                </div>
                <span className="text-xs text-slate-400 mt-1 inline-block">{c.progress || 0}% complete</span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
