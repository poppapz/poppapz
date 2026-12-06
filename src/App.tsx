import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Facebook,
  Globe,
  Headphones,
  Instagram,
  Layers3,
  Lightbulb,
  LockKeyhole,
  Mail,
  Menu,
  MessageCircle,
  MonitorPlay,
  Moon,
  Music2,
  PartyPopper,
  Phone,
  Rocket,
  Play,
  QrCode,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Trophy,
  X,
  Youtube,
  Zap,
} from 'lucide-react';

import { BagDrawer, CourseCatalog, CourseDetailModal, QuickPreview, RocketFly, SearchModal, type BagItem } from './CatalogBag';
import { catalogCourses, type CatalogCourse } from './courseData';
import { L, type Lang, type Loc } from './i18n';

const LINE_OA_URL = 'https://line.me/ti/p/~@bakaarthur';

interface Product {
  title: string;
  category: string;
  eyebrow: Loc;
  description: Loc;
  price: string;
  oldPrice?: string;
  badge: Loc;
  accent: string;
  icon: typeof BookOpen;
  features: Loc[];
  tag: Loc;
  mascot?: string;
  formula?: string;
}

interface Slide {
  kicker: Loc;
  title: string;
  highlight: Loc;
  description: Loc;
  button: Loc;
  accent: string;
}

const slides: Slide[] = [
  {
    kicker: { th: 'เปิดเทอมใหม่ เปิดจักรวาลความรู้', en: 'New term, new universe of knowledge' },
    title: 'เก่งวิทย์ให้สุดทาง',
    highlight: { th: 'สอบติด ม.4 / IJSO / สอวน.', en: 'Ace ม.4 / IJSO / SOWON' },
    description: { th: 'ปูพื้นฐานให้แน่น ติวตรงจุด ด้วยวิธีคิดแบบนักวิทยาศาสตร์จากพี่อาเธอร์', en: 'Build a rock-solid foundation and learn to think like a scientist, guided by Arthur.' },
    button: { th: 'ดูคอร์สทั้งหมด', en: 'View All Courses' },
    accent: 'cyan',
  },
  {
    kicker: { th: 'Digital Product ที่เรียนได้ทันที', en: 'Digital products, instant access' },
    title: 'Science Exam',
    highlight: { th: 'Mastery Pack เริ่มต้น 199.-', en: 'Mastery Pack from ฿199' },
    description: { th: 'ชีทสรุปพร้อมใช้ แฟลชการ์ด และ Quiz ที่ทำให้การทบทวนสนุกขึ้น', en: 'Ready-made summary sheets, flashcards and quizzes that make revision fun.' },
    button: { th: 'ช้อปแพ็กสุดคุ้ม', en: 'Shop the Packs' },
    accent: 'yellow',
  },
  {
    kicker: { th: 'คลังข้อสอบอัปเดตทุกเดือน', en: 'Exam library updated monthly' },
    title: 'Arthur Exam',
    highlight: { th: 'Practice Club', en: 'Practice Club' },
    description: { th: 'ซ้อมก่อนลงสนามจริง วิเคราะห์จุดอ่อน และรู้ว่าควรอ่านอะไรต่อ', en: 'Train before the real arena, analyse your weak spots and know what to study next.' },
    button: { th: 'เข้าชมรมวันนี้', en: 'Join the Club' },
    accent: 'violet',
  },
  {
    kicker: { th: 'ติวเข้มแบบเข้าใจจริง', en: 'Intensive tutoring that truly clicks' },
    title: 'TCAS & Gifted / EP',
    highlight: { th: 'พร้อมลุยทุกสนามสอบ', en: 'Ready for every exam arena' },
    description: { th: 'เรียนเป็นระบบ ต่อยอดได้จริง ตั้งแต่พื้นฐานถึงโจทย์แข่งขันระดับประเทศ', en: 'A systematic path from the basics all the way to national-level competition problems.' },
    button: { th: 'เริ่มวางแผนการเรียน', en: 'Plan Your Studies' },
    accent: 'green',
  },
];

const products: Product[] = [
  {
    title: 'Science Exam Mastery Pack',
    category: 'general',
    eyebrow: { th: 'ชีทสรุป + เครื่องมือทบทวน', en: 'Summary Sheets + Study Tools' },
    description: { th: 'ชุดสรุปวิทยาศาสตร์ที่เปลี่ยนบทเรียนยากให้จำง่าย พร้อมฝึกทำโจทย์ได้ทันที', en: 'Science summary sets that turn hard lessons into easy memory, with instant practice.' },
    price: '฿199–฿490',
    badge: { th: 'ขายดีอันดับ 1', en: 'Bestseller No.1' },
    accent: 'yellow',
    icon: Layers3,
    features: [
      { th: 'PDF Summary Sheet', en: 'PDF Summary Sheets' },
      { th: 'Digital Flashcards', en: 'Digital Flashcards' },
      { th: 'Mini Quiz พร้อมเฉลย', en: 'Mini Quiz with Answers' },
    ],
    tag: { th: 'เริ่มต้น 199.-', en: 'From ฿199' },
    mascot: '/images/mascot-note.png',
    formula: 'F = ma',
  },
  {
    title: 'Arthur Science Video Course',
    category: 'm4',
    eyebrow: { th: 'คอร์สวิดีโอเรียนซ้ำได้', en: 'Replayable Video Course' },
    description: { th: 'บทเรียนสั้น กระชับ เข้าใจใน 10–15 นาที พร้อมโจทย์ท้ายบทและสรุปประเด็นสำคัญ', en: 'Short, focused lessons you can grasp in 10–15 minutes, with end-of-chapter exercises.' },
    price: '฿990–฿2,490',
    oldPrice: 'จาก ฿2,990',
    badge: { th: 'เรียนซ้ำได้ตลอด', en: 'Unlimited Replay' },
    accent: 'cyan',
    icon: MonitorPlay,
    features: [
      { th: 'บทเรียน HD 10–15 นาที', en: 'HD lessons, 10–15 min' },
      { th: 'แบบฝึกหัดท้ายบท', en: 'End-of-chapter exercises' },
      { th: 'ติดตามความก้าวหน้า', en: 'Progress tracking' },
    ],
    tag: { th: 'ดูตัวอย่างฟรี', en: 'Free Preview' },
    mascot: '/images/mascot-physics.png',
    formula: 'E = mc²',
  },
  {
    title: 'Arthur Exam Practice Club',
    category: 'ijso',
    eyebrow: { th: 'สมาชิกคลังข้อสอบรายเดือน', en: 'Monthly Exam Library Membership' },
    description: { th: 'คลังข้อสอบคัดสรรสำหรับคนอย่างต่อเนื่อง พร้อมระบบวิเคราะห์จุดอ่อน', en: 'A curated exam library for continuous improvement, with weakness analysis built in.' },
    price: '฿199–฿399/เดือน',
    badge: { th: 'คุ้มที่สุดสำหรับสายสอบ', en: 'Best for Exam Takers' },
    accent: 'violet',
    icon: Trophy,
    features: [
      { th: 'ข้อสอบใหม่ทุกเดือน', en: 'New exams every month' },
      { th: 'เฉลยวิเคราะห์ทุกข้อ', en: 'Worked solutions for every item' },
      { th: 'รายงาน Mastery Score', en: 'Mastery Score report' },
    ],
    tag: { th: 'สมัครสมาชิก', en: 'Membership' },
    mascot: '/images/mascot-magnet.png',
  },
];

const filterOptions: { key: string; label: Loc }[] = [
  { key: 'all', label: { th: 'ทั้งหมด', en: 'All' } },
  { key: 'm1', label: { th: 'สอบเข้า ม.1', en: 'Grade 7 Entrance' } },
  { key: 'm4', label: { th: 'สอบเข้า ม.4', en: 'Grade 10 Entrance' } },
  { key: 'ijso', label: { th: 'IJSO / สอวน.', en: 'IJSO / SOWON' } },
  { key: 'tcas', label: { th: 'TCAS', en: 'TCAS' } },
];

const benefits: { icon: typeof BookOpen; title: Loc; text: Loc }[] = [
  { icon: Lightbulb, title: { th: 'เข้าใจจริงด้วยระบบ 5E', en: 'True understanding with 5E' }, text: { th: 'เรียนรู้ผ่านการลงมือคิด ตั้งคำถาม ทดลอง และสรุปด้วยตัวเอง', en: 'Learn by thinking, questioning, experimenting and summarising on your own.' } },
  { icon: Target, title: { th: 'ติวตรงจุดสอบเข้า', en: 'Tutoring aimed at your exam' }, text: { th: 'เลือกเฉพาะเนื้อหาที่จำเป็น ไม่เสียเวลาไปกับสิ่งที่ไม่ออกสอบ', en: 'Cover only what matters — no time wasted on material that never appears.' } },
  { icon: Brain, title: { th: 'วิเคราะห์จุดอ่อน', en: 'Weakness analysis' }, text: { th: 'รู้ทันทีว่าบทไหนควรทบทวนต่อ เพื่อวางแผนอ่านอย่างมีทิศทาง', en: 'Know instantly which lessons to revisit, so every study session has direction.' } },
  { icon: Zap, title: { th: 'เรียนซ้ำได้ทุกที่', en: 'Replay anywhere' }, text: { th: 'เปิดเรียนได้ทุกเวลา สลับระหว่างวิดีโอ ชีท และแฟลชการ์ดได้เลย', en: 'Study any time and switch freely between video, sheets and flashcards.' } },
];

const reviews = [
  { name: 'น้องภูมิ', grade: { th: 'ม.3 → ม.4 Gifted', en: 'M.3 → M.4 Gifted' }, quote: { th: 'พี่อาเธอร์สอนให้ผมเห็นภาพวิทย์จริง ๆ จากที่เคยกลัว กลายเป็นวิชาที่ชอบที่สุด', en: 'Arthur made science finally click for me. The subject I feared became my favourite.' }, score: { th: 'สอบติด ม.4 ห้อง Gifted', en: 'Accepted into M.4 Gifted class' } },
  { name: 'น้องพริม', grade: { th: 'เตรียมสอบ สอวน.', en: 'SOWON preparation' }, quote: { th: 'ระบบวิเคราะห์ข้อสอบช่วยมาก รู้เลยว่าควรกลับไปเก็บเรื่องไหน ทำให้ซ้อมได้ตรงจุดขึ้น', en: 'The analysis system helped so much — I knew exactly what to go back and fix.' }, score: { th: 'สอบผ่านค่าย 1 สอวน.', en: 'Passed SOWON Camp 1' } },
  { name: 'น้องวิน', grade: { th: 'ม.6 → TCAS', en: 'M.6 → TCAS' }, quote: { th: 'ชอบที่ดูคลิปสั้น ๆ ซ้ำได้ก่อนสอบ และมีโจทย์ให้ลองทำจนมั่นใจจริง', en: 'Loved replaying the short clips before exams and drilling questions until confident.' }, score: { th: 'ติดคณะวิทยาศาสตร์', en: 'Accepted into Faculty of Science' } },
];

const faqs: { question: Loc; answer: Loc }[] = [
  { question: { th: 'ซื้อคอร์สแล้วเริ่มเรียนได้เมื่อไหร่?', en: 'When can I start after buying a course?' }, answer: { th: 'หลังยืนยันอีเมลและชำระเงิน ระบบจะปลดล็อกคลังเรียนให้ทันที พร้อมส่งชีทสรุปเข้าเมนูเรียนของคุณ', en: 'After confirming your email and payment, the library unlocks instantly and summary sheets appear in your study menu.' } },
  { question: { th: 'ใช้งานได้กี่อุปกรณ์?', en: 'How many devices can I use?' }, answer: { th: 'ระบบออกแบบให้ 1 บัญชีต่อ 1 อุปกรณ์ เพื่อปกป้องคอนเทนต์และทำให้ราคาคอร์สเข้าถึงได้สำหรับทุกคน', en: 'One account per device — this protects the content and keeps prices affordable for everyone.' } },
  { question: { th: 'ถ้าไม่แน่ใจว่าควรเริ่มจากคอร์สไหน?', en: 'Not sure which course to start with?' }, answer: { th: 'ส่งข้อความหาแอดมินได้เลย เราช่วยแนะนำเส้นทางตามระดับชั้น สนามสอบ และเป้าหมายของคุณ', en: 'Message our admin — we will recommend a path based on your grade, exam and goals.' } },
  { question: { th: 'มีตัวอย่างบทเรียนให้ดูก่อนไหม?', en: 'Are there sample lessons?' }, answer: { th: 'มี ทุกคอร์สมีวิดีโอทดลองเรียนฟรี กดดูรายละเอียดสินค้าที่สนใจแล้วเลือก “ดูตัวอย่างฟรี” ได้เลย', en: 'Yes — every course has a free preview video. Open the product and choose “Free Preview”.' } },
];

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/ArthurTutor123', icon: Facebook, cls: 'soc-fb' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ArthurTutor123', icon: Youtube, cls: 'soc-yt' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@arthurtutor123', icon: Music2, cls: 'soc-tt' },
  { label: 'Instagram', href: 'https://www.instagram.com/arthurtutorlive', icon: Instagram, cls: 'soc-ig' },
  { label: 'LINE', href: 'https://line.me/ti/p/~@bakaarthur', icon: MessageCircle, cls: 'soc-line' },
];

function SaturnIcon() {
  return (
    <svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="4.6" fill="currentColor" opacity=".22" />
      <circle cx="12" cy="12" r="4.6" />
      <ellipse cx="12" cy="12" rx="10" ry="3.2" transform="rotate(-18 12 12)" />
    </svg>
  );
}

function SpaceDecor({ variant }: { variant: 'hero' | 'campaign' }) {
  return (
    <div className="space-decor" aria-hidden="true">
      <span className="space-saturn animate-float"><SaturnIcon /></span>
      <span className="space-moon animate-float"><Moon size={26} /></span>
      <span className="space-star star-one animate-float">✦</span>
      <span className="space-star star-two animate-float">✦</span>
      <span className="space-star star-three animate-float">✧</span>
      <span className="space-star star-four animate-float">✦</span>
      {variant === 'hero' && <span className="space-ring animate-float" />}
    </div>
  );
}

function LangSwitch({ lang, onSwitch }: { lang: Lang; onSwitch: (lang: Lang) => void }) {
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <Globe size={15} />
      <button className={lang === 'th' ? 'active' : ''} onClick={() => onSwitch('th')}>TH</button>
      <span className="lang-sep" />
      <button className={lang === 'en' ? 'active' : ''} onClick={() => onSwitch('en')}>EN</button>
    </div>
  );
}

function BrandMark({ size }: { size?: number }) {
  return (
    <span className="brand-mark brand-mark--img" style={size ? { width: size, height: size } : undefined}>
      <img src="/images/arthur-logo.png" alt="Arthur TUTOR logo" />
    </span>
  );
}

function App() {
  const [lang, setLang] = useState<Lang>('th');
  const [activeSlide, setActiveSlide] = useState(0);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showPayment, setShowPayment] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showClassroom, setShowClassroom] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [mastery, setMastery] = useState(72);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagStep, setBagStep] = useState(0);
  const [quickPreview, setQuickPreview] = useState<CatalogCourse | null>(null);
  const [detailCourse, setDetailCourse] = useState<CatalogCourse | null>(null);
  const [rocket, setRocket] = useState<{ id: number; from: { x: number; y: number }; to: { x: number; y: number } } | null>(null);
  const bagIconRef = useRef<HTMLButtonElement>(null);
  const [bagBounce, setBagBounce] = useState(false);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((element) => reveal.observe(element));
    return () => reveal.disconnect();
  }, [activeFilter, search, lang]);

  const filteredProducts = useMemo(() => products.filter((product) => {
    const pool: Record<string, string[]> = {
      junior: ['m1', 'm4', 'ijso', 'general'],
      senior: ['tcas', 'm4', 'ijso', 'general'],
    };
    const matchesFilter = activeFilter === 'all'
      || product.category === activeFilter
      || pool[activeFilter]?.includes(product.category);
    const query = search.trim().toLowerCase();
    const haystack = `${product.title} ${L(product.description, lang)} ${L(product.eyebrow, lang)}`.toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesFilter && matchesSearch;
  }), [activeFilter, search, lang]);

  const addItemToBag = (course: CatalogCourse, format: 'video' | 'live') =>
    setBag((current) => current.some((item) => item.code === course.code)
      ? current
      : [...current, { code: course.code, title: course.title, level: course.level, price: course.price, format }]);

  const addToBag = (course: CatalogCourse, format: 'video' | 'live', source?: HTMLElement | null) => {
    setQuickPreview(null);
    setDetailCourse(null);
    const bagIcon = bagIconRef.current;
    if (source && bagIcon) {
      const fromRect = source.getBoundingClientRect();
      const toRect = bagIcon.getBoundingClientRect();
      setRocket({
        id: Date.now(),
        from: { x: fromRect.left + fromRect.width / 2, y: fromRect.top + fromRect.height / 2 },
        to: { x: toRect.left + toRect.width / 2, y: toRect.top + toRect.height / 2 },
      });
      window.setTimeout(() => {
        setRocket(null);
        addItemToBag(course, format);
        setBagBounce(true);
        window.setTimeout(() => setBagBounce(false), 650);
      }, 700);
    } else {
      addItemToBag(course, format);
    }
  };

  const removeFromBag = (code: string) => setBag((current) => current.filter((item) => item.code !== code));

  const scrollToStore = () => document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' });
  const goToStudyPlan = (plan: 'junior' | 'senior') => {
    setSearch('');
    setActiveFilter(plan);
    window.setTimeout(scrollToStore, 0);
  };

  const navLinks = [
    { href: '#store', label: { th: 'คอร์สเรียน', en: 'Courses' } },
    { href: '#founder', label: { th: 'รู้จักพี่อาเธอร์', en: 'Meet Arthur' } },
    { href: '#how-it-works', label: { th: 'เริ่มเรียนอย่างไร', en: 'How It Works' } },
    { href: '#faq', label: { th: 'ช่วยเหลือ', en: 'Help' } },
  ];

  return (
    <div className="app-shell">
      <div className="top-ribbon">
        <div className="container ribbon-inner">
          <span><Sparkles size={14} /> {L({ th: 'เปิดโลกการเรียนรู้ที่เป็นของคุณ', en: 'Open a world of learning that belongs to you' }, lang)}</span>
          <span className="ribbon-hide-mobile">{L({ th: 'คอร์สใหม่ประจำเดือน พฤศจิกายน 2569 พร้อมแล้ว', en: 'November 2026 courses are ready' }, lang)}</span>
          <a href="#contact">{L({ th: 'คุยกับแอดมิน', en: 'Chat with admin' }, lang)} <ArrowRight size={14} /></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="Arthur TUTOR หน้าหลัก">
            <BrandMark />
            <span><strong>Arthur</strong><em>TUTOR</em></span>
          </a>
          <nav className={`main-nav ${mobileMenu ? 'open' : ''}`}>
            {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMobileMenu(false)}>{L(link.label, lang)}</a>)}
          </nav>
          <div className="nav-actions">
            <LangSwitch lang={lang} onSwitch={setLang} />
            <button className="bag-button" onClick={() => setShowSearch(true)} aria-label={L({ th: 'ค้นหาคอร์สเรียน', en: 'Search courses' }, lang)}>
              <Search size={18} />
            </button>
            <button ref={bagIconRef} className={`bag-button ${bagBounce ? 'bag-bounce' : ''}`} onClick={() => { setBagOpen(true); setBagStep(0); }} aria-label={L({ th: 'กระเป๋าเรียน', en: 'Learning bag' }, lang)}>
              <ShoppingBag size={19} />
              {bag.length > 0 && <span className="bag-count">{bag.length}</span>}
            </button>
            <button className="login-button" onClick={() => { setAuthMode('login'); setShowAuth(true); }}>{L({ th: 'เข้าสู่ระบบ', en: 'Log in' }, lang)}</button>
            <button className="signup-button" onClick={() => { setAuthMode('signup'); setShowAuth(true); }}>{L({ th: 'สมัครสมาชิก', en: 'Sign up' }, lang)} <ArrowRight size={16} /></button>
            <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="เปิดเมนู"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-stars" />
          <SpaceDecor variant="hero" />
          <div className="container hero-bento">
            <div className="hero-bento-left">
              <div className="hero-content">
                <div className="hero-copy">
                  <div className="eyebrow-pill"><span className="pulse-dot" /> {L(slides[activeSlide].kicker, lang)}</div>
                  <div className="hero-heading" key={activeSlide}>
                    <h1>{slides[activeSlide].title}<br /><span className={`text-${slides[activeSlide].accent}`}>{L(slides[activeSlide].highlight, lang)}</span></h1>
                    <p>{L(slides[activeSlide].description, lang)}</p>
                  </div>
                  <div className="hero-buttons">
                    <button className="primary-button" onClick={scrollToStore}>{L(slides[activeSlide].button, lang)} <ArrowRight size={18} /></button>
                    <button className="ghost-button" onClick={() => setShowClassroom(true)}><Play size={17} fill="currentColor" /> {L({ th: 'ทดลองดูห้องเรียน', en: 'Preview the Classroom' }, lang)}</button>
                  </div>
                  <div className="hero-proof"><div className="avatar-stack"><span>พ</span><span>น</span><span>ว</span><span>+</span></div><span>{L({ th: 'นักเรียนกว่า', en: 'Over' }, lang)} <strong>12,000+</strong> {L({ th: 'คนกำลังเรียนกับเรา', en: 'students learning with us' }, lang)}</span></div>
                </div>
                <div className="hero-visual">
                  <div className="hero-card-glow" />
                  <div className="hero-image-frame">
                    <img src="/images/S__32915487.jpg" alt="ครูพี่อาเธอร์สอนวิทยาศาสตร์" />
                    <div className="floating-lesson-card"><span className="lesson-icon"><MonitorPlay size={18} /></span><span><small>{L({ th: 'กำลังเรียนอยู่', en: 'Now studying' }, lang)}</small><b>Cell &amp; Genetics</b></span><span className="lesson-play"><Play size={13} fill="currentColor" /></span></div>
                    <div className="floating-score-card"><span className="score-ring">92<span>%</span></span><span><small>Mastery Score</small><b>{L({ th: 'เก่งขึ้นทุกวัน', en: 'Better every day' }, lang)}</b></span></div>
                  </div>
                  <div className="science-orb orb-flask"><Sparkles size={22} /></div>
                  <div className="science-orb orb-star"><Sparkles size={18} /></div>
                  <div className="science-orb orb-atom"><span>✦</span></div>
                </div>
              </div>
              <div className="hero-bento-pagination">
                <div className="slide-controls"><button onClick={() => setActiveSlide((activeSlide - 1 + slides.length) % slides.length)} aria-label="สไลด์ก่อนหน้า"><ChevronLeft size={18} /></button>{slides.map((slide, index) => <button key={slide.title} className={`slide-dot ${index === activeSlide ? 'active' : ''}`} onClick={() => setActiveSlide(index)} aria-label={`สไลด์ที่ ${index + 1}`} />)}<button onClick={() => setActiveSlide((activeSlide + 1) % slides.length)} aria-label="สไลด์ถัดไป"><ChevronRight size={18} /></button></div>
                <span className="bento-slide-label">{String(activeSlide + 1).padStart(2, '0')} / 04 · ARTHUR TUTOR</span>
              </div>
              <section className="quick-search hero-search reveal">
                <div className="search-heading"><span className="section-kicker">FIND YOUR PATH</span><h2>{L({ th: 'อยากเก่งเรื่องไหน', en: 'What do you want' }, lang)} <span>{L({ th: 'วันนี้?', en: 'to master today?' }, lang)}</span></h2></div>
                <div className="search-box"><Search size={22} /><input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && scrollToStore()} placeholder={lang === 'th' ? 'ค้นหาง่ายๆ ใน Arthur TUTOR เช่น ชีววิทยา, สอวน., สอบเข้า ม.4, ชีทสรุป...' : 'Search Arthur TUTOR: biology, IJSO, grade 10 entrance, summary sheets...'} /><button onClick={scrollToStore}>{L({ th: 'ค้นหา', en: 'Search' }, lang)} <ArrowRight size={19} /></button></div>
                <div className="popular-searches"><span>{L({ th: 'กำลังเป็นที่นิยม', en: 'Trending' }, lang)}</span><button onClick={() => { setSearch('IJSO'); scrollToStore(); }}>IJSO</button><button onClick={() => { setSearch('TCAS'); scrollToStore(); }}>TCAS</button><button onClick={() => { setSearch(lang === 'th' ? 'ชีทสรุป' : 'sheets'); scrollToStore(); }}>{L({ th: 'ชีทสรุป', en: 'Summary Sheets' }, lang)}</button></div>
              </section>
            </div>
            <aside className="quick-nav-cards" aria-label="ทางลัดการเรียน">
              <div className="quick-nav-heading"><span className="section-kicker">QUICK ACCESS</span><h2>{L({ th: 'เริ่มต้นจาก', en: 'Start from' }, lang)} <span>{L({ th: 'เป้าหมาย', en: 'your goal' }, lang)}</span></h2></div>
              <button className="quick-nav-card junior-card" onClick={() => goToStudyPlan('junior')}><span className="quick-nav-icon"><BookOpen size={24} /></span><span><small>STUDY PLAN 01</small><strong>{L({ th: 'แผนการเรียน ม.ต้น', en: 'Junior High Plan' }, lang)}</strong><em>{L({ th: 'สอบเข้า ม.1 / ม.4 / Gifted / IJSO', en: 'Grade 7 / 10 entrance, Gifted, IJSO' }, lang)}</em></span><span className="quick-nav-arrow">{L({ th: 'คลิก', en: 'Go' }, lang)} <ArrowRight size={15} /></span><img className="nav-mascot animate-float" src="/images/mascot-prism.png" alt="" /></button>
              <button className="quick-nav-card senior-card" onClick={() => goToStudyPlan('senior')}><span className="quick-nav-icon"><Sparkles size={24} /></span><span><small>STUDY PLAN 02</small><strong>{L({ th: 'แผนการเรียน ม.ปลาย', en: 'Senior High Plan' }, lang)}</strong><em>{L({ th: 'ชีววิทยา / เคมี / สอวน. / TCAS', en: 'Biology / Chemistry / SOWON / TCAS' }, lang)}</em></span><span className="quick-nav-arrow">{L({ th: 'คลิก', en: 'Go' }, lang)} <ArrowRight size={15} /></span><img className="nav-mascot animate-float" src="/images/mascot-microscope.png" alt="" /></button>
              <button className="quick-nav-card preview-card" onClick={() => setShowClassroom(true)}><span className="quick-nav-icon"><Play size={24} fill="currentColor" /></span><span><small>TRY BEFORE YOU JOIN</small><strong>{L({ th: 'ทดลองเรียนฟรี', en: 'Free Trial' }, lang)}</strong><em>{L({ th: 'ดูตัวอย่างการสอนของครูพี่อาเธอร์', en: "Watch Arthur's teaching style" }, lang)}</em></span><span className="quick-nav-arrow">{L({ th: 'ดูเลย', en: 'Watch' }, lang)} <ArrowRight size={15} /></span></button>
              <div className="quick-nav-note"><ShieldCheck size={16} /> {L({ th: 'เรียนอย่างมั่นใจ มีทีมแอดมินคอยดูแล', en: 'Learn with confidence — our admin team has your back' }, lang)}</div>
            </aside>
          </div>
        </section>

        <section className="campaign-section" id="campaign">
          <div className="container">
            <div className="campaign-card reveal">
              <div className="campaign-decor" aria-hidden="true">
                <span className="decor-item decor-rocket animate-float"><Rocket size={34} /></span>
                <span className="decor-item decor-party animate-float"><PartyPopper size={26} /></span>
                <span className="decor-item decor-saturn animate-float"><SaturnIcon /></span>
                <span className="decor-item decor-moon animate-float"><Moon size={22} /></span>
                <span className="decor-item decor-spark spark-yellow">✦</span>
                <span className="decor-item decor-spark spark-cyan">✧</span>
                <span className="decor-item decor-spark spark-violet">✦</span>
                <span className="decor-item decor-spark spark-mint">✧</span>
              </div>
              <div className="campaign-copy">
                <span className="campaign-tag">🎉 {L({ th: 'ฉลองเปิดเว็บไซต์ใหม่', en: 'Grand Opening' }, lang)}</span>
                <h2>{L({ th: 'แคมเปญพิเศษเฉพาะคุณ', en: 'A Special Campaign Just for You' }, lang)}</h2>
                <div className="campaign-price"><span>{L({ th: 'คอร์สสุดคุ้ม เพียง', en: 'Amazing courses, only' }, lang)}</span><span className="price-highlight"><strong>99</strong><em>{L({ th: 'บาท!', en: 'Baht!' }, lang)}</em></span></div>
                <span className="campaign-badge">{L({ th: 'สำหรับนักเรียนใหม่ & นักเรียนประจำ', en: 'For New & Current Students' }, lang)}</span>
                <div className="campaign-list">
                  <span><Check size={16} /> {L({ th: 'เข้าเรียนได้ทันทีผ่านเว็บไซต์', en: 'Start learning instantly on the website' }, lang)}</span>
                  <span><Check size={16} /> {L({ th: 'รับชีทสรุป PDF ฟรี', en: 'Free PDF summary sheets' }, lang)}</span>
                  <span><Check size={16} /> {L({ th: 'คลังแบบฝึกหัดท้ายบทพร้อมเฉลย', en: 'End-of-chapter exercise library with answers' }, lang)}</span>
                </div>
                <button className="campaign-cta" onClick={() => { setAuthMode('signup'); setShowAuth(true); }}>{L({ th: 'สมัครรับสิทธิ์เลย', en: 'Claim Offer Now' }, lang)} ➔</button>
              </div>
              <div className="campaign-visual">
                <img className="campaign-mascot" src="/images/mascot-point.png" alt="มาสคอตพี่อาเธอร์" />
              </div>
            </div>
          </div>
        </section>

        <section className="catalog-section section-pad" id="catalog">
          <div className="container">
            <div className="center-header reveal"><span className="section-kicker">COURSE CATALOG</span><h2>{L({ th: 'คลังคอร์สเรียน', en: 'Course Catalog' }, lang)} <span>{L({ th: 'แยกตามระดับชั้น', en: 'by grade level' }, lang)}</span></h2><p>{L({ th: 'เลือกคอร์สวิทยาศาสตร์และคณิตศาสตร์ที่ตรงกับชั้นเรียนของคุณ ตั้งแต่ ป.1 ถึง ม.ปลาย', en: 'Pick the science or maths course that matches your grade, from P.1 to upper secondary.' }, lang)}</p></div>
            <CourseCatalog
              lang={lang}
              onAddToBag={(course, format, source) => addToBag(course, format, source)}
              onOpenDetail={setDetailCourse}
            />
          </div>
        </section>

        <section className="store-section section-pad" id="store">
          <div className="container">
            <div className="section-header reveal"><div><span className="section-kicker">THE ARTHUR LIBRARY</span><h2>{L({ th: 'เลือกเครื่องมือที่ใช่', en: 'Pick the right tools' }, lang)} <span>{L({ th: 'สำหรับคุณ', en: 'for you' }, lang)}</span></h2><p>{L({ th: 'เรียนแบบที่ชอบ ในจังหวะที่ใช่ และเห็นพัฒนาการของตัวเองชัดขึ้นทุกวัน', en: 'Learn the way you like, at your own pace, and watch yourself improve every day.' }, lang)}</p></div><button className="text-button" onClick={() => { setActiveFilter('all'); setSearch(''); }}>{L({ th: 'ดูสินค้าทั้งหมด', en: 'View all products' }, lang)} <ArrowRight size={17} /></button></div>
            <div className="filter-bar reveal"><span className="filter-label"><Layers3 size={17} /> {L({ th: 'เลือกสนามสอบ', en: 'Choose your exam' }, lang)}</span>{filterOptions.map((filter) => <button key={filter.key} className={activeFilter === filter.key ? 'active' : ''} onClick={() => setActiveFilter(filter.key)}>{L(filter.label, lang)}</button>)}</div>
            <div className="product-grid">
              {filteredProducts.length ? filteredProducts.map((product, index) => <ProductCard key={product.title} product={product} index={index} lang={lang} onOpen={() => setSelectedProduct(product)} />) : <div className="empty-products">{L({ th: 'ไม่พบคอร์สที่ตรงกับคำค้น ลองค้นหาด้วยคำอื่นดูนะ', en: 'No matching courses — try another keyword.' }, lang)}</div>}
            </div>
            <MascotCallout lang={lang} />
          </div>
        </section>

        <section className="founder-section section-pad" id="founder">
          <div className="container founder-grid">
            <div className="founder-portrait reveal"><div className="portrait-ring ring-one" /><div className="portrait-ring ring-two" /><img src="/images/S__32915487.jpg" alt="ครูพี่อาเธอร์ Arthur TUTOR" /><div className="portrait-sticker sticker-top"><Sparkles size={18} /><span>Science<br /><b>with heart</b></span></div><div className="portrait-sticker sticker-bottom"><Award size={17} /><span>17+ years<br /><b>of teaching</b></span></div></div>
            <div className="founder-copy reveal"><span className="section-kicker">MEET YOUR MENTOR</span><h2>ครูพี่อาเธอร์ <span>(Arthur TUTOR)</span></h2><p className="founder-role">{L({ th: 'ผู้ก่อตั้งสถาบัน Chula A-Plus ชลบุรี', en: 'Founder of Chula A-Plus Chonburi' }, lang)}</p><p className="founder-intro">{L({ th: '“วิทยาศาสตร์ไม่ใช่เรื่องของการจำให้ได้มากที่สุด แต่คือการเข้าใจโลกใบนี้ให้ลึกขึ้นทีละนิด” พี่อาเธอร์เชื่อว่าทุกคนมีพื้นที่ให้เปล่งประกาย ขอแค่ได้เจอวิธีเรียนที่ใช่', en: '"Science is not about memorising the most — it is about understanding this world a little deeper each day." Arthur believes everyone can shine once they find the way they learn best.' }, lang)}</p><div className="stat-row"><div><strong>17<span>+</span></strong><small>{L({ th: 'ปีประสบการณ์สอน', en: 'Years of teaching' }, lang)}<br />{L({ th: 'ตั้งแต่ พ.ศ. 2552', en: 'since 2009' }, lang)}</small></div><div><strong>450K<span>+</span></strong><small>{L({ th: 'ผู้ติดตามเพจ', en: 'Page followers' }, lang)}<br />Arthur TUTOR</small></div><div><strong>31<span>+</span></strong><small>{L({ th: 'จังหวัดที่เคย', en: 'Provinces' }, lang)}<br />{L({ th: 'ไปบรรยาย', en: 'lectured in' }, lang)}</small></div></div><div className="expertise-line"><span>{L({ th: 'เชี่ยวชาญด้าน', en: 'Expertise' }, lang)}</span><b>{L({ th: 'วิทยาศาสตร์', en: 'Science' }, lang)}</b><b>{L({ th: 'คณิตศาสตร์', en: 'Maths' }, lang)}</b><b>{L({ th: 'ชีววิทยา', en: 'Biology' }, lang)}</b><b>{L({ th: 'เคมี', en: 'Chemistry' }, lang)}</b><b>Science EP</b></div><div className="quote-card"><span className="quote-mark">“</span><p>{L({ th: 'ไม่มีเด็กคนไหนไม่เก่ง', en: "No child is 'bad at science'" }, lang)}<br /><strong>{L({ th: 'มีเพียงเด็กที่ยังไม่ค้นพบศักยภาพของตัวเอง', en: '— some just have not found their potential yet' }, lang)}</strong></p><small>Every Dream Matters. Every student has the potential to shine.</small></div><a className="social-link" href="https://www.facebook.com/ArthurTutor123" target="_blank" rel="noreferrer"><Facebook size={17} /> Facebook: ArthurTutor123 <span>#พี่เธ่อติววิทย์</span><ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="classroom-section section-pad" id="classroom">
          <div className="container classroom-grid"><div className="classroom-copy reveal"><span className="section-kicker">SMART CLASSROOM</span><h2>{L({ th: 'ห้องเรียนที่รู้จักคุณ', en: 'A classroom that knows you' }, lang)} <span>{L({ th: 'มากขึ้น', en: 'better' }, lang)}</span></h2><p>{L({ th: 'ไม่ใช่แค่ดูวิดีโอ แต่คือการรู้ว่าคุณเข้าใจอะไรแล้ว และบทไหนควรไปต่อ', en: 'Not just video — you always know what you have mastered and which lesson comes next.' }, lang)}</p><div className="classroom-points"><div><span><ShieldCheck size={18} /></span><p><b>{L({ th: 'ปลอดภัยด้วย Watermark', en: 'Protected by watermark' }, lang)}</b><small>{L({ th: 'แสดงอีเมลผู้เรียนบนวิดีโอทุกครั้ง', en: 'Your email is shown on every video' }, lang)}</small></p></div><div><span><Brain size={18} /></span><p><b>{L({ th: 'Mastery Score แบบเห็นภาพ', en: 'Visual Mastery Score' }, lang)}</b><small>{L({ th: 'ติดตามความชำนาญแยกตามบทเรียน', en: 'Track mastery lesson by lesson' }, lang)}</small></p></div><div><span><Layers3 size={18} /></span><p><b>{L({ th: 'ครบทั้ง Video, Flashcards, Quiz', en: 'Video, Flashcards & Quiz in one' }, lang)}</b><small>{L({ th: 'สลับโหมดเรียนให้เข้ากับจังหวะของคุณ', en: 'Switch study modes to fit your rhythm' }, lang)}</small></p></div></div><button className="primary-button" onClick={() => setShowClassroom(true)}>{L({ th: 'ดูตัวอย่างห้องเรียน', en: 'Preview the Classroom' }, lang)} <ArrowRight size={18} /></button></div><div className="classroom-preview reveal"><div className="classroom-topbar"><div className="mini-brand"><BrandMark size={24} /> Arthur TUTOR</div><span className="preview-user">nuttapong@email.com <span className="online-dot" /></span></div><div className="video-preview"><div className="video-grid-lines" /><button className="video-play" onClick={() => setShowClassroom(true)}><Play size={22} fill="currentColor" /></button><div className="video-watermark">nuttapong@email.com</div><div className="video-label"><span>{L({ th: 'บทที่ 04', en: 'Chapter 04' }, lang)}</span><b>{L({ th: 'Cell Division: เข้าใจการแบ่งเซลล์ใน 12 นาที', en: 'Cell Division: understand it in 12 minutes' }, lang)}</b></div></div><div className="classroom-panels"><div className="mastery-panel"><div className="panel-title"><span>{L({ th: 'คะแนนความชำนาญ', en: 'Mastery' }, lang)}</span><b>{mastery}%</b></div><div className="progress-track"><span style={{ width: `${mastery}%` }} /></div><small>{L({ th: 'ดีมาก ก้าวต่อไปอีกนิด', en: 'Great — one more step' }, lang)}</small></div><div className="weakness-panel"><div className="panel-title"><span>{L({ th: 'จุดที่ควรทบทวน', en: 'Review next' }, lang)}</span><Target size={16} /></div><div className="weakness-tags"><span>Genetics <i>+12%</i></span><span>Cell cycle <i>{L({ th: 'ทบทวน', en: 'review' }, lang)}</i></span></div></div></div></div></div>
        </section>

        <section className="benefits-section section-pad"><div className="container"><div className="center-header reveal"><span className="section-kicker">WHY ARTHUR TUTOR</span><h2>{L({ th: 'เรียนให้เข้าใจ', en: 'Understand,' }, lang)} <span>{L({ th: 'ไม่ใช่แค่จำ', en: "don't just memorise" }, lang)}</span></h2><p>{L({ th: 'เพราะคะแนนที่ดี เริ่มจากความเข้าใจที่อยู่กับเราไปได้ไกลกว่าในห้องสอบ', en: 'Because great scores start with understanding that stays with you far beyond exam day.' }, lang)}</p></div><div className="benefit-grid">{benefits.map((benefit, index) => <div className="benefit-card reveal" style={{ '--delay': `${index * 80}ms` } as CSSProperties} key={index}><span className="benefit-icon"><benefit.icon size={22} /></span><span className="card-number">0{index + 1}</span><h3>{L(benefit.title, lang)}</h3><p>{L(benefit.text, lang)}</p><ArrowRight size={18} /></div>)}</div></div></section>

        <section className="reviews-section section-pad"><div className="container"><div className="section-header reveal"><div><span className="section-kicker">REAL STORIES, REAL GROWTH</span><h2>{L({ th: 'เสียงจากคนที่', en: 'Voices from students who' }, lang)} <span>{L({ th: 'เคยอยู่จุดเดียวกับคุณ', en: 'started where you are' }, lang)}</span></h2></div><div className="review-score"><strong>4.9</strong><div><span className="stars">★★★★★</span><small>{L({ th: 'จากนักเรียน 2,400+ คน', en: 'from 2,400+ students' }, lang)}</small></div></div></div><div className="review-grid">{reviews.map((review) => <div className="review-card reveal" key={review.name}><div className="review-top"><div className="review-avatar">{review.name.slice(2, 3)}</div><div><b>{review.name}</b><small>{L(review.grade, lang)}</small></div><span className="quote-icon">“</span></div><div className="stars">★★★★★</div><p>{L(review.quote, lang)}</p><div className="pass-badge"><CircleCheck size={15} /> {L(review.score, lang)}</div></div>)}</div></div></section>

        <section className="how-section section-pad" id="how-it-works"><div className="container"><div className="center-header reveal"><span className="section-kicker">START YOUR JOURNEY</span><h2>{L({ th: 'เริ่มเรียนได้ใน', en: 'Start learning in' }, lang)} <span>{L({ th: '3 ขั้นตอน', en: '3 steps' }, lang)}</span></h2></div><div className="steps-grid">{[
          ['01', Search, { th: 'เลือกคอร์สที่ใช่', en: 'Pick your course' }, { th: 'สำรวจคอร์ส ชีทสรุป หรือคลังข้อสอบที่ตรงกับเป้าหมาย', en: 'Explore the courses, sheets and exam library that match your goal.' }],
          ['02', Mail, { th: 'ยืนยันอีเมลและชำระเงิน', en: 'Verify email & pay' }, { th: 'สมัครสมาชิก ยืนยันอีเมล และชำระเงินได้อย่างปลอดภัย', en: 'Create an account, verify your email and pay securely.' }],
          ['03', Sparkles, { th: 'เริ่มเรียนพร้อมชีททันที', en: 'Start learning instantly' }, { th: 'เข้าสู่ห้องเรียนและรับเครื่องมือการเรียนรู้ได้ทันที', en: 'Enter the classroom and get your study tools right away.' }],
        ].map(([number, Icon, title, text]) => <div className="step-item reveal" key={number as string}><span className="step-number">{number as string}</span><span className="step-icon">{(() => { const StepIcon = Icon as typeof Search; return <StepIcon size={22} />; })()}</span><h3>{L(title as Loc, lang)}</h3><p>{L(text as Loc, lang)}</p></div>)}</div></div></section>

        <section className="faq-section section-pad" id="faq"><div className="container faq-grid"><div className="faq-intro reveal"><span className="section-kicker">NEED TO KNOW</span><h2>{L({ th: 'มีคำถาม?', en: 'Questions?' }, lang)}<br /><span>{L({ th: 'เรามีคำตอบ', en: 'We have answers' }, lang)}</span></h2><p>{L({ th: 'ถ้ายังไม่เจอคำตอบที่กำลังหา ส่งข้อความหาแอดมินได้เลย', en: "If you can't find your answer, just message our admin." }, lang)}</p><button className="outline-button" onClick={() => setShowSupport(true)}>{L({ th: 'คุยกับแอดมิน', en: 'Chat with admin' }, lang)} <MessageCircle size={17} /></button></div><div className="faq-list reveal">{faqs.map((faq, index) => <div className={`faq-item ${activeFaq === index ? 'open' : ''}`} key={index}><button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}><span>{L(faq.question, lang)}</span><ChevronDown size={18} /></button>{activeFaq === index && <p>{L(faq.answer, lang)}</p>}</div>)}</div></div></section>
      </main>

      <footer className="site-footer" id="contact"><div className="container"><div className="footer-top"><div className="footer-brand"><a className="brand" href="#home"><BrandMark size={50} /><span><strong>Arthur</strong><em>TUTOR</em></span></a><p>Teach with Passion.<br />{L({ th: 'เปลี่ยนความสงสัย ให้กลายเป็นพลังแห่งการเรียนรู้', en: 'Turn curiosity into the power of learning.' }, lang)}</p><div className="footer-socials">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className={social.cls}><social.icon size={17} /></a>)}</div></div><div className="footer-column"><h4>{L({ th: 'เรียนกับเรา', en: 'Learn with us' }, lang)}</h4><a href="#store">{L({ th: 'คอร์สเรียนทั้งหมด', en: 'All courses' }, lang)}</a><a href="#store">{L({ th: 'ชีทสรุป & Flashcards', en: 'Sheets & Flashcards' }, lang)}</a><a href="#classroom">{L({ th: 'ห้องเรียนของฉัน', en: 'My classroom' }, lang)}</a><a href="#how-it-works">{L({ th: 'วิธีเริ่มเรียน', en: 'How to start' }, lang)}</a></div><div className="footer-column"><h4>{L({ th: 'ช่วยเหลือ', en: 'Help' }, lang)}</h4><a href="#faq">{L({ th: 'คำถามที่พบบ่อย', en: 'FAQ' }, lang)}</a><a href="#contact">{L({ th: 'แจ้งปัญหาการใช้งาน', en: 'Report an issue' }, lang)}</a><a href="#contact">{L({ th: 'นโยบายความเป็นส่วนตัว', en: 'Privacy policy' }, lang)}</a><a href="#contact">{L({ th: 'ข้อกำหนดการใช้งาน', en: 'Terms of service' }, lang)}</a></div><div className="footer-contact"><h4>{L({ th: 'ติดต่อเรา', en: 'Contact us' }, lang)}</h4><p><span><MessageCircle size={16} /></span> LINE: @bakaarthur</p><p><span><Phone size={16} /></span> 086-552-0083</p><p><span><Facebook size={16} /></span> ArthurTutor123</p><small>{L({ th: 'สถาบัน Chula A-Plus ชลบุรี', en: 'Chula A-Plus Chonburi' }, lang)}<br />{L({ th: 'พร้อมดูแลทุกเส้นทางการเรียนรู้', en: 'Here for every learning journey.' }, lang)}</small></div></div><div className="footer-bottom"><span>© 2026 Arthur TUTOR. All rights reserved.</span><span>Made with passion for every curious mind.</span></div></div></footer>

      <div className="support-widget"><div className={`support-menu ${showSupport ? 'show' : ''}`}><div className="support-menu-head"><span><span className="online-dot" /> {L({ th: 'แอดมินพร้อมดูแล', en: 'Admin online' }, lang)}</span><button onClick={() => setShowSupport(false)} aria-label="ปิดเมนู"><X size={16} /></button></div><a href="https://line.me/ti/p/~@bakaarthur" target="_blank" rel="noreferrer"><span className="support-icon line-icon"><MessageCircle size={18} /></span><span><b>{L({ th: 'แชทผ่าน LINE', en: 'Chat on LINE' }, lang)}</b><small>@bakaarthur</small></span><ArrowRight size={16} /></a><a href="tel:0865520083"><span className="support-icon phone-icon"><Phone size={18} /></span><span><b>{L({ th: 'โทรด่วน', en: 'Quick call' }, lang)}</b><small>086-552-0083</small></span><ArrowRight size={16} /></a><button onClick={() => { setShowSupport(false); setShowAuth(true); }}><span className="support-icon help-icon"><Send size={18} /></span><span><b>{L({ th: 'แจ้งปัญหาการใช้งาน', en: 'Report an issue' }, lang)}</b><small>{L({ th: 'ส่งเรื่องให้ทีมดูแล', en: 'Send it to our team' }, lang)}</small></span><ArrowRight size={16} /></button><div className="support-socials">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className={social.cls}><social.icon size={15} /></a>)}</div></div><button className="support-trigger" onClick={() => setShowSupport(!showSupport)} aria-label="เปิดช่องทางติดต่อ"><span className="support-status"><span className="online-dot" /></span>{showSupport ? <X size={23} /> : <Headphones size={23} />}</button></div>

      {selectedProduct && <ProductModal product={selectedProduct} lang={lang} onClose={() => setSelectedProduct(null)} onPreview={() => { setSelectedProduct(null); setShowClassroom(true); }} onUnlock={() => { setSelectedProduct(null); setShowPayment(true); }} />}
      {showPayment && <PaymentModal lang={lang} onClose={() => setShowPayment(false)} onConfirm={() => { setShowPayment(false); setShowClassroom(true); }} />}
      {showAuth && <AuthModal mode={authMode} lang={lang} onClose={() => setShowAuth(false)} onSwitch={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} />}
      {showClassroom && <ClassroomModal mastery={mastery} lang={lang} onMasteryChange={setMastery} onClose={() => setShowClassroom(false)} />}
      {quickPreview && !detailCourse && <QuickPreview
        course={quickPreview}
        lang={lang}
        onClose={() => setQuickPreview(null)}
        onFullDetail={() => setDetailCourse(quickPreview)}
        onAddToBag={(format, source) => addToBag(quickPreview, format, source)}
      />}
      {detailCourse && <CourseDetailModal
        course={detailCourse}
        lang={lang}
        onClose={() => setDetailCourse(null)}
        onAddToBag={(format, source) => addToBag(detailCourse, format, source)}
        onEnroll={() => { setDetailCourse(null); window.open(LINE_OA_URL, '_blank', 'noreferrer'); }}
      />}
      {bagOpen && <BagDrawer items={bag} lang={lang} step={bagStep} onStepChange={setBagStep} onRemove={removeFromBag} onClose={() => setBagOpen(false)} />}
      {showSearch && <SearchModal lang={lang} onClose={() => setShowSearch(false)} onOpenCourse={setDetailCourse} />}
      {rocket && <RocketFly key={rocket.id} flight={rocket} />}
    </div>
  );
}

function ProductCard({ product, index, lang, onOpen }: { product: Product; index: number; lang: Lang; onOpen: () => void }) {
  const Icon = product.icon;
  return <article className={`product-card reveal product-${product.accent}`} style={{ '--delay': `${index * 100}ms` } as CSSProperties}><div className="product-card-top"><span className="product-badge"><Sparkles size={12} /> {L(product.badge, lang)}</span><span className="product-number">0{index + 1}</span></div>{product.mascot && <img className="product-mascot animate-float" src={product.mascot} alt="" />}{product.formula && <span className="product-formula animate-float">{product.formula}</span>}<div className="product-icon"><Icon size={29} /></div><span className="product-eyebrow">{L(product.eyebrow, lang)}</span><h3>{product.title}</h3><p>{L(product.description, lang)}</p><div className="product-features">{product.features.map((feature, featureIndex) => <span key={featureIndex}><Check size={13} /> {L(feature, lang)}</span>)}</div><div className="product-bottom"><div><small>{L({ th: 'ราคา', en: 'Price' }, lang)}</small><strong>{product.price}</strong>{product.oldPrice && <del>{product.oldPrice}</del>}</div><button onClick={onOpen} aria-label={`ดูรายละเอียด ${product.title}`}><ArrowRight size={19} /></button></div></article>;
}

function MascotCallout({ lang }: { lang: Lang }) {
  return (
    <div className="mascot-callout reveal">
      <img className="mascot-callout-img animate-float" src="/images/mascot-tip.png" alt="มาสคอตพี่อาเธอร์" />
      <div className="mascot-callout-box">
        <span className="callout-tag"><Lightbulb size={13} /> {L({ th: 'จุดออกสอบบ่อย', en: 'Exam Hotspots' }, lang)}</span>
        <h3>{L({ th: 'เคล็ดลับจากพี่อาเธอร์', en: 'Arthur Tips' }, lang)}</h3>
        <p>{L({ th: 'ข้อสอบ Cell Division ส่วนใหญ่ออกที่ “ระยะเมทาเฟส” — จำลักษณะโครโมโซมที่ขยับเข้าเส้นศูนย์กลางเซลล์ แล้วคะแนนส่วนนี้หลุดไม่ได้แน่นอน', en: 'Most Cell Division questions hinge on metaphase — remember the chromosomes lining up along the cell equator, and that mark is yours to keep.' }, lang)}</p>
      </div>
    </div>
  );
}

function ProductModal({ product, lang, onClose, onPreview, onUnlock }: { product: Product; lang: Lang; onClose: () => void; onPreview: () => void; onUnlock: () => void }) {
  const Icon = product.icon;
  return <div className="modal-backdrop" onClick={onClose}><div className="product-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button><div className={`modal-art art-${product.accent}`}><Icon size={50} /><span>ARTHUR<br />TUTOR</span></div><div className="modal-content"><span className="section-kicker">{L(product.eyebrow, lang)}</span><h2>{product.title}</h2><p>{L(product.description, lang)}</p><div className="modal-features">{product.features.map((feature, index) => <span key={index}><Check size={14} /> {L(feature, lang)}</span>)}</div><div className="modal-price"><span>{L({ th: 'เริ่มต้นเพียง', en: 'Starting at just' }, lang)}</span><strong>{product.price}</strong></div><div className="modal-actions"><button className="outline-button" onClick={onPreview}><Play size={16} fill="currentColor" /> {L({ th: 'ดูตัวอย่างฟรี', en: 'Free Preview' }, lang)}</button><button className="primary-button" onClick={onUnlock}>{L({ th: 'ปลดล็อกคอร์ส', en: 'Unlock Course' }, lang)} <ArrowRight size={16} /></button></div></div></div></div>;
}

function PaymentModal({ lang, onClose, onConfirm }: { lang: Lang; onClose: () => void; onConfirm: () => void }) {
  return <div className="modal-backdrop" onClick={onClose}><div className="payment-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button><div className="payment-icon"><QrCode size={28} /></div><span className="section-kicker">SECURE CHECKOUT</span><h2>{L({ th: 'สแกนเพื่อเริ่มเรียน', en: 'Scan to Start Learning' }, lang)}</h2><p>{L({ th: 'สแกน QR PromptPay จำลอง แล้วคลิกยืนยันเพื่อปลดล็อกคลังเรียนทันที', en: 'Scan the demo PromptPay QR, then confirm to unlock your library instantly.' }, lang)}</p><div className="fake-qr"><QrCode size={128} strokeWidth={1.5} /><span>ARTHUR TUTOR</span></div><div className="payment-total"><span>{L({ th: 'ยอดชำระจำลอง', en: 'Demo total' }, lang)}</span><strong>฿199.00</strong></div><button className="primary-button full-button" onClick={onConfirm}>{L({ th: 'ยืนยันการชำระเงิน', en: 'Confirm Payment' }, lang)} <Check size={17} /></button><small className="secure-note"><LockKeyhole size={13} /> {L({ th: 'ปลอดภัยด้วยระบบชำระเงินเข้ารหัส', en: 'Secured with encrypted payment' }, lang)}</small></div></div>;
}

function CodeInputs() {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const focusAt = (index: number) => inputsRef.current[Math.max(0, Math.min(5, index))]?.focus();

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) return;
    if (clean.length > 1) {
      const spread = Array(6).fill('');
      clean.split('').slice(0, 6 - index).forEach((char, offset) => { spread[index + offset] = char; });
      setDigits(spread);
      focusAt(index + clean.length);
      return;
    }
    setDigits((current) => current.map((digit, position) => (position === index ? clean : digit)));
    if (index < 5) focusAt(index + 1);
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      setDigits((current) => {
        if (!current[index] && index > 0) focusAt(index - 1);
        return current.map((digit, position) => (position === index ? '' : digit));
      });
      if (digits[index] && index > 0) focusAt(index - 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      focusAt(index - 1);
    } else if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault();
      focusAt(index + 1);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const clean = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!clean) return;
    setDigits(Array(6).fill('').map((_, position) => clean[position] ?? ''));
    focusAt(clean.length);
  };

  return <div className="code-inputs">{digits.map((digit, index) => <input key={index} ref={(element) => { inputsRef.current[index] = element; }} value={digit} inputMode="numeric" autoComplete="one-time-code" maxLength={6} aria-label={`รหัสยืนยันหลักที่ ${index + 1}`} onChange={(event) => handleChange(index, event.target.value)} onKeyDown={(event) => handleKeyDown(index, event)} onPaste={handlePaste} onFocus={(event) => event.target.select()} />)}</div>;
}

function AuthModal({ mode, lang, onClose, onSwitch }: { mode: 'login' | 'signup'; lang: Lang; onClose: () => void; onSwitch: () => void }) {
  const [step, setStep] = useState<'form' | 'code'>('form');
  const [email, setEmail] = useState('');
  return <div className="modal-backdrop" onClick={onClose}><div className="auth-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button><div className="auth-side"><BrandMark size={46} /><span className="section-kicker">ARTHUR TUTOR</span><h3>{step === 'code' ? L({ th: 'เกือบเสร็จแล้ว', en: 'Almost there' }, lang) : L({ th: 'ทุกความฝัน\nเริ่มจากก้าวแรก', en: 'Every dream\nbegins with step one' }, lang)}</h3><p>{step === 'code' ? L({ th: 'ยืนยันตัวตนเพื่อเข้าสู่จักรวาลการเรียนรู้ของคุณ', en: 'Verify yourself to enter your learning universe' }, lang) : L({ th: 'เข้ามาเรียนรู้ ทดลอง และเติบโตไปพร้อมกัน', en: 'Come learn, experiment and grow together' }, lang)}</p><div className="auth-stars">✦ &nbsp; ✦ &nbsp; ✦</div></div><div className="auth-form">{step === 'form' ? <><span className="section-kicker">{mode === 'login' ? 'WELCOME BACK' : 'JOIN THE CLUB'}</span><h2>{mode === 'login' ? L({ th: 'กลับมาเรียนต่อกัน', en: 'Welcome back' }, lang) : L({ th: 'สร้างบัญชีของคุณ', en: 'Create your account' }, lang)}</h2><p>{mode === 'login' ? L({ th: 'เข้าสู่ระบบเพื่อไปต่อในเส้นทางของคุณ', en: 'Log in to continue on your path' }, lang) : L({ th: 'เริ่มต้นเส้นทางสู่คะแนนที่คุณภูมิใจ', en: 'Start your path to scores you are proud of' }, lang)}</p><label>{L({ th: 'อีเมลของคุณ', en: 'Your email' }, lang)}<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@email.com" /></label>{mode === 'login' && <label>{L({ th: 'รหัสผ่าน', en: 'Password' }, lang)}<input type="password" placeholder="••••••••" /></label>}<button className="primary-button full-button" onClick={() => setStep('code')}>{mode === 'login' ? L({ th: 'เข้าสู่ระบบ', en: 'Log in' }, lang) : L({ th: 'ส่งรหัสยืนยันไปที่อีเมล', en: 'Email me a code' }, lang)} <ArrowRight size={17} /></button><div className="auth-divider"><span>{L({ th: 'หรือ', en: 'or' }, lang)}</span></div><button className="social-login"><Mail size={17} /> {L({ th: 'ดำเนินการต่อด้วยอีเมล', en: 'Continue with email' }, lang)}</button><p className="switch-auth">{mode === 'login' ? L({ th: 'ยังไม่มีบัญชี?', en: "Don't have an account?" }, lang) : L({ th: 'มีบัญชีอยู่แล้ว?', en: 'Already have an account?' }, lang)} <button onClick={onSwitch}>{mode === 'login' ? L({ th: 'สมัครสมาชิก', en: 'Sign up' }, lang) : L({ th: 'เข้าสู่ระบบ', en: 'Log in' }, lang)}</button></p></> : <><div className="code-icon"><Mail size={21} /></div><span className="section-kicker">VERIFY YOUR EMAIL</span><h2>{L({ th: 'เช็กอินบ็อกซ์ของคุณ', en: 'Check your inbox' }, lang)}</h2><p>{L({ th: 'เราได้ส่งรหัส 6 หลักไปที่', en: 'We sent a 6-digit code to' }, lang)}<br /><strong>{email || 'you@email.com'}</strong></p><CodeInputs /><button className="primary-button full-button" onClick={onClose}>{L({ th: 'ยืนยันและเริ่มเรียน', en: 'Verify & Start Learning' }, lang)} <Check size={17} /></button><p className="device-note"><LockKeyhole size={14} /> {L({ th: '1 บัญชี ต่อ 1 อุปกรณ์เท่านั้น', en: '1 account per device only' }, lang)}</p><button className="resend-code">{L({ th: 'ส่งรหัสอีกครั้ง', en: 'Resend code' }, lang)}</button></>}</div></div></div>;
}

function ClassroomModal({ mastery, lang, onMasteryChange, onClose }: { mastery: number; lang: Lang; onMasteryChange: (value: number) => void; onClose: () => void }) {
  const [tab, setTab] = useState<'video' | 'flashcards' | 'quiz'>('video');
  const [playingVideo, setPlayingVideo] = useState(false);
  const tabs: { id: 'video' | 'flashcards' | 'quiz'; label: Loc; icon: typeof Play }[] = [
    { id: 'video', label: { th: 'วิดีโอ', en: 'Video' }, icon: Play },
    { id: 'flashcards', label: { th: 'Flashcards', en: 'Flashcards' }, icon: Layers3 },
    { id: 'quiz', label: { th: 'Quiz', en: 'Quiz' }, icon: Brain },
  ];
  return <div className="modal-backdrop" onClick={onClose}><div className="classroom-modal" onClick={(event) => event.stopPropagation()}><div className="classroom-modal-head"><div className="mini-brand"><BrandMark size={26} /> Arthur TUTOR <span className="live-label">{L({ th: 'ห้องเรียนตัวอย่าง', en: 'Demo Classroom' }, lang)}</span></div><button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button></div><div className="classroom-modal-body"><div className="classroom-main"><div className={`demo-content demo-${tab}`}>{tab === 'video' && (playingVideo
  ? <div className="demo-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/cfrnJW7HgoQ?autoplay=1&rel=0&playsinline=1" title="ตะลุยโจทย์วิทยาศาสตร์ ป.6 • เทคนิคตัดช้อยส์ไว" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
  : <button className="demo-video-cover" onClick={() => setPlayingVideo(true)} aria-label="เล่นวิดีโอ"><div className="demo-play"><Play size={25} fill="currentColor" /></div><div className="demo-watermark">student@email.com</div><span className="demo-chapter">{L({ th: 'บทเรียนตัวอย่าง', en: 'Sample lesson' }, lang)} · SCIENCE</span><h3>{L({ th: 'ตะลุยโจทย์วิทยาศาสตร์ ป.6 • เทคนิคตัดช้อยส์ไว', en: 'Grade 6 Science Drill • Smart Elimination Tricks' }, lang)}</h3></button>)}{tab === 'flashcards' && <div className="flashcard"><span className="flashcard-label">FLASHCARD 12 / 30</span><h3>{L({ th: 'ไมโทซิส (Mitosis) มีทั้งหมดกี่ระยะ?', en: 'How many phases does mitosis have?' }, lang)}</h3><button className="flip-button" onClick={() => onMasteryChange(Math.min(100, mastery + 3))}>{L({ th: 'พลิกดูเฉลย', en: 'Reveal answer' }, lang)} <RotateCardIcon /></button></div>}{tab === 'quiz' && <div className="quiz-card"><span className="flashcard-label">{L({ th: 'QUICK QUIZ · ข้อ 03/10', en: 'QUICK QUIZ · 03/10' }, lang)}</span><h3>{L({ th: 'ออร์แกเนลล์ใดทำหน้าที่สร้างพลังงานให้เซลล์?', en: 'Which organelle produces energy for the cell?' }, lang)}</h3><div className="quiz-options"><button onClick={() => onMasteryChange(Math.min(100, mastery + 3))}>A. Nucleus</button><button onClick={() => onMasteryChange(Math.min(100, mastery + 3))}>B. Mitochondria</button><button>C. Ribosome</button></div></div>}</div><div className="lesson-tabs">{tabs.map(({ id, label, icon: TabIcon }) => <button className={tab === id ? 'active' : ''} key={id} onClick={() => setTab(id)}><TabIcon size={20} /> {L(label, lang)}</button>)}</div></div><aside className="classroom-sidebar"><div className="sidebar-profile"><div className="mini-avatar">น</div><div><b>Nuttapong</b><small>{L({ th: 'นักเรียนของ Arthur', en: "Arthur's student" }, lang)}</small></div><CircleCheck size={17} /></div><div className="sidebar-mastery"><div><span>Mastery Score</span><strong>{mastery}%</strong></div><div className="mastery-bar"><span style={{ width: `${mastery}%` }} /></div><small>{L({ th: 'ดีมาก! เหลืออีกนิดเดียว', en: 'Great! Almost there' }, lang)}</small></div><div className="next-lessons"><span className="sidebar-label">{L({ th: 'บทเรียนถัดไป', en: 'Up next' }, lang)}</span><div className="next-lesson active"><span className="lesson-thumb"><Play size={13} fill="currentColor" /></span><span><b>Cell Division</b><small>12 {L({ th: 'นาที', en: 'min' }, lang)} · {L({ th: 'กำลังเรียน', en: 'now learning' }, lang)}</small></span><ChevronRight size={15} /></div><div className="next-lesson"><span className="lesson-thumb purple"><BookOpen size={13} /></span><span><b>DNA &amp; Genetics</b><small>18 {L({ th: 'นาที', en: 'min' }, lang)} · {L({ th: 'บทถัดไป', en: 'next lesson' }, lang)}</small></span><ChevronRight size={15} /></div><div className="next-lesson"><span className="lesson-thumb yellow"><Brain size={13} /></span><span><b>Quick Quiz #04</b><small>10 {L({ th: 'ข้อ', en: 'items' }, lang)} · {L({ th: 'แบบทดสอบ', en: 'quiz' }, lang)}</small></span><ChevronRight size={15} /></div></div></aside></div></div></div>;
}

function RotateCardIcon() {
  return <span className="rotate-icon">↻</span>;
}

export default App;
