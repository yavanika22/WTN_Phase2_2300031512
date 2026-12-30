import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";
import { createClient } from "@/lib/supabase";

export default async function StudentDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const [{ data: profile }, { data: rows }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).single(),
    supabase.from("enrollments").select("id, courses(title, instructor_name)").eq("student_id", user.id),
  ]);
  const name = profile?.full_name || user.email || "Student";
  const list = (rows ?? []) as unknown as { id: string; courses: { title: string; instructor_name: string } | null }[];

  return (
    <DashboardShell name={name}>
      <h1 className="text-3xl font-bold text-slate-950">Welcome, {name}</h1>
      <p className="mt-2 text-slate-500">Enrolled courses: {list.length}</p>
      <div className="mt-6 space-y-3">
        {list.map((e) => (
          <article key={e.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900">{e.courses?.title}</h2>
            <p className="text-sm text-slate-500">{e.courses?.instructor_name}</p>
          </article>
        ))}
      </div>
      <Link href="/courses" className="mt-6 inline-block text-sm font-bold text-indigo-600">Browse courses</Link>
    </DashboardShell>
  );
}
