import React from "react";
import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Facebook } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-white inline-block mb-4 outline-none"
            >
              Study<span className="text-blue-500">Buddy</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Empowering learners globally with adaptive, AI-driven educational
              experiences designed for the modern world.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Github"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/courses"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  All Courses
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Adaptive Learning
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  For Educators
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-sm text-slate-400 hover:text-white transition-colors outline-none"
                >
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 mb-8 border-t border-slate-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} StudyBuddy Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-sm text-slate-500">
              Designed with modern learning in mind.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
