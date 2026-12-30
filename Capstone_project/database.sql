-- EduLearn LMS backend database
-- Save this file as: backend/database.sql
-- Run it in Supabase Dashboard -> SQL Editor.
--
-- This script creates the backend tables, relationships, RLS policies,
-- permissions, and new-user profile trigger used by the current project.
-- It is designed to be re-run safely for the policy/table definitions.
--
-- IMPORTANT:
-- 1. Keep your Supabase URL and publishable key in .env.local.
-- 2. Never put the Supabase service-role key in frontend code.
-- 3. Instructor roles should be assigned only by a trusted project owner/admin.

-- ------------------------------------------------------------
-- 1. PROFILES
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'student'
    CHECK (role IN ('student', 'instructor', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (
  auth.uid() = id
  AND role = 'student'
);

GRANT SELECT, UPDATE ON public.profiles TO authenticated;

-- Create a profile automatically whenever a new Auth user registers.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    'student'
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- ------------------------------------------------------------
-- 2. COURSES
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL UNIQUE,
  description TEXT,
  category TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'Beginner',
  duration_weeks INTEGER DEFAULT 0,
  lessons_count INTEGER DEFAULT 0,
  instructor_name TEXT,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view published courses" ON public.courses;
CREATE POLICY "Anyone can view published courses"
ON public.courses
FOR SELECT
TO anon, authenticated
USING (is_published = TRUE);

DROP POLICY IF EXISTS "Instructors can view their own courses" ON public.courses;
CREATE POLICY "Instructors can view their own courses"
ON public.courses
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = auth.uid()
      AND (
        p.role = 'admin'
        OR (
          p.role = 'instructor'
          AND courses.instructor_name = COALESCE(
            NULLIF(auth.jwt() -> 'user_metadata' ->> 'full_name', ''),
            auth.jwt() ->> 'email',
            'Instructor'
          )
        )
      )
  )
);

DROP POLICY IF EXISTS "Instructors can create courses" ON public.courses;
CREATE POLICY "Instructors can create courses"
ON public.courses
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = auth.uid()
      AND p.role IN ('instructor', 'admin')
  )
  AND (
    EXISTS (
      SELECT 1
      FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
    OR instructor_name = COALESCE(
      NULLIF(auth.jwt() -> 'user_metadata' ->> 'full_name', ''),
      auth.jwt() ->> 'email',
      'Instructor'
    )
  )
);

GRANT SELECT ON public.courses TO anon, authenticated;
GRANT INSERT ON public.courses TO authenticated;

-- ------------------------------------------------------------
-- 3. ENROLLMENTS
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (student_id, course_id)
);

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students can view their enrollments" ON public.enrollments;
CREATE POLICY "Students can view their enrollments"
ON public.enrollments
FOR SELECT
TO authenticated
USING (auth.uid() = student_id);

DROP POLICY IF EXISTS "Students can enroll themselves" ON public.enrollments;
CREATE POLICY "Students can enroll themselves"
ON public.enrollments
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = student_id);

GRANT SELECT, INSERT ON public.enrollments TO authenticated;

-- ------------------------------------------------------------
-- 4. COURSE SECTIONS / CHAPTERS
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.sections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students can view enrolled course sections" ON public.sections;
CREATE POLICY "Students can view enrolled course sections"
ON public.sections
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.enrollments e
    WHERE e.course_id = sections.course_id
      AND e.student_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Instructors manage their course sections" ON public.sections;
CREATE POLICY "Instructors manage their course sections"
ON public.sections
FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.courses c
    JOIN public.profiles p ON p.id = auth.uid()
    WHERE c.id = sections.course_id
      AND (
        p.role = 'admin'
        OR (
          p.role = 'instructor'
          AND c.instructor_name = COALESCE(
            NULLIF(auth.jwt() -> 'user_metadata' ->> 'full_name', ''),
            auth.jwt() ->> 'email',
            'Instructor'
          )
        )
      )
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.courses c
    JOIN public.profiles p ON p.id = auth.uid()
    WHERE c.id = sections.course_id
      AND (
        p.role = 'admin'
        OR (
          p.role = 'instructor'
          AND c.instructor_name = COALESCE(
            NULLIF(auth.jwt() -> 'user_metadata' ->> 'full_name', ''),
            auth.jwt() ->> 'email',
            'Instructor'
          )
        )
      )
  )
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.sections TO authenticated;

-- ------------------------------------------------------------
-- 5. LESSONS
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id UUID NOT NULL REFERENCES public.sections(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  content TEXT,
  duration_minutes INTEGER DEFAULT 0,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students can view enrolled course lessons" ON public.lessons;
CREATE POLICY "Students can view enrolled course lessons"
ON public.lessons
FOR SELECT
TO authenticated
USING (
  is_published = TRUE
  AND EXISTS (
    SELECT 1
    FROM public.sections s
    JOIN public.enrollments e ON e.course_id = s.course_id
    WHERE s.id = lessons.section_id
      AND e.student_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Instructors manage their course lessons" ON public.lessons;
CREATE POLICY "Instructors manage their course lessons"
ON public.lessons
FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.sections s
    JOIN public.courses c ON c.id = s.course_id
    JOIN public.profiles p ON p.id = auth.uid()
    WHERE s.id = lessons.section_id
      AND (
        p.role = 'admin'
        OR (
          p.role = 'instructor'
          AND c.instructor_name = COALESCE(
            NULLIF(auth.jwt() -> 'user_metadata' ->> 'full_name', ''),
            auth.jwt() ->> 'email',
            'Instructor'
          )
        )
      )
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.sections s
    JOIN public.courses c ON c.id = s.course_id
    JOIN public.profiles p ON p.id = auth.uid()
    WHERE s.id = lessons.section_id
      AND (
        p.role = 'admin'
        OR (
          p.role = 'instructor'
          AND c.instructor_name = COALESCE(
            NULLIF(auth.jwt() -> 'user_metadata' ->> 'full_name', ''),
            auth.jwt() ->> 'email',
            'Instructor'
          )
        )
      )
  )
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.lessons TO authenticated;

-- ------------------------------------------------------------
-- 6. LESSON PROGRESS
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  UNIQUE (student_id, lesson_id)
);

ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students can view own lesson progress" ON public.lesson_progress;
CREATE POLICY "Students can view own lesson progress"
ON public.lesson_progress
FOR SELECT
TO authenticated
USING (student_id = auth.uid());

DROP POLICY IF EXISTS "Students can add own lesson progress" ON public.lesson_progress;
CREATE POLICY "Students can add own lesson progress"
ON public.lesson_progress
FOR INSERT
TO authenticated
WITH CHECK (student_id = auth.uid());

DROP POLICY IF EXISTS "Students can update own lesson progress" ON public.lesson_progress;
CREATE POLICY "Students can update own lesson progress"
ON public.lesson_progress
FOR UPDATE
TO authenticated
USING (student_id = auth.uid())
WITH CHECK (student_id = auth.uid());

GRANT SELECT, INSERT, UPDATE ON public.lesson_progress TO authenticated;

-- ------------------------------------------------------------
-- 7. OPTIONAL: ASSIGN INSTRUCTOR ROLE TO A TEST ACCOUNT
-- ------------------------------------------------------------
-- Run this separately only if you need to change a specific test account.
-- Replace the email with the exact Auth user email.
--
-- UPDATE public.profiles
-- SET role = 'instructor'
-- WHERE id = (
--   SELECT id FROM auth.users
--   WHERE email = 'your-test-account@example.com'
-- );
--
-- Verify:
-- SELECT u.email, p.role
-- FROM auth.users u
-- JOIN public.profiles p ON p.id = u.id;

-- End of EduLearn LMS current backend schema.
