import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type GradeLevel =
  | 'ป.4' | 'ป.5' | 'ป.6'
  | 'ม.1' | 'ม.2' | 'ม.3'
  | 'ม.4' | 'ม.5' | 'ม.6';

export const GRADE_LEVELS: GradeLevel[] = ['ป.4', 'ป.5', 'ป.6', 'ม.1', 'ม.2', 'ม.3', 'ม.4', 'ม.5', 'ม.6'];

export interface StudentProfile {
  email: string;
  first_name: string;
  last_name: string;
  nickname: string | null;
  grade_level: GradeLevel;
  student_phone: string;
  parent_phone: string | null;
  school: string | null;
}

export type DuplicateCheckResult = {
  emailTaken: boolean;
  phoneTaken: boolean;
  nameTaken: boolean;
};

export async function checkRegistrationDuplicates(
  email: string,
  studentPhone: string,
  firstName: string,
  lastName: string,
): Promise<DuplicateCheckResult> {
  const { data, error } = await supabase.rpc('check_registration_duplicates', {
    p_email: email,
    p_student_phone: studentPhone,
    p_first_name: firstName,
    p_last_name: lastName,
  });
  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  return {
    emailTaken: Boolean(row?.email_taken),
    phoneTaken: Boolean(row?.phone_taken),
    nameTaken: Boolean(row?.name_taken),
  };
}

export async function createAccount(profile: StudentProfile, password: string): Promise<{ needsLogin: boolean }> {
  const { data, error } = await supabase.auth.signUp({
    email: profile.email,
    password,
    options: {
      data: {
        first_name: profile.first_name,
        last_name: profile.last_name,
        nickname: profile.nickname,
        grade_level: profile.grade_level,
        student_phone: profile.student_phone,
        parent_phone: profile.parent_phone,
        school: profile.school,
      },
    },
  });
  if (error) throw error;

  if (data.session) {
    // Email confirmation is off: the user is signed in immediately. Insert the profile row now.
    const { error: insertError } = await supabase.from('profiles').insert({
      email: profile.email,
      first_name: profile.first_name,
      last_name: profile.last_name,
      nickname: profile.nickname,
      grade_level: profile.grade_level,
      student_phone: profile.student_phone,
      parent_phone: profile.parent_phone,
      school: profile.school,
    });
    if (insertError) throw insertError;
    return { needsLogin: false };
  }
  // A user with this email exists but the session is null — treated as duplicate.
  return { needsLogin: true };
}

export async function loginSingleSession(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  // 1 account = 1 device: revoke every other session of this user.
  await supabase.auth.signOut({ scope: 'others' });
}
