import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Target, Globe2, Award, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#fafaf9] pt-20 pb-24 lg:pt-32 lg:pb-32">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
          <div className="w-[600px] h-[600px] rounded-full bg-blue-100/50 blur-3xl opacity-70" />
        </div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
          <div className="w-[500px] h-[500px] rounded-full bg-indigo-100/40 blur-3xl opacity-50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto">
            Democratizing education for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              anyone, anywhere.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            We're on a mission to make world-class learning accessible,
            personalized, and effective through the power of artificial
            intelligence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="h-12 px-8 rounded-full bg-slate-900 text-white font-bold hover:bg-blue-600 transition-all hover:-translate-y-0.5 shadow-lg">
              View Open Roles
            </Button>
            <Link to="/contact">
              <Button
                variant="outline"
                className="h-12 px-8 rounded-full border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-all hover:-translate-y-0.5"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── IMAGE BANNER ──────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-white/50 bg-slate-100">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
            alt="StudyBuddy Team Collaborating"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* ── OUR STORY / NUMBERS ───────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-6">
              Built by learners, Built for learners.
            </h2>
            <div className="space-y-6 text-lg text-slate-500 font-medium leading-relaxed">
              <p>
                StudyBuddy started with a simple hypothesis: traditional one-size-fits-all education leaves too many people behind. We realized that AI could bridge the gap between human capabilities and the need for hyper-personalized mentorship.
              </p>
              <p>
                Today, we are a diverse team of educators, engineers, and
                designers working together to build the learning platform of the
                future. We believe that when you give people the right tools to
                learn, they can change the world.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { number: "200+", label: "Expert Instructors", icon: Award },
              { number: "50K+", label: "Active Learners", icon: Users },
              { number: "1M+", label: "Lessons Completed", icon: Target },
              { number: "120+", label: "Countries Reached", icon: Globe2 },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col items-center text-center"
              >
                <stat.icon className="h-8 w-8 text-blue-500 mb-4" />
                <span className="text-3xl font-extrabold text-slate-900 mb-1">
                  {stat.number}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP TEAM ───────────────────────────────── */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Meet our leadership
            </h2>
            <p className="text-lg text-slate-500 font-medium">
              The obsessive weirdos dedicated to changing how the world learns.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Ismail Gheewala",
                role: "Co-Founder & CEO",
                img: "src/assets/images/IG-2.png",
              },
              {
                name: "Kaif Patel",
                role: "Co-Founder & CTO",
                img: "src/assets/images/KP.png",
              },
              {
                name: "Nabil Bhagat",
                role: "Head of Learning Design",
                img: "src/assets/images/NB.png",
              },
              {
                name: "Faiz Hira",
                role: "VP of Product",
                img: "src/assets/images/Fz.png",
              },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-200 relative">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-blue-600">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREER OPTIONS FOR LEARNERS ──────────────────────── */}
      <section className="py-24 bg-white border-t border-slate-200/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/80 px-4 py-1.5 text-xs font-semibold text-blue-700 mb-6 border border-blue-100/50">
              Career Options
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Unlock your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                dream career
              </span>
            </h2>
            <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
              Our courses prepare you for the most in-demand careers in tech.
              Here are the top career paths our graduates pursue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {[
              {
                title: "Software Engineer",
                salary: "$85K – $160K",
                icon: "💻",
                desc: "Build web & mobile applications using modern frameworks like React, Node.js, and Python.",
                skills: ["JavaScript", "React", "Python", "System Design"],
              },
              {
                title: "Data Scientist",
                salary: "$90K – $150K",
                icon: "📊",
                desc: "Analyze complex datasets, build predictive models, and drive data-informed decisions.",
                skills: ["Python", "Machine Learning", "SQL", "Statistics"],
              },
              {
                title: "UX/UI Designer",
                salary: "$70K – $130K",
                icon: "🎨",
                desc: "Design intuitive, beautiful user interfaces and experiences that delight users.",
                skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
              },
              {
                title: "Cloud Architect",
                salary: "$110K – $180K",
                icon: "☁️",
                desc: "Design and manage scalable cloud infrastructure on AWS, Azure, or GCP.",
                skills: ["AWS", "Docker", "Kubernetes", "DevOps"],
              },
              {
                title: "Digital Marketer",
                salary: "$55K – $110K",
                icon: "📈",
                desc: "Drive growth through SEO, paid advertising, content strategy, and analytics.",
                skills: ["SEO", "Google Ads", "Analytics", "Content Strategy"],
              },
              {
                title: "Product Manager",
                salary: "$95K – $165K",
                icon: "🚀",
                desc: "Lead cross-functional teams to build products that solve real user problems.",
                skills: ["Strategy", "Agile", "Data Analysis", "Roadmapping"],
              },
            ].map((career, i) => (
              <div
                key={i}
                className="group bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-3xl mb-4">{career.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                  {career.title}
                </h3>
                <p className="text-sm font-bold text-blue-600 mb-3">
                  {career.salary}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  {career.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {career.skills.map((s) => (
                    <span
                      key={s}
                      className="inline-flex px-2 py-0.5 rounded-md bg-slate-100 text-xs font-semibold text-slate-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-500 font-medium mb-4">
              Ready to start your career journey?
            </p>
            <Link to="/courses">
              <Button className="h-12 px-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 text-base font-bold shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.02]">
                Explore Courses <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

