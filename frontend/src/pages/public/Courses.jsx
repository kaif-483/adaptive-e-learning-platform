import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Search,
  Filter,
  SlidersHorizontal,
  Clock,
  Zap,
  Play,
  ChevronDown,
  BookOpen,
  Users,
} from "lucide-react";

/* ── STATIC OPTIONS ──────────────────────────────────────── */
const categories = [
  "All Categories",
  "Programming",
  "Data Science",
  "AI & Machine Learning",
  "Design",
  "Business",
  "Marketing",
];

const courseImages = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1527474305487-b87b222841cc?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop",
];

/* ── COURSE CARD ─────────────────────────────────────────── */
function CourseCard({ course, index }) {
  const levelColor = {
    Beginner: "bg-emerald-50 text-emerald-700",
    Intermediate: "bg-blue-50 text-blue-700",
    Advanced: "bg-violet-50 text-violet-700",
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:border-blue-200/60 transition-all duration-300 overflow-hidden h-full">
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={courseImages[index % courseImages.length]}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />

        {course.level && (
          <span
            className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm ${
              levelColor[course.level] || "bg-slate-100 text-slate-700"
            }`}
          >
            {course.level}
          </span>
        )}

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
          <div className="w-12 h-12 rounded-full bg-white/95 shadow-xl flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300 backdrop-blur-sm">
            <Play className="h-5 w-5 text-blue-600 ml-1" fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-blue-600 tracking-wide">
            {course.instructor_name || "Unknown"}
          </p>
          {course.category_name && (
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {course.category_name}
            </span>
          )}
        </div>

        <h3 className="text-[15px] font-bold text-slate-900 leading-snug mb-4 group-hover:text-blue-600 transition-colors line-clamp-2">
          {course.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mb-5 mt-auto">
          {course.duration && (
            <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {course.duration}
            </span>
          )}
          <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            {course.enrolled_count || 0} enrolled
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-xl font-extrabold text-slate-900 tracking-tight">
            {course.price > 0 ? `$${Number(course.price).toFixed(2)}` : "Free"}
          </span>
          <Link to="/register">
            <Button
              size="sm"
              className="rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-semibold transition-colors duration-300"
            >
              Enroll Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── MAIN COMPONENT ──────────────────────────────────────── */
export default function Courses() {
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setCourses(res.data.courses || []);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchCategory =
      activeCategory === "All Categories" ||
      (course.category_name || "").toLowerCase() === activeCategory.toLowerCase();
    const matchSearch = (course.title || "")
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* ── HEADER BANNER ───────────────────────────────────────── */}
      <section className="bg-[#fafaf9] pt-10 pb-14 border-b border-slate-200/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Explore{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Our Catalog
            </span>
          </h1>
          <p className="text-base text-slate-500 font-medium max-w-2xl mx-auto">
            Find the right course to accelerate your career. Master new skills
            from industry experts at your own pace.
          </p>
        </div>
      </section>

      {/* ── SEARCH & FILTERS ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-xl shadow-md border border-slate-200/60 p-3 md:p-4 flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Search by course title, topic, or instructor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg pl-9 pr-4 py-2.5 text-sm font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 md:flex-none h-10 rounded-lg border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 transition-all"
            >
              <Filter className="w-3.5 h-3.5 mr-2 text-slate-500" />
              <span className="text-sm">Level</span>
              <ChevronDown className="w-3.5 h-3.5 ml-2 opacity-50" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 md:flex-none h-10 rounded-lg border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 mr-2 text-slate-500" />
              <span className="text-sm">Sort By</span>
              <ChevronDown className="w-3.5 h-3.5 ml-2 opacity-50" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 flex flex-col lg:flex-row gap-10">
        {/* Left Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 hidden md:block">
          <div className="sticky top-28">
            <h3 className="font-extrabold text-lg text-slate-900 mb-6">
              Course Categories
            </h3>
            <div className="flex flex-col space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-left px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Mobile Categories */}
        <div className="w-full overflow-x-auto pb-4 md:hidden flex gap-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {activeCategory === "All Categories" ? "All" : activeCategory} Courses
            </h2>
            <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {loading ? "..." : `${filteredCourses.length} results`}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="rounded-2xl border border-slate-200 overflow-hidden animate-pulse">
                  <div className="aspect-video bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                    <div className="h-5 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-100 rounded w-1/2" />
                    <div className="h-10 bg-slate-200 rounded w-full mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {filteredCourses.map((course, idx) => (
                <CourseCard key={course.course_id} course={course} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200 border-dashed">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm mb-4">
                <BookOpen className="h-6 w-6 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                No courses found
              </h3>
              <p className="text-slate-500 font-medium">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Categories");
                }}
                className="mt-6 rounded-xl bg-slate-900 text-white hover:bg-blue-600 font-semibold"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </main>
      </section>
    </div>
  );
}
