import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Brain,
  BarChart2,
  BookOpen,
  Award,
  Users,
  Smartphone,
  Clock,
  Star,
  ArrowRight,
  Search,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

/* ── DATA ─────────────────────────────────────────────── */
const features = [
  {
    icon: Brain,
    title: "Adaptive Learning Engine",
    desc: "Our proprietary engine continuously analyzes your performance and adjusts the curriculum in real-time, skipping what you know and drilling into your weak spots to maximize retention.",
  },
  {
    icon: BarChart2,
    title: "Performance Analytics",
    desc: "Track every session with granular insights. Identify weak areas and follow data-driven study recommendations.",
  },
  {
    icon: BookOpen,
    title: "Expert-Curated Paths",
    desc: "Structured roadmaps built by industry professionals — the fastest route from beginner to job-ready.",
  },
  {
    icon: Award,
    title: "Verified Certificates",
    desc: "Earn industry-recognized credentials on completion and showcase them directly on LinkedIn.",
  },
  {
    icon: Users,
    title: "Community & Live Cohorts",
    desc: "Learning shouldn't happen in isolation. Join weekly live workshops, participate in study groups, and get feedback from peers matching your exact skill level.",
  },
  {
    icon: Smartphone,
    title: "Learn Anywhere",
    desc: "Full offline access across all devices. Download lessons and sync progress seamlessly.",
  },
];

const steps = [
  {
    n: "01",
    title: "Create Your Account",
    desc: "Sign up in seconds. Tell us your goals and skill level to unlock a personalized learning profile.",
  },
  {
    n: "02",
    title: "Choose a Learning Path",
    desc: "Browse 200+ expert-curated courses or let our AI recommend the right path for your career goals.",
  },
  {
    n: "03",
    title: "Track & Grow",
    desc: "Engage with bite-sized lessons, earn certificates, and monitor growth with detailed analytics.",
  },
];

const testimonials = [
  {
    quote:
      "The adaptive system felt like having a personal tutor. It knew exactly where I was struggling and adjusted my curriculum automatically.",
    name: "Sarah Kim",
    role: "Software Engineer, Stripe",
    initial: "S",
    color: "bg-blue-600",
  },
  {
    quote:
      "I went from zero design knowledge to landing a UX role in 6 months. The structured paths and real-world projects made all the difference.",
    name: "Marcus Johnson",
    role: "UX Designer, Figma",
    initial: "M",
    color: "bg-slate-700",
  },
  {
    quote:
      "The analytics dashboard is a game-changer. I could see exactly where I was losing momentum and completed 3 courses ahead of schedule.",
    name: "Priya Patel",
    role: "Data Scientist, Google",
    initial: "P",
    color: "bg-indigo-700",
  },
];

const stats = [
  { value: "10,000+", label: "Active Learners" },
  { value: "200+", label: "Expert Courses" },
  { value: "95%", label: "Completion Rate" },
  { value: "4.9★", label: "Average Rating" },
];

const topics = [
  "Python",
  "React",
  "Data Science",
  "UI Design",
  "Machine Learning",
];

const trustedBy = [
  "AcmeCorp",
  "GlobalTech",
  "Pinnacle",
  "Nexus Inc.",
  "Astra",
  "Horizon",
];

const courseImages = [
  "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&q=80",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  "https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=600&q=80",
];

/* ── EYEBROW ─────────────────────────────────────────── */
function Eyebrow({ label, light = false }) {
  return (
    <div
      className={`flex items-center gap-2 mb-3 ${light ? "justify-center" : ""}`}
    >
      <span className={`w-4 h-px ${light ? "bg-blue-400" : "bg-blue-600"}`} />
      <span
        className={`text-[11px] font-bold uppercase tracking-widest ${light ? "text-blue-400" : "text-blue-600"}`}
      >
        {label}
      </span>
      {light && <span className="w-4 h-px bg-blue-400" />}
    </div>
  );
}

/* ── COMPONENT ────────────────────────────────────────── */
export default function Home() {
  const [query, setQuery] = useState("");
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setCourses(res.data.courses || []);
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      } finally {
        setCoursesLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* ══ HERO ════════════════════════════════════════ */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <Eyebrow label="Adaptive E-Learning Platform" />
            <h1 className="text-4xl lg:text-[2.9rem] font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
              Learn Smarter.
              <br />
              <span className="text-blue-600">Progress Faster.</span>
            </h1>
            <p className="text-[0.95rem] text-slate-500 leading-relaxed mb-8 max-w-[420px]">
              StudyBuddy adapts to your performance in real-time — so you always
              focus on what matters most and reach your goals in record time.
            </p>

            <div className="flex border border-slate-300 rounded-lg focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10 transition-all mb-5 bg-white overflow-hidden">
              <div className="flex items-center pl-4 text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="What do you want to learn today?"
                className="flex-1 px-3 py-3 text-[0.9rem] text-slate-800 bg-transparent border-none outline-none placeholder-slate-400 font-sans"
              />
              <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-[0.86rem] font-semibold transition-colors border-none cursor-pointer whitespace-nowrap rounded-r-lg">
                Search
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[0.75rem] text-slate-400 font-medium">
                Popular:
              </span>
              {topics.map((t) => (
                <button
                  key={t}
                  className="px-2.5 py-1 text-[0.75rem] font-medium text-slate-500 border border-slate-200 rounded-md bg-slate-50 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Right — Image Panel */}
          <div className="relative rounded overflow-hidden shadow shadow-black/40 border border-slate-700/50">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80"
              alt="Student learning on laptop"
              className="w-full h-auto object-cover aspect-4/3"
            />
          </div>
        </div>
      </section>

      {/* ══ STATS STRIP ═════════════════════════════════ */}
      <div className="bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-800">
          {stats.map((s, i) => (
            <div key={i} className="py-8 px-6 text-center">
              <div className="text-2xl font-bold text-white tracking-tight">
                {s.value}
              </div>
              <div className="text-[0.7rem] text-slate-500 font-semibold uppercase tracking-widest mt-1.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ TRUSTED BY ══════════════════════════════════ */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col items-center">
          <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-slate-400 mb-7">
            Trusted by learners from
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="text-[1.05rem] font-bold tracking-tight text-slate-300"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURES (BENTO) ════════════════════════════ */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 max-w-2xl">
            <Eyebrow label="Why StudyBuddy" />
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-3">
              Everything you need to master any skill
            </h2>
            <p className="text-slate-500 text-[0.95rem] leading-relaxed">
              Built for serious learners who want real, measurable results — not
              just another course catalog.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {/* Large card */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 bg-white p-8 md:p-10 hover:bg-slate-50 transition-colors flex flex-col justify-between min-h-[300px]">
              <div>
                <Brain className="w-5 h-5 text-slate-900 mb-5" />
                <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-3">
                  Adaptive Learning Engine
                </h3>
                <p className="text-[0.9rem] text-slate-500 leading-relaxed max-w-md">
                  Our proprietary engine continuously analyzes your performance
                  and adjusts the curriculum in real-time, skipping what you
                  know and drilling into your weak spots.
                </p>
              </div>
              <div className="mt-8 flex items-end gap-1 h-16 w-48 border-b border-slate-200 pb-1">
                {[20, 40, 30, 60, 80, 90, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1"
                    style={{
                      height: `${h}%`,
                      background:
                        i >= 4 ? "#2563eb" : i === 3 ? "#64748b" : "#e2e8f0",
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-1 lg:col-span-1 bg-white p-8 hover:bg-slate-50 transition-colors">
              <BarChart2 className="w-5 h-5 text-slate-900 mb-5" />
              <h3 className="text-[0.88rem] font-bold text-slate-900 mb-2">
                Performance Analytics
              </h3>
              <p className="text-[0.84rem] text-slate-500 leading-relaxed">
                Track every session with granular insights and follow
                data-driven study recommendations.
              </p>
            </div>

            <div className="col-span-1 lg:col-span-1 bg-white p-8 hover:bg-slate-50 transition-colors">
              <BookOpen className="w-5 h-5 text-slate-900 mb-5" />
              <h3 className="text-[0.88rem] font-bold text-slate-900 mb-2">
                Expert-Curated Paths
              </h3>
              <p className="text-[0.84rem] text-slate-500 leading-relaxed">
                Structured roadmaps built by industry professionals — the
                fastest route from beginner to job-ready.
              </p>
            </div>

            <div className="col-span-1 lg:col-span-1 bg-white p-8 hover:bg-slate-50 transition-colors">
              <Award className="w-5 h-5 text-slate-900 mb-5" />
              <h3 className="text-[0.88rem] font-bold text-slate-900 mb-2">
                Verified Certificates
              </h3>
              <p className="text-[0.84rem] text-slate-500 leading-relaxed">
                Earn industry-recognized credentials on completion and showcase
                them directly on LinkedIn.
              </p>
            </div>

            {/* Large card */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 bg-white p-8 md:p-10 hover:bg-slate-50 transition-colors flex flex-col justify-between min-h-[280px]">
              <div>
                <Users className="w-5 h-5 text-slate-900 mb-5" />
                <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-3">
                  Community & Live Cohorts
                </h3>
                <p className="text-[0.9rem] text-slate-500 leading-relaxed max-w-md">
                  Learning shouldn't happen in isolation. Join weekly live
                  workshops, participate in study groups, and get feedback from
                  peers matching your exact skill level.
                </p>
              </div>
              <div className="mt-7 flex -space-x-2">
                {["JD", "SM", "AK", "RB"].map((ini, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 border-2 border-white rounded-full bg-slate-200 flex items-center justify-center text-[0.6rem] font-bold text-slate-600"
                  >
                    {ini}
                  </div>
                ))}
                <div className="w-9 h-9 border-2 border-white rounded-full bg-blue-100 flex items-center justify-center text-[0.6rem] font-bold text-blue-600">
                  +4k
                </div>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-1 bg-white p-8 hover:bg-slate-50 transition-colors">
              <Smartphone className="w-5 h-5 text-slate-900 mb-5" />
              <h3 className="text-[0.88rem] font-bold text-slate-900 mb-2">
                Learn Anywhere
              </h3>
              <p className="text-[0.84rem] text-slate-500 leading-relaxed">
                Full offline access across all devices. Download lessons and
                sync progress seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ COURSES (DYNAMIC) ═════════════════════════════════ */}
      <section className="py-24 px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-12 gap-4 flex-wrap">
            <div>
              <Eyebrow label="Popular Courses" />
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                Top-rated by learners
              </h2>
            </div>
            <Link
              to="/courses"
              className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-blue-600 hover:text-blue-700 no-underline transition-colors"
            >
              Browse All Courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden animate-pulse">
                  <div className="h-44 bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-slate-200 rounded w-3/4" />
                    <div className="h-4 bg-slate-100 rounded w-1/2" />
                    <div className="h-10 bg-slate-200 rounded w-full mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-600 mb-2">No courses yet</h3>
              <p className="text-slate-400 text-sm">Courses will appear here once instructors create them.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.slice(0, 6).map((c, idx) => (
                <div
                  key={c.course_id}
                  className="border border-slate-200 bg-white hover:border-slate-300 hover:shadow-md transition-all flex flex-col rounded-xl overflow-hidden group"
                >
                  {/* Course Image */}
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={courseImages[idx % courseImages.length]}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                    {c.category_name && (
                      <span className="absolute bottom-3 left-3 text-[0.68rem] font-bold uppercase tracking-widest text-blue-300">
                        {c.category_name}
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-[1rem] font-bold text-slate-900 leading-snug mb-3">
                      {c.title}
                    </h3>

                    <p className="text-[0.84rem] text-slate-500 leading-relaxed line-clamp-2 mb-3">
                      {c.description || "No description available"}
                    </p>

                    <div className="flex items-center justify-between text-[0.75rem] text-slate-500 font-medium mb-5">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          {c.enrolled_count || 0} students
                        </span>
                        <span>
                          by{" "}
                          <span className="text-slate-700 font-semibold">
                            {c.instructor_name || "Unknown"}
                          </span>
                        </span>
                      </div>
                      <span className="text-[0.9rem] font-bold text-slate-900">
                        {c.price > 0 ? `$${Number(c.price).toFixed(2)}` : "Free"}
                      </span>
                    </div>

                    <div className="mt-auto">
                      <Link to="/register">
                        <button className="w-full py-2.5 bg-slate-900 hover:bg-blue-600 text-white text-[0.84rem] font-bold transition-colors border-none cursor-pointer rounded-md">
                          {c.price > 0 ? `Enroll — $${Number(c.price).toFixed(2)}` : "Enroll Free"}
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══ HOW IT WORKS ════════════════════════════════ */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Eyebrow label="Simple Process" light />
            <h2 className="text-3xl font-bold text-white tracking-tight">
              How it works
            </h2>
            <p className="text-slate-400 mt-3 text-[0.9rem] max-w-sm mx-auto leading-relaxed">
              From sign-up to your first certificate in three clear steps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {steps.map((s, i) => (
              <div
                key={i}
                className="px-8 py-10 md:py-0 text-center group cursor-default"
              >
                <div className="text-5xl font-extrabold text-slate-800 tracking-tighter mb-5 group-hover:text-blue-500 transition-colors duration-300">
                  {s.n}
                </div>
                <h3 className="text-[1rem] font-bold text-white mb-3 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-[0.88rem] text-slate-400 leading-relaxed max-w-xs mx-auto">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ════════════════════════════════ */}
      <section className="py-24 px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <Eyebrow label="Student Stories" />
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Learners who transformed their careers
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 p-7 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-0.5 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="w-3.5 h-3.5 text-amber-500 fill-amber-500"
                      />
                    ))}
                  </div>
                  <p className="text-[0.95rem] text-slate-700 italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-5 border-t border-slate-100 flex items-center gap-3">
                  <div
                    className={`w-9 h-9 ${t.color} rounded-full flex items-center justify-center shrink-0`}
                  >
                    <span className="text-[0.75rem] font-bold text-white">
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <div className="text-[0.88rem] font-bold text-slate-900">
                      {t.name}
                    </div>
                    <div className="text-[0.72rem] text-slate-400 font-medium mt-0.5">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHAT'S INCLUDED ═════════════════════════════ */}
      <section className="py-20 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <Eyebrow label="What's Included" />
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">
              Everything in one platform
            </h2>
            <p className="text-[0.9rem] text-slate-500 leading-relaxed mb-8 max-w-sm">
              No scattered tools or resources — your entire learning stack,
              unified in one place.
            </p>
            <div className="flex flex-col gap-3">
              {[
                "Unlimited access to 200+ courses",
                "AI-powered personalized learning paths",
                "Downloadable resources & project files",
                "Industry-recognized certificates",
                "Progress tracking & analytics dashboard",
                "Mobile app with full offline access",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="text-[0.88rem] text-slate-700 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="bg-slate-900 px-6 py-4">
              <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-slate-400">
                Free Plan Includes
              </p>
            </div>
            <div className="bg-white p-6 flex flex-col">
              {[
                { label: "Courses", val: "50+ free courses" },
                { label: "Certificates", val: "Verified on completion" },
                { label: "Community", val: "Full access" },
                { label: "Mobile App", val: "iOS & Android" },
                { label: "Support", val: "Community forums" },
              ].map((r, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-3.5 border-b border-slate-100 last:border-0"
                >
                  <span className="text-[0.84rem] text-slate-500">
                    {r.label}
                  </span>
                  <span className="text-[0.84rem] font-semibold text-slate-900">
                    {r.val}
                  </span>
                </div>
              ))}
            </div>
            <div className="bg-white px-6 pb-6">
              <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-[0.86rem] font-bold transition-colors border-none cursor-pointer rounded-md">
                Start for Free — No Credit Card
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA ═════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-4">
            Start your learning journey today
          </h2>
          <p className="text-blue-100 text-[0.95rem] leading-relaxed mb-10">
            Join 10,000+ learners already building in-demand skills. Free to
            start, no credit card required.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link to="/register">
              <button className="px-8 py-3.5 bg-white hover:bg-slate-50 text-blue-700 text-[0.88rem] font-bold transition-colors border-none cursor-pointer rounded-lg">
                Get Started Free
              </button>
            </Link>
            <Link to="/courses">
              <button className="px-8 py-3.5 border border-white/50 hover:bg-white/10 text-white text-[0.88rem] font-bold transition-colors cursor-pointer bg-transparent rounded-lg">
                Browse Courses
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
