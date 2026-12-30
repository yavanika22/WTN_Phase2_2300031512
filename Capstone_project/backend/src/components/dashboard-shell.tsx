import { logout } from "@/app/auth/actions";
import Link from "next/link";
import { Bell, BookOpen, ChartNoAxesCombined, CircleHelp, GraduationCap, LayoutDashboard, LogOut, Menu, Settings, Users } from "lucide-react";
import { Brand } from "@/components/brand";

const nav = [
  { label: "Overview", href: "/student", icon: LayoutDashboard },
  { label: "My learning", href: "/student/courses", icon: BookOpen },
  { label: "Certificates", href: "/student/certificates", icon: GraduationCap },
  { label: "Community", href: "/student/community", icon: Users }
];

export function DashboardShell({ children, role = "Student", name = "Student" }: { children: React.ReactNode; role?: string; name?: string }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[252px] flex-col border-r border-slate-200 bg-white px-5 py-6 lg:flex">
        <Brand />
        <div className="mt-10 px-3 text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">{role} workspace</div>
        <nav className="mt-3 space-y-1">
          {nav.map((item, i) => {
            const Icon = item.icon;
            return <Link key={item.label} href={item.href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${i === 0 ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}><Icon size={18}/>{item.label}</Link>;
          })}
        </nav>
        <div className="mt-auto space-y-1">
          <Link href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50"><Settings size={18}/> Settings</Link>
          <Link href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50"><CircleHelp size={18}/> Help center</Link>
          <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="grid size-10 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">{name.slice(0, 2).toUpperCase()}</div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{name}</p><p className="text-xs text-slate-500">Student account</p></div>
            <form action={logout}><button aria-label="Log out"><LogOut size={17} className="text-slate-400"/></button></form>
          </div>
        </div>
      </aside>
      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-xl lg:px-9">
          <div className="flex items-center gap-3"><button aria-label="Menu" className="grid size-9 place-items-center rounded-lg border border-slate-200 lg:hidden"><Menu size={18}/></button><div><p className="text-sm font-semibold text-slate-900">Learning workspace</p><p className="text-xs text-slate-500">Keep moving toward your goals</p></div></div>
          <button aria-label="Notifications" className="relative grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-600"><Bell size={18}/><span className="absolute right-2 top-2 size-2 rounded-full bg-indigo-600 ring-2 ring-white"/></button>
        </header>
        <main className="mx-auto max-w-7xl px-5 py-8 lg:px-9">{children}</main>
      </div>
    </div>
  );
}