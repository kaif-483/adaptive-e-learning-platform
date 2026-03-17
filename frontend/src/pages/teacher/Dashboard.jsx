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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Dashboard() {
  const { user, token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [formError, setFormError] = useState("");

  const API = "http://localhost:5000/api/courses";
  const headers = { Authorization: `Bearer ${token}` };

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API}/instructor/my-courses`, { headers });
      setCourses(res.data.courses);
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!formData.title.trim()) {
      setFormError("Course title is required");
      return;
    }

    try {
      await axios.post(API, formData, { headers });
      setFormData({ title: "", description: "" });
      setShowForm(false);
      fetchCourses();
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Failed to create course"
      );
    }
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      await axios.delete(`${API}/${courseId}`, { headers });
      fetchCourses();
    } catch (error) {
      console.error("Failed to delete course:", error);
    }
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
      {/* Welcome + Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome, {user?.name}!
          </h2>
          <p className="text-slate-500 mt-1">
            You have {courses.length} course{courses.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ New Course"}
        </Button>
      </div>

      {/* Create Course Form */}
      {showForm && (
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Create New Course</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              {formError && (
                <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md border border-red-200">
                  {formError}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g. Introduction to Machine Learning"
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="What will students learn in this course?"
                  className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <Button type="submit">Create Course</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Courses List */}
      {courses.length === 0 && !showForm ? (
        <Card className="border-slate-200 border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-slate-500 text-lg mb-2">No courses yet</p>
            <p className="text-slate-400 text-sm mb-4">
              Create your first course to get started
            </p>
            <Button onClick={() => setShowForm(true)}>
              + Create First Course
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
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
                    {course.enrolled_count || 0} student
                    {course.enrolled_count !== 1 ? "s" : ""} enrolled
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleDelete(course.course_id)}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}