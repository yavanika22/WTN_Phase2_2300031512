"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase";

const msg = (path: string, text: string) => `${path}?message=${encodeURIComponent(text)}`;

export async function login(form: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email")), password: String(form.get("password")),
  });
  if (error) redirect(msg("/login", error.message));
  redirect("/student");
}

export async function register(form: FormData) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: String(form.get("email")), password: String(form.get("password")),
    options: { data: { full_name: String(form.get("full_name")) } },
  });
  if (error) redirect(msg("/register", error.message));
  if (!data.session) redirect(msg("/login", "Check your email to confirm your account, then log in."));
  redirect("/student");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function enroll(form: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(msg("/login", "Log in to enroll."));
  const { error } = await supabase.from("enrollments")
    .insert({ student_id: user.id, course_id: String(form.get("course_id")) });
  if (error && error.code !== "23505") redirect(msg("/courses", error.message));
  redirect("/student");
}
