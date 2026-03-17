import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { navConfig } from "./Sidebar";

export default function MobileSidebar({ role }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = navConfig[role] || [];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden p-2">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] p-0 bg-white">
        <SheetHeader className="p-4">
          <SheetTitle className="flex items-center gap-3 text-slate-900">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-sm text-white">
              SB
            </div>
            <span className="text-lg font-bold tracking-tight">
              Study<span className="text-blue-600">Buddy</span>
            </span>
          </SheetTitle>
        </SheetHeader>

        <Separator className="bg-slate-100" />

        <nav className="flex flex-col gap-1 p-3">
          {links.map((link) => {
            const isActive =
              location.pathname === link.path ||
              (link.path !==
                `/${role === "instructor" ? "teacher" : role}/dashboard` &&
                location.pathname.startsWith(link.path));
            const Icon = link.icon;

            return (
              <Button
                key={link.path}
                variant="ghost"
                className={`w-full justify-start gap-3 h-10 text-sm font-medium ${
                  isActive
                    ? "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
                asChild
                onClick={() => setOpen(false)}
              >
                <Link to={link.path}>
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{link.name}</span>
                </Link>
              </Button>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
