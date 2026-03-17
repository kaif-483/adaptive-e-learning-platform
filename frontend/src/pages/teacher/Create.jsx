import { PlusCircle } from "lucide-react";

export default function TeacherCreate() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Create Course</h1>
      <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-200">
        <PlusCircle className="w-12 h-12 text-slate-300 mb-4" />
        <h3 className="text-lg font-bold text-slate-600 mb-2">Course Builder Coming Soon</h3>
        <p className="text-slate-400 text-sm text-center max-w-sm">
          The full course builder with lesson editor, quiz creator, and resource management will be available here.
        </p>
      </div>
    </div>
  );
}
