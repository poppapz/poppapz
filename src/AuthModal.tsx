import { useState, type CSSProperties } from 'react';
import { AlertTriangle, ArrowRight, BadgeCheck, Check, LockKeyhole, ShieldCheck, X } from 'lucide-react';
import { L, type Lang, type Loc } from './i18n';
import { GRADE_LEVELS, checkRegistrationDuplicates, createAccount, loginSingleSession, type GradeLevel } from './auth';

function BrandMark({ size }: { size?: number }) {
  return (
    <span className="brand-mark brand-mark--img" style={size ? { width: size, height: size } : undefined}>
      <img src="/images/arthur-logo.png" alt="Arthur TUTOR logo" />
    </span>
  );
}

interface AuthModalProps {
  mode: 'login' | 'signup';
  lang: Lang;
  onClose: () => void;
  onSwitch: () => void;
  onSuccess: () => void;
}

interface FormState {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  nickname: string;
  gradeLevel: GradeLevel | '';
  studentPhone: string;
  parentPhone: string;
  school: string;
}

const initialForm: FormState = {
  email: '',
  password: '',
  confirmPassword: '',
  firstName: '',
  lastName: '',
  nickname: '',
  gradeLevel: '',
  studentPhone: '',
  parentPhone: '',
  school: '',
};

const DUPLICATE_MESSAGE =
  'ข้อมูลผู้เรียน อีเมล หรือเบอร์โทรศัพท์นี้ถูกใช้ลงทะเบียนแล้ว (จำกัดสิทธิ์ 1 คน ต่อ 1 บัญชี) กรุณาเข้าสู่ระบบ';

export function AuthModal({ mode, lang, onClose, onSwitch, onSuccess }: AuthModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    set(field, event.target.value);

  const handleSubmit = async () => {
    setError('');
    if (mode === 'login') {
      if (!form.email.trim() || !form.password) {
        setError(lang === 'th' ? 'กรุณากรอกอีเมลและรหัสผ่าน' : 'Please enter your email and password');
        return;
      }
      setLoading(true);
      try {
        await loginSingleSession(form.email.trim(), form.password);
        onSuccess();
      } catch (authError) {
        setError(
          authError instanceof Error && authError.message.includes('Invalid login')
            ? L({ th: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง', en: 'Invalid email or password' }, lang)
            : L({ th: 'ไม่สามารถเข้าสู่ระบบได้ กรุณาลองอีกครั้ง', en: 'Could not sign in, please try again' }, lang),
        );
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!form.email.trim() || !form.password || !form.firstName.trim() || !form.lastName.trim()
      || !form.gradeLevel || !form.studentPhone.trim()) {
      setError(L({ th: 'กรุณากรอกข้อมูลที่มีเครื่องหมาย * ให้ครบถ้วน', en: 'Please fill in all required (*) fields' }, lang));
      return;
    }
    if (form.password.length < 6) {
      setError(L({ th: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', en: 'Password must be at least 6 characters' }, lang));
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError(L({ th: 'รหัสผ่านทั้งสองช่องไม่ตรงกัน', en: 'Passwords do not match' }, lang));
      return;
    }

    setLoading(true);
    try {
      const duplicates = await checkRegistrationDuplicates(
        form.email.trim(), form.studentPhone.trim(), form.firstName.trim(), form.lastName.trim(),
      );
      if (duplicates.emailTaken || duplicates.phoneTaken || duplicates.nameTaken) {
        setError(DUPLICATE_MESSAGE);
        setLoading(false);
        return;
      }
      const result = await createAccount(
        {
          email: form.email.trim(),
          first_name: form.firstName.trim(),
          last_name: form.lastName.trim(),
          nickname: form.nickname.trim() || null,
          grade_level: form.gradeLevel,
          student_phone: form.studentPhone.trim(),
          parent_phone: form.parentPhone.trim() || null,
          school: form.school.trim() || null,
        },
        form.password,
      );
      if (result.needsLogin) {
        setError(DUPLICATE_MESSAGE);
        setLoading(false);
        return;
      }
      setSuccess(true);
      setLoading(false);
      window.setTimeout(onSuccess, 1600);
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : '';
      if (message.includes('User already registered') || message.includes('already been registered')
        || message.includes('duplicate key') || message.includes('23505')) {
        setError(DUPLICATE_MESSAGE);
      } else {
        setError(L({ th: 'เกิดข้อผิดพลาด กรุณาลองอีกครั้ง', en: 'Something went wrong, please try again' }, lang));
      }
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="auth-modal auth-modal--page" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button>
        <div className="auth-side">
          <BrandMark size={46} />
          <span className="section-kicker">ARTHUR TUTOR</span>
          <h3>{L({ th: 'ทุกความฝัน\nเริ่มจากก้าวแรก', en: 'Every dream\nbegins with step one' }, lang)}</h3>
          <p>{L({ th: 'เข้ามาเรียนรู้ ทดลอง และเติบโตไปพร้อมกัน', en: 'Come learn, experiment and grow together' }, lang)}</p>
          <div className="auth-stars">✦ &nbsp; ✦ &nbsp; ✦</div>
        </div>

        <div className="auth-form auth-form--page">
          {success ? (
            <div className="auth-success">
              <div className="auth-success-icon"><BadgeCheck size={40} /></div>
              <h2>{L({ th: 'ลงทะเบียนสำเร็จ!', en: 'Registration complete!' }, lang)}</h2>
              <p>{L({ th: 'ยินดีต้อนรับเข้าสู่จักรวาลการเรียนรู้ของ Arthur TUTOR กำลังพาไปห้องเรียนของคุณ…', en: 'Welcome to your Arthur TUTOR learning universe. Taking you to your classroom…' }, lang)}</p>
            </div>
          ) : (
            <>
              <div className="auth-page-head">
                <h2>{mode === 'signup' ? L({ th: 'ลงทะเบียนสมัครสมาชิก', en: 'Create your account' }, lang) : L({ th: 'เข้าสู่ระบบ', en: 'Log in' }, lang)}</h2>
                <p className="auth-switch-inline">
                  <span>{mode === 'signup' ? L({ th: 'เคยลงทะเบียนแล้ว?', en: 'Already registered?' }, lang) : L({ th: 'ยังไม่มีบัญชี?', en: "Don't have an account?" }, lang)}</span>
                  <button onClick={onSwitch}>{mode === 'signup' ? L({ th: 'เข้าสู่ระบบ', en: 'Log in' }, lang) : L({ th: 'ลงทะเบียน', en: 'Sign up' }, lang)}</button>
                </p>
              </div>

              {mode === 'signup' && (
                <div className="auth-rule-badge">
                  <ShieldCheck size={15} />
                  {L({ th: 'สงวนสิทธิ์ 1 ผู้เรียน ต่อ 1 บัญชีเท่านั้น (ระบบตรวจสอบข้อมูลซ้ำและแสดง Watermark ผู้เรียนขณะรับชม)', en: '1 learner per account only (duplicates are checked and a watermark identifies the viewer while streaming)' }, lang)}
                </div>
              )}

              {error && <div className="auth-error" role="alert"><AlertTriangle size={16} /> {error}</div>}

              {mode === 'login' ? (
                <>
                  <label className="auth-field">
                    <span>{L({ th: 'อีเมล', en: 'Email' }, lang)}</span>
                    <input type="email" value={form.email} onChange={update('email')} placeholder="name@email.com" autoComplete="email" />
                  </label>
                  <label className="auth-field">
                    <span>{L({ th: 'รหัสผ่าน', en: 'Password' }, lang)}</span>
                    <input type="password" value={form.password} onChange={update('password')} placeholder="••••••••" autoComplete="current-password" />
                  </label>
                  <p className="device-note"><LockKeyhole size={14} /> {L({ th: '1 บัญชี ใช้งานได้ครั้งละ 1 อุปกรณ์ เข้าสู่ระบบใหม่จะยกเลิกเซสชันเดิมอัตโนมัติ', en: '1 account works on 1 device at a time — a new login ends the old session automatically' }, lang)}</p>
                </>
              ) : (
                <>
                  <div className="auth-section-title">{L({ th: 'ข้อมูลบัญชี', en: 'Account details' }, lang)}</div>
                  <label className="auth-field">
                    <span>{L({ th: 'อีเมล *', en: 'Email *' }, lang)}</span>
                    <input type="email" value={form.email} onChange={update('email')} placeholder="name@email.com" autoComplete="email" />
                  </label>
                  <div className="auth-row">
                    <label className="auth-field">
                      <span>{L({ th: 'รหัสผ่าน *', en: 'Password *' }, lang)}</span>
                      <input type="password" value={form.password} onChange={update('password')} placeholder={L({ th: 'ตั้งรหัสผ่าน', en: 'Set a password' }, lang)} autoComplete="new-password" />
                    </label>
                    <label className="auth-field">
                      <span>{L({ th: 'ยืนยันรหัสผ่าน *', en: 'Confirm password *' }, lang)}</span>
                      <input type="password" value={form.confirmPassword} onChange={update('confirmPassword')} placeholder={L({ th: 'ยืนยันรหัสผ่าน', en: 'Confirm password' }, lang)} autoComplete="new-password" />
                    </label>
                  </div>

                  <div className="auth-section-title">{L({ th: 'ข้อมูลนักเรียน', en: 'Student details' }, lang)}</div>
                  <div className="auth-row">
                    <label className="auth-field">
                      <span>{L({ th: 'ชื่อ (ภาษาไทย) *', en: 'First name (Thai) *' }, lang)}</span>
                      <input type="text" value={form.firstName} onChange={update('firstName')} placeholder={L({ th: 'ชื่อจริง', en: 'First name' }, lang)} />
                    </label>
                    <label className="auth-field">
                      <span>{L({ th: 'นามสกุล (ภาษาไทย) *', en: 'Last name (Thai) *' }, lang)}</span>
                      <input type="text" value={form.lastName} onChange={update('lastName')} placeholder={L({ th: 'นามสกุลจริง', en: 'Last name' }, lang)} />
                    </label>
                  </div>
                  <div className="auth-row">
                    <label className="auth-field">
                      <span>{L({ th: 'ชื่อเล่น', en: 'Nickname' }, lang)}</span>
                      <input type="text" value={form.nickname} onChange={update('nickname')} placeholder={L({ th: 'ชื่อเล่น', en: 'Nickname' }, lang)} />
                    </label>
                    <label className="auth-field">
                      <span>{L({ th: 'ระดับชั้น *', en: 'Grade level *' }, lang)}</span>
                      <select className="auth-select" value={form.gradeLevel} onChange={update('gradeLevel')}>
                        <option value="" disabled>{L({ th: 'เลือกระดับชั้น', en: 'Select grade' }, lang)}</option>
                        {GRADE_LEVELS.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
                      </select>
                    </label>
                  </div>
                  <div className="auth-row">
                    <label className="auth-field">
                      <span>{L({ th: 'เบอร์ติดต่อนักเรียน *', en: 'Student phone *' }, lang)}</span>
                      <input type="tel" value={form.studentPhone} onChange={update('studentPhone')} placeholder="08x-xxx-xxxx" inputMode="tel" />
                    </label>
                    <label className="auth-field">
                      <span>{L({ th: 'เบอร์โทรผู้ปกครอง', en: 'Parent phone' }, lang)}</span>
                      <input type="tel" value={form.parentPhone} onChange={update('parentPhone')} placeholder="08x-xxx-xxxx" inputMode="tel" />
                    </label>
                  </div>

                  <div className="auth-section-title">{L({ th: 'สถานศึกษา', en: 'School' }, lang)}</div>
                  <label className="auth-field">
                    <span>{L({ th: 'โรงเรียน', en: 'School' }, lang)}</span>
                    <input type="text" value={form.school} onChange={update('school')} placeholder={L({ th: 'ชื่อโรงเรียน', en: 'School name' }, lang)} />
                  </label>
                </>
              )}

              <button className="auth-submit" onClick={handleSubmit} disabled={loading} style={{ '--delay': '0ms' } as CSSProperties}>
                {loading
                  ? L({ th: 'กำลังดำเนินการ…', en: 'Processing…' }, lang)
                  : mode === 'signup'
                    ? <>{L({ th: 'ลงทะเบียน', en: 'Register' }, lang)} <ArrowRight size={18} /></>
                    : <>{L({ th: 'เข้าสู่ระบบ', en: 'Log in' }, lang)} <ArrowRight size={18} /></>}
              </button>
              {mode === 'signup' && (
                <small className="secure-note"><Check size={13} /> {L({ th: 'ข้อมูลของนักเรียนจะถูกเก็บเป็นความลับและใช้เพื่อการเรียนรู้เท่านั้น', en: 'Student data stays private and is used for learning only' }, lang)}</small>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
