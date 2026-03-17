import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-sm transition-all duration-300">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Section - Logo */}
        <Link
          to="/"
          className="text-2xl font-medium tracking-tight text-slate-900 transition-colors hover:text-blue-600 outline-none"
        >
          Study<span className="text-blue-600">Buddy</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <DropdownMenu>
            <DropdownMenuTrigger className="group flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 outline-none data-[state=open]:text-blue-600">
              Explore
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-56 rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-900/5"
            >
              <DropdownMenuLabel className="px-2 py-1.5 text-xs font-medium text-slate-400">
                Categories
              </DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Programming
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Data Science
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Artificial Intelligence
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Design
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Business
              </DropdownMenuItem>

              <DropdownMenuSeparator className="my-1.5 bg-slate-100" />

              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 focus:bg-blue-50 focus:text-blue-700">
                All Courses
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 focus:bg-blue-50 focus:text-blue-700">
                Popular Courses
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 focus:bg-blue-50 focus:text-blue-700">
                New Releases
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="group flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 outline-none data-[state=open]:text-blue-600">
              Resources
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="w-48 rounded-xl bg-white p-2 shadow-lg ring-1 ring-slate-900/5"
            >
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Blog
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Webinars
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 focus:bg-slate-50 focus:text-blue-600">
                Help Center
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            to="/about"
            className="text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 outline-none"
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className="text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 outline-none"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Authentication Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/login"
            className="px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-transparent border-none cursor-pointer transition-colors inline-block"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors border-none cursor-pointer rounded-md inline-block"
          >
            Get Started Free
          </Link>
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-none"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85vw] max-w-[400px] border-l border-slate-200 bg-white p-0 sm:w-[400px]"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header Inside Sheet */}
                <SheetHeader className="border-b border-slate-100 p-6 text-left">
                  <SheetTitle className="text-xl font-medium tracking-tight text-slate-900">
                    Study<span className="text-blue-600">Buddy</span>
                  </SheetTitle>
                </SheetHeader>

                {/* Mobile Navigation Content */}
                <div className="flex-1 overflow-y-auto py-4">
                  <div className="flex flex-col px-4">
                    {/* Expandable Explore Section */}
                    <div className="py-2">
                      <button
                        onClick={() => setExploreOpen(!exploreOpen)}
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600 outline-none"
                      >
                        Explore
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${exploreOpen ? "rotate-180 text-blue-600" : "text-slate-400"}`}
                        />
                      </button>

                      {/* Nested Options */}
                      <div
                        className={`mt-1 overflow-hidden transition-all duration-300 ease-in-out ${exploreOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
                      >
                        <div className="ml-4 flex flex-col space-y-1 border-l-2 border-slate-100 pl-4 py-2">
                          <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Categories
                          </span>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                          >
                            Programming
                          </Link>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                          >
                            Data Science
                          </Link>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                          >
                            Artificial Intelligence
                          </Link>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                          >
                            Design
                          </Link>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                            onClick={() => setIsOpen(false)}
                          >
                            Business
                          </Link>

                          <Separator className="my-2 bg-slate-100 w-[90%]" />

                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                            onClick={() => setIsOpen(false)}
                          >
                            All Courses
                          </Link>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                            onClick={() => setIsOpen(false)}
                          >
                            Popular Courses
                          </Link>
                          <Link
                            to="#"
                            className="rounded-md py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                            onClick={() => setIsOpen(false)}
                          >
                            New Releases
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="py-2">
                      <div className="rounded-lg px-4 py-2 text-base font-medium text-slate-700">
                        Resources
                      </div>
                      <div className="ml-4 flex flex-col space-y-1 border-l-2 border-slate-100 pl-4 py-1">
                        <Link
                          to="#"
                          className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                          onClick={() => setIsOpen(false)}
                        >
                          Blog
                        </Link>
                        <Link
                          to="#"
                          className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                          onClick={() => setIsOpen(false)}
                        >
                          Webinars
                        </Link>
                        <Link
                          to="#"
                          className="rounded-md py-2 text-sm font-medium text-slate-500 hover:text-blue-600"
                          onClick={() => setIsOpen(false)}
                        >
                          Help Center
                        </Link>
                      </div>
                    </div>

                    <Link
                      to="/contact"
                      className="rounded-lg px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600 outline-none"
                      onClick={() => setIsOpen(false)}
                    >
                      Contact
                    </Link>
                  </div>

                  <div className="my-6 px-8">
                    <Separator className="bg-slate-200" />
                  </div>

                  {/* Mobile Actions */}
                  <div className="flex flex-col gap-3 px-8">
                    <Link
                      to="/login"
                      className="w-full justify-center rounded-lg border-slate-200 py-6 text-base font-medium text-slate-700 hover:bg-slate-50"
                      onClick={() => setIsOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="w-full justify-center rounded-lg bg-blue-600 py-6 text-base font-medium text-white hover:bg-blue-700 shadow-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
