import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 font-bold tracking-tight text-slate-950">
      <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
        <GraduationCap size={22} strokeWidth={2.3} />
      </span>
      {!compact && <span className="text-lg">EduLearn<span className="text-indigo-600">.</span></span>}
    </Link>
  );
}