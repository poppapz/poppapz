import { useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, BadgeCheck, Check, LockKeyhole, ShieldCheck, X } from 'lucide-react';
import { L, type Lang } from './i18n';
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

type FieldKey = 'email' | 'password' | 'confirmPassword' | 'firstName' | 'lastName' | 'nickname' | 'gradeLevel' | 'studentPhone' | 'parentPhone' | 'school';

type FieldErrors = Partial<Record<FieldKey, string>>;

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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Thai mobile numbers: 08X/09X/06X with optional dashes/spaces, 10 digits total
const PHONE_PATTERN = /^0[689]\d{2}[\s-]?\d{3}[\s-]?\d{4}$/;

function validateSignup(form: FormState, lang: Lang): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.email.trim()) errors.email = L({ th: 'กรุณากรอกอีเมล', en: 'Please enter your email' }, lang);
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = L({ th: 'รูปแบบอีเมลไม่ถูกต้อง ตัวอย่าง: name@email.com', en: 'Invalid email format, e.g. name@email.com' }, lang);

  if (!form.password) errors.password = L({ th: 'กรุณาตั้งรหัสผ่าน', en: 'Please set a password' }, lang);
  else if (form.password.length < 6) errors.password = L({ th: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร', en: 'Password must be at least 6 characters' }, lang);

  if (!form.confirmPassword) errors.confirmPassword = L({ th: 'กรุณายืนยันรหัสผ่าน', en: 'Please confirm your password' }, lang);
  else if (form.password !== form.confirmPassword) errors.confirmPassword = L({ th: 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน', en: 'Password and confirmation do not match' }, lang);

  if (!form.firstName.trim()) errors.firstName = L({ th: 'กรุณากรอกชื่อ (ภาษาไทย)', en: 'Please enter the first name (Thai)' }, lang);
  if (!form.lastName.trim()) errors.lastName = L({ th: 'กรุณากรอกนามสกุล (ภาษาไทย)', en: 'Please enter the last name (Thai)' }, lang);
  if (!form.gradeLevel) errors.gradeLevel = L({ th: 'กรุณาเลือกระดับชั้น', en: 'Please select a grade level' }, lang);

  if (!form.studentPhone.trim()) errors.studentPhone = L({ th: 'กรุณากรอกเบอร์ติดต่อนักเรียน', en: 'Please enter the student phone number' }, lang);
  else if (!PHONE_PATTERN.test(form.studentPhone.trim())) errors.studentPhone = L({ th: 'รูปแบบเบอร์โทรไม่ถูกต้อง ตัวอย่าง: 081-234-5678', en: 'Invalid phone format, e.g. 081-234-5678' }, lang);

  if (form.parentPhone.trim() && !PHONE_PATTERN.test(form.parentPhone.trim())) errors.parentPhone = L({ th: 'รูปแบบเบอร์โทรผู้ปกครองไม่ถูกต้อง ตัวอย่าง: 081-234-5678', en: 'Invalid parent phone format, e.g. 081-234-5678' }, lang);

  return errors;
}

// Translates backend/database failures into clear plain-Thai reasons
function translateBackendError(error: unknown): { summary: string; fields: FieldErrors } {
  const message = error instanceof Error ? error.message : String(error);
  const lower = message.toLowerCase();

  if (lower.includes('weak_password') || lower.includes('pwned')) {
    return {
      summary: 'รหัสผ่านนี้ง่ายต่อการถูกคาดเดา (พบว่าเคยถูกใช้หรือถูกแฮ็กมาก่อน) กรุณาตั้งรหัสผ่านที่คาดเดายากขึ้น เช่น เพิ่มตัวเลข ตัวพิมพ์ใหญ่ หรืออักขระพิเศษ',
      fields: { password: 'รหัสผ่านง่ายต่อการคาดเดา กรุณาเปลี่ยนเป็นรหัสผ่านที่คาดเดายากขึ้น' },
    };
  }
  if (lower.includes('user already registered') || lower.includes('already been registered')) {
    return { summary: DUPLICATE_MESSAGE, fields: { email: 'อีเมลนี้ถูกใช้ลงทะเบียนแล้ว' } };
  }
  if (lower.includes('duplicate key') || lower.includes('23505')) {
    if (lower.includes('student_phone')) return { summary: DUPLICATE_MESSAGE, fields: { studentPhone: 'เบอร์ติดต่อนักเรียนนี้ถูกใช้ลงทะเบียนแล้ว' } };
    if (lower.includes('first_name') || lower.includes('profiles_full_name')) return { summary: DUPLICATE_MESSAGE, fields: { firstName: 'ชื่อ-นามสกุลนี้ถูกใช้ลงทะเบียนแล้ว', lastName: 'ชื่อ-นามสกุลนี้ถูกใช้ลงทะเบียนแล้ว' } };
    if (lower.includes('email')) return { summary: DUPLICATE_MESSAGE, fields: { email: 'อีเมลนี้ถูกใช้ลงทะเบียนแล้ว' } };
    return { summary: DUPLICATE_MESSAGE, fields: {} };
  }
  if (lower.includes('fetch') || lower.includes('network') || lower.includes('failed to fetch') || lower.includes('timeout') || lower.includes('connection')) {
    return {
      summary: 'ไม่สามารถเชื่อมต่อระบบฐานข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองอีกครั้ง หากยังไม่ได้ อาจยังไม่ได้เชื่อมต่อฐานข้อมูลของเว็บไซต์',
      fields: {},
    };
  }
  if (lower.includes('42501') || lower.includes('permission denied') || lower.includes('row-level security')) {
    return {
      summary: 'ระบบปฏิเสธการบันทึกข้อมูล (สิทธิ์การเข้าถึงฐานข้อมูลไม่ถูกต้อง) กรุณาแจ้งทีมผู้ดูแลเว็บไซต์',
      fields: {},
    };
  }
  return {
    summary: `เกิดข้อผิดพลาดจากระบบ: ${message || 'ไม่ทราบสาเหตุ'} กรุณาลองอีกครั้ง หรือแจ้งทีมผู้ดูแล`,
    fields: {},
  };
}

export function AuthModal({ mode, lang, onClose, onSwitch, onSuccess }: AuthModalProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [summary, setSummary] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const fieldRefs = useRef<Partial<Record<FieldKey, HTMLDivElement | null>>>({});
  const summaryRef = useRef<HTMLDivElement | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!current[key as FieldKey]) return current;
      const next = { ...current };
      delete next[key as FieldKey];
      return next;
    });
  };

  const update = (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    set(field, event.target.value);

  const focusField = (key: FieldKey) => {
    window.setTimeout(() => {
      const element = fieldRefs.current[key];
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const showErrors = (errors: FieldErrors, summaryText: string) => {
    setFieldErrors(errors);
    setSummary(summaryText);
    const order: FieldKey[] = ['email', 'password', 'confirmPassword', 'firstName', 'lastName', 'gradeLevel', 'studentPhone', 'parentPhone', 'school'];
    const firstBad = order.find((key) => errors[key]);
    if (firstBad) focusField(firstBad);
    else window.setTimeout(() => summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  };

  const handleSubmit = async () => {
    setSummary('');
    setFieldErrors({});

    if (mode === 'login') {
      const errors: FieldErrors = {};
      if (!form.email.trim()) errors.email = L({ th: 'กรุณากรอกอีเมล', en: 'Please enter your email' }, lang);
      else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = L({ th: 'รูปแบบอีเมลไม่ถูกต้อง ตัวอย่าง: name@email.com', en: 'Invalid email format, e.g. name@email.com' }, lang);
      if (!form.password) errors.password = L({ th: 'กรุณากรอกรหัสผ่าน', en: 'Please enter your password' }, lang);
      if (Object.keys(errors).length) {
        showErrors(errors, L({ th: 'กรุณากรอกข้อมูลให้ถูกต้องตามที่แจ้งด้านล่าง', en: 'Please correct the fields flagged below' }, lang));
        return;
      }
      setLoading(true);
      try {
        await loginSingleSession(form.email.trim(), form.password);
        onSuccess();
      } catch (authError) {
        const message = authError instanceof Error ? authError.message : '';
        if (message.includes('Invalid login')) showErrors({}, L({ th: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองอีกครั้ง', en: 'Invalid email or password, please try again' }, lang));
        else if (message.includes('Email not confirmed')) showErrors({}, L({ th: 'กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ', en: 'Please confirm your email first' }, lang));
        else showErrors({}, L({ th: 'ไม่สามารถเชื่อมต่อระบบได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง', en: 'Could not reach the system. Check your connection and try again' }, lang));
      } finally {
        setLoading(false);
      }
      return;
    }

    const validationErrors = validateSignup(form, lang);
    if (Object.keys(validationErrors).length) {
      showErrors(validationErrors, L({ th: 'กรุณาแก้ไขข้อมูลตามที่แจ้งเป็นสีแดงใต้ช่องกรอก', en: 'Please fix the fields flagged in red below' }, lang));
      return;
    }

    setLoading(true);
    try {
      const duplicates = await checkRegistrationDuplicates(
        form.email.trim(), form.studentPhone.trim(), form.firstName.trim(), form.lastName.trim(),
      );
      const duplicateErrors: FieldErrors = {};
      if (duplicates.emailTaken) duplicateErrors.email = 'อีเมลนี้ถูกใช้ลงทะเบียนแล้ว';
      if (duplicates.phoneTaken) duplicateErrors.studentPhone = 'เบอร์ติดต่อนักเรียนนี้ถูกใช้ลงทะเบียนแล้ว';
      if (duplicates.nameTaken) {
        duplicateErrors.firstName = 'ชื่อ-นามสกุลนี้ถูกใช้ลงทะเบียนแล้ว';
        duplicateErrors.lastName = 'ชื่อ-นามสกุลนี้ถูกใช้ลงทะเบียนแล้ว';
      }
      if (duplicates.emailTaken || duplicates.phoneTaken || duplicates.nameTaken) {
        showErrors(duplicateErrors, DUPLICATE_MESSAGE);
        setLoading(false);
        return;
      }

      const result = await createAccount(
        {
          email: form.email.trim(),
          first_name: form.firstName.trim(),
          last_name: form.lastName.trim(),
          nickname: form.nickname.trim() || null,
          grade_level: form.gradeLevel as GradeLevel,
          student_phone: form.studentPhone.trim(),
          parent_phone: form.parentPhone.trim() || null,
          school: form.school.trim() || null,
        },
        form.password,
      );
      if (result.needsLogin) {
        showErrors({ email: 'อีเมลนี้ถูกใช้ลงทะเบียนแล้ว' }, DUPLICATE_MESSAGE);
        setLoading(false);
        return;
      }
      setSuccess(true);
      setLoading(false);
      window.setTimeout(onSuccess, 1600);
    } catch (submitError) {
      const { summary: summaryText, fields } = translateBackendError(submitError);
      showErrors(fields, summaryText);
      setLoading(false);
    }
  };

  const fieldError = (key: FieldKey) => fieldErrors[key] && (
    <small className="auth-field-error" role="alert"><AlertTriangle size={12} /> {fieldErrors[key]}</small>
  );
  const flag = (key: FieldKey) => (fieldErrors[key] ? 'auth-invalid' : '');

  const renderField = (key: FieldKey, label: string, input: React.ReactNode) => (
    <label className="auth-field">
      <span>{label}</span>
      <div className="auth-field-wrap" ref={(element) => { fieldRefs.current[key] = element; }}>
        {input}
        {fieldError(key)}
      </div>
    </label>
  );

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

              {summary && (
                <div className="auth-error" role="alert" ref={summaryRef}>
                  <AlertTriangle size={16} />
                  <div>{summary}</div>
                </div>
              )}

              {mode === 'login' ? (
                <>
                  {renderField('email', L({ th: 'อีเมล', en: 'Email' }, lang),
                    <input type="email" className={flag('email')} value={form.email} onChange={update('email')} placeholder="name@email.com" autoComplete="email" />)}
                  {renderField('password', L({ th: 'รหัสผ่าน', en: 'Password' }, lang),
                    <input type="password" className={flag('password')} value={form.password} onChange={update('password')} placeholder="••••••••" autoComplete="current-password" />)}
                  <p className="device-note"><LockKeyhole size={14} /> {L({ th: '1 บัญชี ใช้งานได้ครั้งละ 1 อุปกรณ์ เข้าสู่ระบบใหม่จะยกเลิกเซสชันเดิมอัตโนมัติ', en: '1 account works on 1 device at a time — a new login ends the old session automatically' }, lang)}</p>
                </>
              ) : (
                <>
                  <div className="auth-section-title">{L({ th: 'ข้อมูลบัญชี', en: 'Account details' }, lang)}</div>
                  {renderField('email', L({ th: 'อีเมล *', en: 'Email *' }, lang),
                    <input type="email" className={flag('email')} value={form.email} onChange={update('email')} placeholder="name@email.com" autoComplete="email" />)}
                  <div className="auth-row">
                    {renderField('password', L({ th: 'รหัสผ่าน *', en: 'Password *' }, lang),
                      <input type="password" className={flag('password')} value={form.password} onChange={update('password')} placeholder={L({ th: 'ตั้งรหัสผ่าน', en: 'Set a password' }, lang)} autoComplete="new-password" />)}
                    {renderField('confirmPassword', L({ th: 'ยืนยันรหัสผ่าน *', en: 'Confirm password *' }, lang),
                      <input type="password" className={flag('confirmPassword')} value={form.confirmPassword} onChange={update('confirmPassword')} placeholder={L({ th: 'ยืนยันรหัสผ่าน', en: 'Confirm password' }, lang)} autoComplete="new-password" />)}
                  </div>

                  <div className="auth-section-title">{L({ th: 'ข้อมูลนักเรียน', en: 'Student details' }, lang)}</div>
                  <div className="auth-row">
                    {renderField('firstName', L({ th: 'ชื่อ (ภาษาไทย) *', en: 'First name (Thai) *' }, lang),
                      <input type="text" className={flag('firstName')} value={form.firstName} onChange={update('firstName')} placeholder={L({ th: 'ชื่อจริง', en: 'First name' }, lang)} />)}
                    {renderField('lastName', L({ th: 'นามสกุล (ภาษาไทย) *', en: 'Last name (Thai) *' }, lang),
                      <input type="text" className={flag('lastName')} value={form.lastName} onChange={update('lastName')} placeholder={L({ th: 'นามสกุลจริง', en: 'Last name' }, lang)} />)}
                  </div>
                  <div className="auth-row">
                    {renderField('nickname', L({ th: 'ชื่อเล่น', en: 'Nickname' }, lang),
                      <input type="text" value={form.nickname} onChange={update('nickname')} placeholder={L({ th: 'ชื่อเล่น', en: 'Nickname' }, lang)} />)}
                    {renderField('gradeLevel', L({ th: 'ระดับชั้น *', en: 'Grade level *' }, lang),
                      <select className={`auth-select ${flag('gradeLevel')}`} value={form.gradeLevel} onChange={update('gradeLevel')}>
                        <option value="" disabled>{L({ th: 'เลือกระดับชั้น', en: 'Select grade' }, lang)}</option>
                        {GRADE_LEVELS.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
                      </select>)}
                  </div>
                  <div className="auth-row">
                    {renderField('studentPhone', L({ th: 'เบอร์ติดต่อนักเรียน *', en: 'Student phone *' }, lang),
                      <input type="tel" className={flag('studentPhone')} value={form.studentPhone} onChange={update('studentPhone')} placeholder="081-234-5678" inputMode="tel" />)}
                    {renderField('parentPhone', L({ th: 'เบอร์โทรผู้ปกครอง', en: 'Parent phone' }, lang),
                      <input type="tel" className={flag('parentPhone')} value={form.parentPhone} onChange={update('parentPhone')} placeholder="081-234-5678" inputMode="tel" />)}
                  </div>

                  <div className="auth-section-title">{L({ th: 'สถานศึกษา', en: 'School' }, lang)}</div>
                  {renderField('school', L({ th: 'โรงเรียน', en: 'School' }, lang),
                    <input type="text" value={form.school} onChange={update('school')} placeholder={L({ th: 'ชื่อโรงเรียน', en: 'School name' }, lang)} />)}
                </>
              )}

              <button className="auth-submit" onClick={handleSubmit} disabled={loading}>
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
