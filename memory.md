# Project memory

## Product intent & audience

- Arthur TUTOR e-learning platform + digital product store for Thai exam-prep students (ม.1, ม.4, IJSO, สอวน., TCAS, Gifted/EP).
- Slogan: "Teach with Passion"; secondary: "Every Dream Matters. Every student has the potential to shine."
- Core features: course/video sales, digital storefront (3 product models), simulated auth + mastery classroom, founder profile, reviews, FAQ, floating support widget.
- Founded by ครูพี่อาเธอร์, Chula A-Plus ชลบุรี; 17+ yrs teaching, 450k+ followers, lecturer across 31 provinces.

## Brand personality & voice

- Motivational, trustworthy, science-expert tone; Thai-first copy throughout.
- Emphasis on real understanding (5E teaching system), targeted exam prep, weakness analysis, anytime review.
- Quote identity: "ไม่มีเด็กคนไอนไม่เก่ง มีเพียงเด็กที่ยังไม่ค้นพบศักยภาพของตัวเอง"

## Visual design & UX direction

- Theme: Space Navy (dark blue background) with purple, cyan, and yellow accents.
- Smooth fade-in scroll animations across sections.
- Single-page layout with modal overlays (login/register, product detail, free preview, QR PromptPay, classroom, flashcards, quiz).
- Hero: auto-slider (4 slides, 4s interval, dot indicators) + large search bar with yellow search button.
- Storefront: filter tabs by exam field (ทั้งหมด / ม.1 / ม.4 / IJSO-สอวน. / TCAS); 3 product models with price tiers.
- Classroom: watermarked video, flashcard flip mode, quiz mode, mastery score bar with weakness analysis.
- Founder section: circular/rounded image frame with floating science icons, stat highlights, quote box, social link button.
- Trust zone: 4 highlight cards, 3 review cards with 5-star ratings + exam-passed badges, 3-step start guide.
- FAQ accordion (4 items) + footer with contact info.
- Floating support widget (bottom-right): headphone icon + green status dot; expands to LINE chat, call, urgent issue form.

## Decisions, constraints & rationale

- Framework: vite-react; JSX + Tailwind CSS + Lucide React icons only — no extra UI packages.
- Use `@/` path alias for all project module imports.
- Auth (6-digit email verification, 1-device limit), QR PromptPay payment, and classroom access are simulated for demo — no real backend.
- Single-page approach chosen for initial build; modals stack and close in order.
- Contact channels: LINE @bakaarthur, tel 086-552-0083, Facebook Arthurtutor123.

## Open questions & assumptions

- Founder image source/asset not yet confirmed in repo — may need upload or placeholder.
- No persistence layer: user progress, mastery scores, and purchases reset on reload.
- Multi-page routing vs single-page modal flow may be revisited as feature set grows.
- Real payment integration (PromptPay), email verification, and anti-screen-record watermarking are future concerns beyond current demo scope.