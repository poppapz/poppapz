/*
# Create student profiles table with 1-person-1-account enforcement

1. New Tables
- `public.profiles` — one row per registered student account:
  - `id` (uuid, primary key, references auth.users — same id as the login account)
  - `email` (text, not null, UNIQUE — one email can only register once)
  - `first_name` (text, not null) — student's real Thai first name
  - `last_name` (text, not null) — student's real Thai last name
  - `nickname` (text, nullable) — student's nickname
  - `grade_level` (text, not null) — selected grade (ป.4 … ม.6)
  - `student_phone` (text, not null, UNIQUE — one student phone can only register once)
  - `parent_phone` (text, nullable) — parent/guardian contact number
  - `school` (text, nullable) — school name
  - `created_at` / `updated_at` (timestamps)
- Unique index `profiles_full_name_unique` on (first_name, last_name) — the same
  real Thai name pair cannot register twice.

2. Security
- Enable Row Level Security on `profiles`.
- Grant SELECT, INSERT, UPDATE to `authenticated` only (app requires sign-in).
- Policies scoped `TO authenticated` with ownership checks (auth.uid() = id):
  - SELECT own profile only.
  - INSERT own profile only (WITH CHECK auth.uid() = id).
  - UPDATE own profile only.
- No DELETE policy: accounts cannot delete their profile from the client.

3. Notes
- Email uniqueness is ALSO enforced by Supabase Auth itself (auth.users).
- The three unique rules together implement the "1 person = 1 account" limit:
  duplicate email, duplicate student phone, or duplicate Thai first+last name
  is rejected at the database level.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  nickname text,
  grade_level text NOT NULL,
  student_phone text NOT NULL UNIQUE,
  parent_phone text,
  school text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS profiles_full_name_unique
  ON public.profiles (lower(first_name), lower(last_name));

CREATE INDEX IF NOT EXISTS profiles_student_phone_idx ON public.profiles (student_phone);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;

DROP POLICY IF EXISTS "select_own_profile" ON public.profiles;
CREATE POLICY "select_own_profile"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON public.profiles;
CREATE POLICY "insert_own_profile"
ON public.profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON public.profiles;
CREATE POLICY "update_own_profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);
