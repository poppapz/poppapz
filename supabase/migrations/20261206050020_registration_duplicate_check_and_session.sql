/*
# Duplicate-check helper and single-session enforcement

1. New Functions
- `public.check_registration_duplicates(p_email text, p_student_phone text, p_first_name text, p_last_name text)`
  Returns a table (email_taken, phone_taken, name_taken). SECURITY DEFINER so a
  prospective (still-anonymous) visitor can check whether the email, student
  phone, or Thai first+last name is already registered before submitting.
  Reads only boolean flags — exposes no personal data.
  EXECUTE granted to `authenticated` and `anon` (pre-signup check runs while
  the visitor is still anonymous); revoked from PUBLIC.

2. Security / Notes
- No new tables. No policy changes.
- Single-session enforcement is handled by the client calling
  `auth.admin.signOut(scopes: 'others')`-equivalent: after a successful
  password sign-in, the frontend revokes other sessions via the
  `deleteSession` flow of supabase-js (`signOut({ scope: 'others' })`),
  which kills every session of that user except the current one.
- `updated_at` touch trigger keeps profile timestamps accurate.
*/

CREATE OR REPLACE FUNCTION public.check_registration_duplicates(
  p_email text,
  p_student_phone text,
  p_first_name text,
  p_last_name text
)
RETURNS TABLE (email_taken boolean, phone_taken boolean, name_taken boolean)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    EXISTS (SELECT 1 FROM public.profiles WHERE lower(email) = lower(p_email)),
    EXISTS (SELECT 1 FROM public.profiles WHERE student_phone = p_student_phone),
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE lower(first_name) = lower(p_first_name)
        AND lower(last_name) = lower(p_last_name)
    );
$$;

REVOKE EXECUTE ON FUNCTION public.check_registration_duplicates(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_registration_duplicates(text, text, text, text) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_touch_updated_at ON public.profiles;
CREATE TRIGGER profiles_touch_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
