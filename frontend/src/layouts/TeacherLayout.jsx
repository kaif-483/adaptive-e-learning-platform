import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useIsMobile } from "@/hooks/use-mobile";

const SIDEBAR_KEY = "sidebar-collapsed";

export default function TeacherLayout({ children }) {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem(SIDEBAR_KEY);
    return saved === "true";
  });

  useEffect(() => {
    localStorage.setItem(SIDEBAR_KEY, collapsed);
  }, [collapsed]);

  const handleToggle = () => setCollapsed((prev) => !prev);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {!isMobile && (
        <aside className="shrink-0">
          <Sidebar
            role="instructor"
            collapsed={collapsed}
            onToggle={handleToggle}
          />
        </aside>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title="Instructor Dashboard" role="instructor" />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}