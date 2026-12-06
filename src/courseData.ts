import type { Loc } from './i18n';

export interface CatalogCourse {
  code: string;
  grade: 'primary' | 'junior' | 'senior';
  level: string;
  title: Loc;
  description: Loc;
  subject: 'science' | 'math';
  price: number;
  sessions: number;
  lessons: Loc[];
  accent: 'cyan' | 'yellow' | 'violet' | 'green';
}

const primaryLevels = ['ป.1', 'ป.2', 'ป.3', 'ป.4', 'ป.5', 'ป.6'];

export const catalogCourses: CatalogCourse[] = [
  {
    code: 'AT-SP1', grade: 'primary', level: 'ป.1', subject: 'science', accent: 'cyan', price: 490, sessions: 12,
    title: { th: 'วิทยาศาสตร์พื้นฐาน ป.1', en: 'Primary Science P.1' },
    description: { th: 'เริ่มต้นสำรวจโลกด้วยการสังเกตและตั้งคำถาม พร้อมกิจกรรมทดลองสนุกทุกบท', en: 'Start exploring the world through observation and questions, with a fun activity every chapter.' },
    lessons: [
      { th: 'สิ่งมีชีวิตรอบตัวเรา', en: 'Living things around us' },
      { th: 'ร่างกายของเรา', en: 'Our body' },
      { th: 'แสง เสียง และการรับรู้', en: 'Light, sound & senses' },
      { th: 'โลก ดวงจันทร์ และดวงดาว', en: 'Earth, moon & stars' },
    ],
  },
  {
    code: 'AT-MP1', grade: 'primary', level: 'ป.1', subject: 'math', accent: 'yellow', price: 490, sessions: 12,
    title: { th: 'คณิตศาสตร์พื้นฐาน ป.1', en: 'Primary Maths P.1' },
    description: { th: 'วางรากฐานตัวเลขและการคิดคำนวณด้วยวิธีเข้าใจง่าย เห็นภาพจริงทุกขั้นตอน', en: 'Build number sense step by step with visual, easy-to-follow lessons.' },
    lessons: [
      { th: 'จำนวนและการนับ', en: 'Numbers & counting' },
      { th: 'การบวกลบไม่เกิน 100', en: 'Addition & subtraction to 100' },
      { th: 'รูปเรขาคณิตพื้นฐาน', en: 'Basic shapes' },
      { th: 'การวัดและการเปรียบเทียบ', en: 'Measuring & comparing' },
    ],
  },
  {
    code: 'AT-SP2', grade: 'primary', level: 'ป.2', subject: 'science', accent: 'cyan', price: 490, sessions: 12,
    title: { th: 'วิทยาศาสตร์พื้นฐาน ป.2', en: 'Primary Science P.2' },
    description: { th: 'จำแนกสิ่งมีชีวิต ทดลองแม่เหล็ก และเข้าใจน้ำ-อากาศ ผ่านการทดลองจริง', en: 'Classify living things, play with magnets and understand water and air by experimenting.' },
    lessons: [
      { th: 'สิ่งมีชีวิตและสิ่งไม่มีชีวิต', en: 'Living vs non-living' },
      { th: 'พืชและสัตว์ในท้องถิ่น', en: 'Local plants & animals' },
      { th: 'แม่เหล็กและการดูดึง', en: 'Magnets & attraction' },
      { th: 'น้ำ ไอน้ำ และอากาศ', en: 'Water, steam & air' },
    ],
  },
  {
    code: 'AT-MP2', grade: 'primary', level: 'ป.2', subject: 'math', accent: 'yellow', price: 490, sessions: 12,
    title: { th: 'คณิตศาสตร์พื้นฐาน ป.2', en: 'Primary Maths P.2' },
    description: { th: 'ต่อยอดการคูณหารและเศษส่วนเบื้องต้น พร้อมเทคนิคจำสูตรคูณแบบไม่ท่องจำ', en: 'Level up multiplication, division and early fractions — no rote memorising needed.' },
    lessons: [
      { th: 'การคูณพื้นฐาน', en: 'Basic multiplication' },
      { th: 'การหารและการแบ่งกลุ่ม', en: 'Division & grouping' },
      { th: 'เศษส่วนเบื้องต้น', en: 'Intro to fractions' },
      { th: 'เวลา เงิน และกราฟ', en: 'Time, money & graphs' },
    ],
  },
  {
    code: 'AT-SP3', grade: 'primary', level: 'ป.3', subject: 'science', accent: 'green', price: 540, sessions: 14,
    title: { th: 'วิทยาศาสตร์พื้นฐาน ป.3', en: 'Primary Science P.3' },
    description: { th: 'ออกเดินทางสู่ระบบสุริยะและโลกของแรง พร้อมโครงงานวิทย์เล่มแรกในชีวิต', en: 'Journey to the solar system and the world of forces, plus a first mini science project.' },
    lessons: [
      { th: 'วัสดุรอบตัวและสมบัติของวัสดุ', en: 'Materials & properties' },
      { th: 'แรงและการเคลื่อนที่', en: 'Forces & motion' },
      { th: 'ระบบสุริยะของเรา', en: 'Our solar system' },
      { th: 'การอยู่รอดของสัตว์', en: 'Animal survival' },
    ],
  },
  {
    code: 'AT-MP3', grade: 'primary', level: 'ป.3', subject: 'math', accent: 'yellow', price: 540, sessions: 14,
    title: { th: 'คณิตศาสตร์พื้นฐาน ป.3', en: 'Primary Maths P.3' },
    description: { th: 'เก่งคูณหารยาว เข้าใจทศนิยมและมุม พร้อมโจทย์ประยุกต์ชวนคิดทุกบท', en: 'Master long multiplication and division, decimals and angles with thinking problems.' },
    lessons: [
      { th: 'การคูณและการหารยาว', en: 'Multiplication & long division' },
      { th: 'ทศนิยมพื้นฐาน', en: 'Basic decimals' },
      { th: 'มุมและรูปเรขาคณิต', en: 'Angles & geometry' },
      { th: 'การวัดความยาว น้ำหนัก ความจุ', en: 'Length, weight & capacity' },
    ],
  },
  {
    code: 'AT-SP4', grade: 'primary', level: 'ป.4', subject: 'science', accent: 'cyan', price: 540, sessions: 14,
    title: { th: 'วิทยาศาสตร์พื้นฐาน ป.4', en: 'Primary Science P.4' },
    description: { th: 'สำรวจร่างกายมนุษย์ วัฏจักรน้ำ และเล่นกับแสงเงา ผ่านการทดลองที่ออกแบบเองได้', en: 'Explore the human body, the water cycle and light and shadows with DIY experiments.' },
    lessons: [
      { th: 'ร่างกายมนุษย์และการดูแลสุขภาพ', en: 'Human body & health' },
      { th: 'วัฏจักรน้ำ', en: 'The water cycle' },
      { th: 'อากาศและกาลอากาศ', en: 'Weather & climate' },
      { th: 'แสงและเงา', en: 'Light & shadows' },
    ],
  },
  {
    code: 'AT-MP4', grade: 'primary', level: 'ป.4', subject: 'math', accent: 'yellow', price: 540, sessions: 14,
    title: { th: 'คณิตศาสตร์พื้นฐาน ป.4', en: 'Primary Maths P.4' },
    description: { th: 'จัดการจำนวนหลักหมื่น เศษส่วนเทียบเท่า และหาพื้นที่รูปเรขาคณิตได้มั่นใจ', en: 'Handle ten-thousands, equivalent fractions and areas with confidence.' },
    lessons: [
      { th: 'จำนวนหลักหมื่น', en: 'Ten-thousands' },
      { th: 'เศษส่วนเทียบเท่า', en: 'Equivalent fractions' },
      { th: 'มุม สามเหลี่ยม และสี่เหลี่ยม', en: 'Angles, triangles & quadrilaterals' },
      { th: 'การหาพื้นที่รูปเรขาคณิต', en: 'Area of shapes' },
    ],
  },
  {
    code: 'AT-SP5', grade: 'primary', level: 'ป.5', subject: 'science', accent: 'violet', price: 590, sessions: 16,
    title: { th: 'วิทยาศาสตร์พื้นฐาน ป.5', en: 'Primary Science P.5' },
    description: { th: 'ลงลึกระบบร่างกาย ต่อวงจรไฟฟ้า และเดินทางสู่ดวงดาวด้วยโมเดลของตัวเอง', en: 'Dig into body systems, build circuits and reach for the stars with your own models.' },
    lessons: [
      { th: 'ระบบร่างกายมนุษย์', en: 'Human body systems' },
      { th: 'สิ่งมีชีวิตและถิ่นอาศัย', en: 'Habitats' },
      { th: 'ไฟฟ้าและวงจร', en: 'Electricity & circuits' },
      { th: 'ดวงดาวและกาแล็กซี', en: 'Stars & galaxies' },
    ],
  },
  {
    code: 'AT-MP5', grade: 'primary', level: 'ป.5', subject: 'math', accent: 'yellow', price: 590, sessions: 16,
    title: { th: 'คณิตศาสตร์พื้นฐาน ป.5', en: 'Primary Maths P.5' },
    description: { th: 'จัดเต็มเศษส่วน ทศนิยม ร้อยละ และปริมาตร พร้อมเทคนิคคิดเร็วสำหรับข้อสอบ', en: 'Full coverage of fractions, decimals, percentages and volume with exam speed tricks.' },
    lessons: [
      { th: 'เศษส่วนและจำนวนคละ', en: 'Fractions & mixed numbers' },
      { th: 'ทศนิยมและร้อยละ', en: 'Decimals & percentages' },
      { th: 'ปริมาตรรูปเรขาคณิต', en: 'Volume' },
      { th: 'อัตราส่วนและการหาเฉลี่ย', en: 'Ratio & averages' },
    ],
  },
  {
    code: 'AT-SP6', grade: 'primary', level: 'ป.6', subject: 'science', accent: 'green', price: 590, sessions: 16,
    title: { th: 'วิทยาศาสตร์พื้นฐาน ป.6', en: 'Primary Science P.6' },
    description: { th: 'ปิดจบประถมอย่างมั่นใจ ทบทวนทุกหมวดและต่อยอดสู่วิทย์ ม.ต้นได้อย่างราบรื่น', en: 'Finish primary school strong — revise every strand and glide into lower secondary.' },
    lessons: [
      { th: 'ระบบนิเวศและสิ่งแวดล้อม', en: 'Ecosystems & environment' },
      { th: 'แรงและเครื่องกลอย่างง่าย', en: 'Forces & simple machines' },
      { th: 'โลกและอวกาศลึก', en: 'Earth & deep space' },
      { th: 'เตรียมพร้อมสู่วิทย์ ม.ต้น', en: 'Prepping for lower secondary' },
    ],
  },
  {
    code: 'AT-MP6', grade: 'primary', level: 'ป.6', subject: 'math', accent: 'yellow', price: 590, sessions: 16,
    title: { th: 'คณิตศาสตร์พื้นฐาน ป.6', en: 'Primary Maths P.6' },
    description: { th: 'รวมพลอัตราส่วน ร้อยละ ความเร็ว และความน่าจะเป็น พร้อมแนวข้อสอบเข้า ม.1', en: 'Ratio, percentage, speed and probability — plus entrance-exam style practice.' },
    lessons: [
      { th: 'อัตราส่วน ร้อยละ และสัดส่วน', en: 'Ratio, percent & proportion' },
      { th: 'พื้นที่ผิวและปริมาตร', en: 'Surface area & volume' },
      { th: 'ความเร็วและการเคลื่อนที่', en: 'Speed & motion' },
      { th: 'ความน่าจะเป็นเบื้องต้น', en: 'Intro to probability' },
    ],
  },
  {
    code: 'AT-SJ', grade: 'junior', level: 'ม.ต้น', subject: 'science', accent: 'violet', price: 990, sessions: 20,
    title: { th: 'วิทยาศาสตร์ครบเครื่อง ม.ต้น', en: 'Complete Lower-Secondary Science' },
    description: { th: 'รวมพลทุกหมวดวิทย์ ม.ต้น ตั้งแต่เซลล์จนถึงอะตอม พร้อมแนวข้อสอบเข้า ม.4', en: 'Every lower-secondary strand from cells to atoms, with grade-10 entrance practice.' },
    lessons: [
      { th: 'เซลล์และพันธุกรรมพื้นฐาน', en: 'Cells & basic genetics' },
      { th: 'ระบบร่างกายมนุษย์', en: 'Human body systems' },
      { th: 'แรง การเคลื่อนที่ และพลังงาน', en: 'Forces, motion & energy' },
      { th: 'อะตอมและปฏิกิริยาเคมีเบื้องต้น', en: 'Atoms & basic reactions' },
    ],
  },
  {
    code: 'AT-MJ', grade: 'junior', level: 'ม.ต้น', subject: 'math', accent: 'yellow', price: 990, sessions: 20,
    title: { th: 'คณิตศาสตร์เข้มข้น ม.ต้น', en: 'Intensive Lower-Secondary Maths' },
    description: { th: 'จัดระเบียบพีชคณิต เรขาคณิต และฟังก์ชัน ให้พร้อมลุยโจทย์ข้อสอบเข้า ม.4', en: 'Organise algebra, geometry and functions to face entrance exams with ease.' },
    lessons: [
      { th: 'จำนวนจริงและเลขยกกำลัง', en: 'Real numbers & exponents' },
      { th: 'พหุนามและการแยกตัวประกอบ', en: 'Polynomials & factoring' },
      { th: 'ฟังก์ชันและกราฟ', en: 'Functions & graphs' },
      { th: 'ทฤษฎีบทพีทาโกรัสและเรขาคณิต', en: 'Pythagoras & geometry' },
    ],
  },
  {
    code: 'AT-SS', grade: 'senior', level: 'ม.ปลาย', subject: 'science', accent: 'cyan', price: 1290, sessions: 24,
    title: { th: 'ฟิสิกส์-เคมี-ชีว เตรียม TCAS', en: 'Physics-Chem-Bio for TCAS' },
    description: { th: 'สรุปทุกเนื้อหาสำคัญ ม.ปลาย แบบตรงประเด็น พร้อมเทคนิคเก็บคะแนน TCAS วิทย์', en: 'Focused summaries of every upper-secondary strand with TCAS scoring tactics.' },
    lessons: [
      { th: 'กลศาสตร์และไฟฟ้า', en: 'Mechanics & electricity' },
      { th: 'สารและปฏิกิริยาเคมี', en: 'Substances & reactions' },
      { th: 'ระบบนิเวศและพันธุกรรม', en: 'Ecosystems & heredity' },
      { th: 'ตะลุยโจทย์ TCAS วิทย์', en: 'TCAS problem drill' },
    ],
  },
  {
    code: 'AT-MS', grade: 'senior', level: 'ม.ปลาย', subject: 'math', accent: 'green', price: 1290, sessions: 24,
    title: { th: 'คณิตศาสตร์ ม.ปลาย เตรียมสอบ', en: 'Upper-Secondary Maths for Exams' },
    description: { th: 'เก็บครบทุกพันธุศาสตร์คณิต ม.ปลาย จากลอการิทึมถึงความน่าจะเป็น พร้อมเฉลยละเอียด', en: 'All upper-secondary maths from logarithms to probability, fully worked solutions.' },
    lessons: [
      { th: 'ฟังก์ชันเลขชี้กำลังและลอการิทึม', en: 'Exponential & logarithmic functions' },
      { th: 'ตรีโกณมิติ', en: 'Trigonometry' },
      { th: 'เมทริกซ์และเวกเตอร์', en: 'Matrices & vectors' },
      { th: 'สถิติและความน่าจะเป็น', en: 'Statistics & probability' },
    ],
  },
];

export const primaryLevelLabels = primaryLevels;
