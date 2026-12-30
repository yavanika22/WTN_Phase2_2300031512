-- Run AFTER database.sql in Supabase SQL Editor.
-- Course ownership was matched by display name, which any user can change.
-- This switches ownership to the instructor's user id.
ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS instructor_id UUID
  REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid();

CREATE OR REPLACE FUNCTION public.owns_course(cid UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles p, public.courses c
    WHERE p.id = auth.uid() AND c.id = cid
      AND (p.role = 'admin' OR (p.role = 'instructor' AND c.instructor_id = p.id))
  );
$$;

DROP POLICY IF EXISTS "Instructors can view their own courses" ON public.courses;
CREATE POLICY "Instructors can view their own courses" ON public.courses
  FOR SELECT TO authenticated USING (instructor_id = auth.uid() OR public.owns_course(id));

DROP POLICY IF EXISTS "Instructors can create courses" ON public.courses;
CREATE POLICY "Instructors can create courses" ON public.courses
  FOR INSERT TO authenticated WITH CHECK (
    instructor_id = auth.uid() AND EXISTS (SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('instructor','admin')));

DROP POLICY IF EXISTS "Instructors can update courses" ON public.courses;
CREATE POLICY "Instructors can update courses" ON public.courses
  FOR UPDATE TO authenticated USING (public.owns_course(id)) WITH CHECK (public.owns_course(id));

DROP POLICY IF EXISTS "Instructors can delete courses" ON public.courses;
CREATE POLICY "Instructors can delete courses" ON public.courses
  FOR DELETE TO authenticated USING (public.owns_course(id));
GRANT UPDATE, DELETE ON public.courses TO authenticated;

DROP POLICY IF EXISTS "Instructors manage their course sections" ON public.sections;
CREATE POLICY "Instructors manage their course sections" ON public.sections
  FOR ALL TO authenticated USING (public.owns_course(course_id)) WITH CHECK (public.owns_course(course_id));

DROP POLICY IF EXISTS "Instructors manage their course lessons" ON public.lessons;
CREATE POLICY "Instructors manage their course lessons" ON public.lessons
  FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.sections s WHERE s.id = section_id AND public.owns_course(s.course_id)))
  WITH CHECK (EXISTS (SELECT 1 FROM public.sections s WHERE s.id = section_id AND public.owns_course(s.course_id)));

DROP POLICY IF EXISTS "Students can enroll themselves" ON public.enrollments;
CREATE POLICY "Students can enroll themselves" ON public.enrollments
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = student_id
    AND EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.is_published));

INSERT INTO public.courses (title, category, level, duration_weeks, lessons_count, instructor_name) VALUES
 ('UI/UX Design Fundamentals','Design','Beginner',8,24,'Olivia Rhye'),
 ('Data Science with Python','Development','Intermediate',10,32,'Michael Foster'),
 ('Digital Marketing Strategy','Business','Beginner',6,18,'Lana Steiner'),
 ('Product Management Essentials','Business','Intermediate',7,21,'Phoenix Baker'),
 ('Modern Web Development','Development','Advanced',12,40,'Demi Wilkinson'),
 ('Creative Brand Identity','Design','Beginner',5,16,'Candice Wu')
ON CONFLICT (title) DO NOTHING;
