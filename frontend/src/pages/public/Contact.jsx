import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ── Page Header ─────────────────────────────────── */}
      <section className="bg-[#fafaf9] pt-14 pb-16 border-b border-slate-200/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Touch
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
            Have a question, feedback, or partnership idea? We'd love to hear
            from you.
          </p>
        </div>
      </section>

      {/* ── Main ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left — Contact Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-[15px]">
                  Chat with us
                </h3>
              </div>
              <p className="text-slate-500 text-sm mb-2 leading-relaxed">
                Our friendly team is here to help.
              </p>
              <a
                href="mailto:info@studybuddy.com"
                className="text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors"
              >
                info@studybuddy.com
              </a>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-[15px]">
                  Visit us
                </h3>
              </div>
              <p className="text-slate-500 text-sm mb-2 leading-relaxed">
                Come and say hello at our office HQ.
              </p>
              <address className="not-italic text-slate-700 font-semibold text-sm leading-relaxed">
                100 Learning Way, Tech District,
                <br />
                San Francisco, CA 94107
              </address>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-[15px]">
                  Call us
                </h3>
              </div>
              <p className="text-slate-500 text-sm mb-2 leading-relaxed">
                Mon – Fri from 8am to 5pm
              </p>
              <a
                href="tel:+18001234567"
                className="text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors"
              >
                +1 (800) 123-4567
              </a>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="lg:col-span-8 bg-white border border-slate-200 shadow-lg rounded-2xl p-8 md:p-10">
            {isSuccess ? (
              <div className="text-center py-16">
                <div className="inline-flex w-16 h-16 rounded-full bg-green-100 items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                  Message Sent!
                </h2>
                <p className="text-slate-500 text-sm">
                  Thanks for reaching out. We'll get back to you within 24
                  hours.
                </p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 rounded-lg shadow-md"
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
                  Send us a message
                </h2>
                <p className="text-slate-500 text-sm mb-8">
                  Tell us more about yourself and what you've got in mind.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="firstName"
                        className="text-[13px] font-bold text-slate-700"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Jane"
                        className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="lastName"
                        className="text-[13px] font-bold text-slate-700"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-[13px] font-bold text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane.doe@example.com"
                      className="w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-[13px] font-bold text-slate-700"
                    >
                      Phone Number
                    </label>
                    <div className="flex gap-3">
                      <div className="relative w-28 shrink-0">
                        <select className="w-full h-11 pl-3 pr-8 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white font-medium">
                          <option value="+1">+1 (US)</option>
                          <option value="+44">+44 (UK)</option>
                          <option value="+91">+91 (IN)</option>
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                          <svg
                            className="w-4 h-4 text-slate-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="800 123 4567"
                        className="flex-1 h-11 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="text-[13px] font-bold text-slate-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us what you need help with..."
                      className="w-full p-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[15px] shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
