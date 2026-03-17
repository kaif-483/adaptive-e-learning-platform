import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Compass,
  BarChart3,
  PlusCircle,
} from "lucide-react";

const navConfig = {
  admin: [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Courses", path: "/admin/courses", icon: BookOpen },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ],
  instructor: [
    { name: "Dashboard", path: "/teacher/dashboard", icon: LayoutDashboard },
    { name: "My Courses", path: "/teacher/courses", icon: BookOpen },
    { name: "Create Course", path: "/teacher/create", icon: PlusCircle },
    { name: "Settings", path: "/teacher/settings", icon: Settings },
  ],
  student: [
    { name: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
    { name: "My Courses", path: "/student/courses", icon: GraduationCap },
    { name: "Browse", path: "/student/browse", icon: Compass },
    { name: "Progress", path: "/student/progress", icon: BarChart3 },
    { name: "Settings", path: "/student/settings", icon: Settings },
  ],
};

export default function Sidebar({ role, collapsed, onToggle }) {
  const location = useLocation();
  const links = useMemo(() => navConfig[role] || [], [role]);

  return (
    <TooltipProvider delayDuration={0}>
      <div
        className={`flex flex-col h-full border-r border-slate-200 bg-white transition-all duration-300 ease-in-out ${
          collapsed ? "w-[68px]" : "w-[256px]"
        }`}
      >
        {/* Brand + Toggle */}
        <div
          className={`flex items-center h-16 px-3 ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          <div className={`flex items-center ${collapsed ? "" : "gap-3"}`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 font-bold text-sm text-white">
              SB
            </div>
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap overflow-hidden">
                Study<span className="text-blue-600">Buddy</span>
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            onClick={onToggle}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>
        </div>

        <Separator className="bg-slate-100" />

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1 p-3 overflow-y-auto">
          {links.map((link) => {
            const isActive =
              location.pathname === link.path ||
              (link.path !== `/${role === "instructor" ? "teacher" : role}/dashboard` &&
                location.pathname.startsWith(link.path));
            const Icon = link.icon;

            const button = (
              <Button
                key={link.path}
                variant="ghost"
                className={`w-full justify-start gap-3 h-10 text-sm font-medium transition-colors ${
                  collapsed ? "px-0 justify-center" : ""
                } ${
                  isActive
                    ? "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
                asChild
              >
                <Link to={link.path}>
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && (
                    <span className="whitespace-nowrap overflow-hidden">
                      {link.name}
                    </span>
                  )}
                </Link>
              </Button>
            );

            if (collapsed) {
              return (
                <Tooltip key={link.path}>
                  <TooltipTrigger asChild>{button}</TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {link.name}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return button;
          })}
        </nav>
      </div>
    </TooltipProvider>
  );
}

// Export navConfig for MobileSidebar reuse
export { navConfig };
