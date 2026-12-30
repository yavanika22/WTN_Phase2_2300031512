import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { Brand } from "@/components/brand";

const links = [{ href: "/courses", label: "Explore courses" }, { href: "#how-it-works", label: "How it works" }];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(link => <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/courses" aria-label="Search courses" className="hidden size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 sm:flex"><Search size={18}/></Link>
          <Link href="/login" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 sm:inline-flex">Log in</Link>
          <Link href="/register" className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700">Get started</Link>
          <button aria-label="Open menu" className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-600 md:hidden"><Menu size={19}/></button>
        </div>
      </div>
    </header>
  );
}