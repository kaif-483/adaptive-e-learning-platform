import { BarChart3 } from "lucide-react";

export default function StudentProgress() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Progress</h1>
      <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-200">
        <BarChart3 className="w-12 h-12 text-slate-300 mb-4" />
        <h3 className="text-lg font-bold text-slate-600 mb-2">Coming Soon</h3>
        <p className="text-slate-400 text-sm text-center max-w-sm">
          Detailed learning analytics, streak tracking, and skill progression graphs will be available here.
        </p>
      </div>
    </div>
  );
}
