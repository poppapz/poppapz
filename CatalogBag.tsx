import { useState } from 'react';
import { BookOpen, Check, GraduationCap, Plus, Rocket, School, Search, ShoppingBag, TrendingUp, User, X } from 'lucide-react';
import type { CatalogCourse } from './courseData';
import { catalogCourses } from './courseData';
import { L, type Lang, type Loc } from './i18n';

export interface BagItem {
  code: string;
  title: Loc;
  level: string;
  price: number;
  format: 'video' | 'live';
}

const accentLabel: Record<CatalogCourse['accent'], string> = {
  cyan: 'book-cyan',
  yellow: 'book-yellow',
  violet: 'book-violet',
  green: 'book-green',
};

export function CourseCatalog({ lang, onAddToBag, onOpenDetail }: { lang: Lang; onAddToBag: (course: CatalogCourse, format: 'video' | 'live', source: HTMLElement | null) => void; onOpenDetail: (course: CatalogCourse) => void }) {
  const [gradeTab, setGradeTab] = useState<'all' | 'primary' | 'junior' | 'senior'>('all');
  const [primaryLevel, setPrimaryLevel] = useState<string | null>(null);

  const levels = ['ป.1', 'ป.2', 'ป.3', 'ป.4', 'ป.5', 'ป.6'];
  const gradeTabs: { key: typeof gradeTab; label: string }[] = [
    { key: 'all', label: lang === 'th' ? 'ทั้งหมด' : 'All' },
    { key: 'primary', label: lang === 'th' ? 'ประถมศึกษา (ป.1 - ป.6)' : 'Primary (P.1 - P.6)' },
    { key: 'junior', label: lang === 'th' ? 'ม.ต้น' : 'Lower Secondary' },
    { key: 'senior', label: lang === 'th' ? 'ม.ปลาย' : 'Upper Secondary' },
  ];

  const zoneTitle: Record<'primary' | 'junior' | 'senior', { th: string; en: string }> = {
    primary: { th: 'ประถมศึกษา (ป.1 - ป.6)', en: 'Primary (P.1 - P.6)' },
    junior: { th: 'ม.ต้น', en: 'Lower Secondary' },
    senior: { th: 'ม.ปลาย', en: 'Upper Secondary' },
  };
  const zones: ('primary' | 'junior' | 'senior')[] = gradeTab === 'all'
    ? ['primary', 'junior', 'senior']
    : [gradeTab];
  const filterByGrade = (grade: 'primary' | 'junior' | 'senior') =>
    catalogCourses.filter((course) => {
      if (course.grade !== grade) return false;
      return gradeTab !== 'primary' || grade !== 'primary' || !primaryLevel || course.level === primaryLevel;
    });

  return (
    <div className="catalog">
      <div className="catalog-tabs">
        {gradeTabs.map((tab) => (
          <button key={tab.key} className={gradeTab === tab.key ? 'active' : ''} onClick={() => { setGradeTab(tab.key); setPrimaryLevel(null); }}>{tab.label}</button>
        ))}
      </div>
      {gradeTab === 'primary' && (
        <div className="catalog-sublevels">
          <span>{lang === 'th' ? 'เลือกชั้นเรียน:' : 'Pick a grade:'}</span>
          {levels.map((level) => (
            <button key={level} className={primaryLevel === level ? 'active' : ''} onClick={() => setPrimaryLevel(primaryLevel === level ? null : level)}>{level}</button>
          ))}
        </div>
      )}
      {zones.map((zone, zoneIndex) => {
        const zoneCourses = filterByGrade(zone);
        if (zoneCourses.length === 0) return null;
        return (
          <div key={zone} className={`catalog-zone ${zoneIndex > 0 ? 'zone-spaced' : ''}`}>
            <div className="zone-heading">
              <h3>{lang === 'th' ? zoneTitle[zone].th : zoneTitle[zone].en}</h3>
              <span className="zone-underline" />
            </div>
            <div className="catalog-grid">
              {zoneCourses.map((course) => (
                <CourseBook key={course.code} course={course} lang={lang} onAddToBag={onAddToBag} onOpenDetail={onOpenDetail} />
              ))}
            </div>
          </div>
        );
      })}
      {zones.every((zone) => filterByGrade(zone).length === 0) && (
        <p className="catalog-empty">{lang === 'th' ? 'ยังไม่มีคอร์สในชั้นนี้ เลือกชั้นอื่นดูนะ' : 'No courses for this grade yet — try another one.'}</p>
      )}
    </div>
  );
}

function CourseBook({ course, lang, onAddToBag, onOpenDetail }: { course: CatalogCourse; lang: Lang; onAddToBag: (course: CatalogCourse, format: 'video' | 'live', source: HTMLElement | null) => void; onOpenDetail: (course: CatalogCourse) => void }) {
  return (
    <article className={`course-book ${accentLabel[course.accent]}`} onClick={() => onOpenDetail(course)}>
      <span className="book-spine" />
      <div className="book-top">
        <span className="book-code">{course.code}</span>
        <span className="book-level">{course.level}</span>
      </div>
      <div className="book-cover-art"><GraduationCap size={30} /></div>
      <h3>{L(course.title, lang)}</h3>
      <p className="book-desc">{L(course.description, lang)}</p>
      <div className="book-bottom">
        <strong>฿{course.price.toLocaleString()}</strong>
        <button className="book-add" onClick={(event) => { event.stopPropagation(); onAddToBag(course, 'video', event.currentTarget); }} aria-label="Add to learning bag">
          <Plus size={15} /> {lang === 'th' ? 'ใส่กระเป๋า' : 'Add to Bag'}
        </button>
      </div>
    </article>
  );
}

export function QuickPreview({ course, lang, onClose, onFullDetail, onAddToBag }: { course: CatalogCourse; lang: Lang; onClose: () => void; onFullDetail: () => void; onAddToBag: (format: 'video' | 'live', source: HTMLElement | null) => void }) {
  return (
    <div className="quick-preview" role="dialog">
      <div className="quick-preview-inner">
        <div className="quick-preview-thumb"><GraduationCap size={26} /></div>
        <div className="quick-preview-body">
          <span className="book-code">{course.code} · {course.level}</span>
          <h3>{L(course.title, lang)}</h3>
          <p>{lang === 'th' ? 'สอนโดย ครูพี่อาเธอร์' : 'Taught by Arthur'} — {L(course.description, lang)}</p>
          <div className="quick-preview-actions">
            <button className="primary-button" onClick={onFullDetail}>{lang === 'th' ? 'ดูรายละเอียดคอร์สนี้' : 'See Full Course Details'}</button>
            <button className="outline-button" onClick={() => onAddToBag('video', null)}><Plus size={15} /> {lang === 'th' ? 'ใส่กระเป๋าเรียน' : 'Add to Bag'}</button>
          </div>
        </div>
        <button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={15} /></button>
      </div>
    </div>
  );
}

export function CourseDetailModal({ course, lang, onClose, onAddToBag, onEnroll }: { course: CatalogCourse; lang: Lang; onClose: () => void; onAddToBag: (format: 'video' | 'live', source: HTMLElement | null) => void; onEnroll: () => void }) {
  const [format, setFormat] = useState<'video' | 'live'>('video');
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="detail-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button>
        <div className={`detail-cover ${accentLabel[course.accent]}`}>
          <span className="detail-cover-code">{course.code}</span>
          <GraduationCap size={54} />
          <strong>{L(course.title, lang)}</strong>
          <span className="detail-cover-level">{course.level}</span>
        </div>
        <div className="detail-body">
          <h2>{L(course.title, lang)}</h2>
          <div className="detail-info-grid">
            <div><School size={15} /><small>{lang === 'th' ? 'สถาบันกวดวิชา' : 'Institute'}</small><b>Arthur TUTOR</b></div>
            <div><User size={15} /><small>{lang === 'th' ? 'สอนโดย' : 'Instructor'}</small><b>{lang === 'th' ? 'ครูพี่อาเธอร์' : 'Arthur'}</b></div>
            <div><BookOpen size={15} /><small>{lang === 'th' ? 'จำนวนครั้งที่เรียน' : 'Sessions'}</small><b>{lang === 'th' ? `${course.sessions} ครั้ง` : `${course.sessions} sessions`}</b></div>
          </div>
          <h4>{lang === 'th' ? 'เนื้อหาในคอร์สนี้' : 'What you will learn'}</h4>
          <ul className="detail-lessons">
            {course.lessons.map((lesson, index) => (
              <li key={index}><Check size={14} /> {L(lesson, lang)}</li>
            ))}
          </ul>
          <div className="detail-formats">
            <span>{lang === 'th' ? 'รูปแบบการเรียน:' : 'Study format:'}</span>
            <button className={format === 'video' ? 'active' : ''} onClick={() => setFormat('video')}>{lang === 'th' ? 'วิดีโอเรียนซ้ำได้' : 'Recorded video'}</button>
            <button className={format === 'live' ? 'active' : ''} onClick={() => setFormat('live')}>{lang === 'th' ? 'สดกลุ่มเล็ก' : 'Small-group live'}</button>
          </div>
          <div className="detail-footer">
            <div className="detail-price"><small>{lang === 'th' ? 'ราคาคอร์ส' : 'Course price'}</small><strong>฿{course.price.toLocaleString()}</strong></div>
            <div className="detail-actions">
              <button className="outline-button" onClick={(event) => onAddToBag(format, event.currentTarget)}><Plus size={15} /> {lang === 'th' ? 'เพิ่มลงกระเป๋าเรียน' : 'Add to Bag'}</button>
              <button className="primary-button" onClick={onEnroll}>{lang === 'th' ? 'สมัครเรียนเลย' : 'Enroll Now'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BagDrawer({ items, lang, step, onStepChange, onRemove, onClose }: { items: BagItem[]; lang: Lang; step: number; onStepChange: (step: number) => void; onRemove: (code: string) => void; onClose: () => void }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const steps = [lang === 'th' ? 'กระเป๋าเรียน' : 'Bag', lang === 'th' ? 'เลือกวิธีชำระเงิน' : 'Payment', lang === 'th' ? 'สรุปรายการ' : 'Summary'];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="bag-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="bag-head">
          <span className="bag-title"><ShoppingBag size={19} /> {lang === 'th' ? 'กระเป๋าเรียนของฉัน' : 'My Learning Bag'}</span>
          <button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={16} /></button>
        </div>
        <div className="bag-steps">
          {steps.map((label, index) => (
            <button key={label} className={step === index ? 'active' : ''} onClick={() => onStepChange(index)}><i>{index + 1}</i>{label}</button>
          ))}
        </div>
        <div className="bag-list">
          {items.length === 0 && <p className="bag-empty">{lang === 'th' ? 'ยังไม่มีคอร์สในกระเป๋า เลือกคอร์สที่ชอบได้เลย' : 'Your bag is empty — go pick a course!'}</p>}
          {items.map((item) => (
            <div className="bag-item" key={item.code}>
              <span className="bag-item-icon"><BookOpen size={16} /></span>
              <div><b>{L(item.title, lang)}</b><small>{item.code} · {item.level} · {item.format === 'video' ? (lang === 'th' ? 'วิดีโอ' : 'Video') : (lang === 'th' ? 'สด' : 'Live')}</small></div>
              <strong>฿{item.price.toLocaleString()}</strong>
              <button className="bag-remove" onClick={() => onRemove(item.code)} aria-label="Remove"><X size={14} /></button>
            </div>
          ))}
        </div>
        {step === 1 && (
          <div className="bag-payment">
            <p>{lang === 'th' ? 'ช่องทางชำระเงินที่รองรับ (แอดมินยืนยันสลิปให้ทันที):' : 'Supported payment channels (admin verifies your slip):'}</p>
            <div className="bag-payment-options">
              <span>{lang === 'th' ? 'พร้อมเพย์' : 'PromptPay'}</span>
              <span>{lang === 'th' ? 'โอนเข้าบัญชี' : 'Bank transfer'}</span>
              <span>{lang === 'th' ? 'บัตรเครดิต' : 'Credit card'}</span>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="bag-summary">
            <div><span>{lang === 'th' ? 'จำนวนคอร์ส' : 'Courses'}</span><b>{items.length}</b></div>
            <div><span>{lang === 'th' ? 'รวมทั้งสิ้น' : 'Total'}</span><b>฿{total.toLocaleString()}</b></div>
          </div>
        )}
        <div className="bag-footer">
          <div className="bag-total"><span>{lang === 'th' ? 'รวมทั้งสิ้น' : 'Total'}</span><strong>฿{total.toLocaleString()}</strong></div>
          <a className="primary-button bag-confirm" href="https://line.me/ti/p/~@bakaarthur" target="_blank" rel="noreferrer">
            <Rocket size={16} /> {lang === 'th' ? 'ยืนยันและติดต่อแอดมิน (LINE)' : 'Confirm via Admin (LINE)'}
          </a>
        </div>
      </div>
    </div>
  );
}

export function SearchModal({ lang, onClose, onOpenCourse }: { lang: Lang; onClose: () => void; onOpenCourse: (course: CatalogCourse) => void }) {
  const [query, setQuery] = useState('');

  const trending: { label: string; query: string }[] = [
    { label: 'แคมเปญพิเศษ คอร์สสุดคุ้ม 99 บาท!', query: '99' },
    { label: 'คอร์สเรียนทั้งหมด (ป.1 - ม.ปลาย)', query: 'AT-' },
    { label: 'วิทยาศาสตร์พื้นฐาน ป.1 - ป.6 (เตรียมสอบเข้า ม.1)', query: 'วิทยาศาสตร์พื้นฐาน' },
    { label: 'คณิตศาสตร์และวิทยาศาสตร์ ม.ต้น', query: 'ม.ต้น' },
    { label: 'ติวเข้มฟิสิกส์ เคมี ชีวะ ม.ปลาย', query: 'ม.ปลาย' },
  ];

  const q = query.trim().toLowerCase();
  const results = q
    ? catalogCourses.filter((course) =>
        [course.code, course.level, L(course.title, 'th'), L(course.title, 'en'), L(course.description, 'th'), L(course.description, 'en'), course.grade,
          course.grade === 'primary' ? 'ประถม' : course.grade === 'junior' ? 'ม.ต้น มัธยมต้น' : 'ม.ปลาย มัธยมปลาย',
          course.subject === 'science' ? 'วิทย์ วิทยาศาสตร์ science' : 'คณิต คณิตศาสตร์ math maths'].join(' ').toLowerCase().includes(q))
    : [];

  return (
    <div className="modal-backdrop search-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="ปิด"><X size={19} /></button>
        <span className="section-kicker">SEARCH ARTHUR TUTOR</span>
        <h2>{lang === 'th' ? 'ค้นหาคอร์สเรียน หรือบทความต่างๆ' : 'Search courses & articles'}</h2>
        <div className="search-modal-box">
          <Search size={22} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={lang === 'th' ? 'พิมพ์คำที่ต้องการค้นหาได้เลย...' : 'Type what you are looking for...'}
          />
          <button className="search-submit" onClick={() => setQuery(query.trim())}>{lang === 'th' ? 'ค้นหา' : 'Search'}</button>
        </div>
        {q && (
          <div className="search-results">
            {results.length === 0 && <p className="search-no-result">{lang === 'th' ? 'ไม่พบคอร์สที่ตรงกับคำค้น ลองคำอื่นดูนะ' : 'No matching courses — try another keyword.'}</p>}
            {results.map((course) => (
              <button key={course.code} className="search-result-item" onClick={() => { onClose(); onOpenCourse(course); }}>
                <span className="search-result-icon"><GraduationCap size={17} /></span>
                <span><b>{L(course.title, lang)}</b><small>{course.code} · {course.level}</small></span>
                <strong>฿{course.price.toLocaleString()}</strong>
              </button>
            ))}
          </div>
        )}
        {!q && (
          <div className="search-trending">
            <h4>{lang === 'th' ? 'คอร์สเรียนและหน้าที่คนค้นหาเยอะที่สุด' : 'Most searched courses & pages'}</h4>
            {trending.map((item) => (
              <button key={item.label} className="trending-item" onClick={() => setQuery(item.query)}>
                <TrendingUp size={15} /> {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function RocketFly({ flight }: { flight: { from: { x: number; y: number }; to: { x: number; y: number } } }) {
  const { from, to } = flight;

  return (
    <div className="rocket-layer" aria-hidden="true">
      <span
        className="flying-rocket"
        style={{ left: from.x, top: from.y, '--dx': `${to.x - from.x}px`, '--dy': `${to.y - from.y}px` } as React.CSSProperties}
      >
        <span className="rocket-tail" />
        <Rocket size={26} />
      </span>
    </div>
  );
}
