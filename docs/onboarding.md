# Onboarding — สำหรับคนที่ pull โค้ดหลัง refactor

## เริ่มงาน

```bash
git checkout develop
git fetch origin && git status -sb     # ขึ้น "behind" = มี commit ใหม่บน remote → pull ก่อนแก้ไฟล์ (ทำทุกครั้งที่เริ่มงาน)
git pull --ff-only origin develop
npm install                      # สำคัญ: มี dependency ใหม่ (typescript, prettier, husky, lint-staged)
cp .env.example .env.local       # ถ้ายังไม่มี — เพิ่ม CONTENT_LIVE_MODE ถ้าต้องการเห็นข้อมูลสด
npm run dev
```

ก่อนเปิด PR: `npm run lint && npm run typecheck && npm run build && npm start` แล้ว `npm run check:seo -- http://localhost:3000`
commit: **1 งาน = 1 commit**
เปลี่ยนกฎ/ชื่อ/path/API/วิธีทำงาน: ไล่แก้ทุกที่ที่อ้างถึง (โค้ด, `docs/*` + PDF, README, test) ใน commit เดียวกัน
สรุปกฎตั้งชื่อและการดึงข้อมูลแบบอ่านง่าย: [naming-and-data-guide.pdf](naming-and-data-guide.pdf)

| โฟลเดอร์                 | ใช้ทำอะไร                                                                |
| ----------------------- | ----------------------------------------------------------------------- |
| `tests/`                | unit test — `npm test`                                                  |
| `scripts/check-seo.mjs` | ตรวจ SEO จาก HTML จริง — `npm run check:seo -- http://localhost:3000`    |
| `.husky/`               | git hook ก่อน commit (format + lint อัตโนมัติ) — ติดตั้งให้เองตอน `npm install` |

**แก้ PDF**: แก้ `docs/naming-and-data-guide.html` แล้วสร้าง PDF ใหม่ด้วย Chrome:
`chrome --headless --no-pdf-header-footer --print-to-pdf=<path เต็ม>/docs/naming-and-data-guide.pdf file:///<path เต็ม>/docs/naming-and-data-guide.html` (ต้องใช้ path เต็มแบบ Windows เช่น `W:/...`)

## อะไรเปลี่ยนไป

- **TypeScript** — ไฟล์ใน `src/lib`, `src/content`, `src/app` เป็น `.ts/.tsx` แล้ว component ส่วนใหญ่ยังเป็น `.jsx` (แปลงได้ตอนแก้ไฟล์นั้น)
- **ดึงข้อมูลผ่าน `src/lib/api` เท่านั้น** — มี timeout/fallback/cache ไม่ต้อง `fetch` เอง
- **อ้าง section ด้วย sectionKey (Semantic ID) แทน UUID** เช่น `home.hero` — รายการอยู่ที่ `src/content/page-sections.ts` (หน้าแรก, about, contact, services) — บทความอยู่ในแท็บ Blog ของหลังบ้าน (Markdown) ไม่ใช้ section
- **cache** — เดิมทุกหน้า `no-store` (ช้า ~2 วิ) ตอนนี้ pre-render + revalidate 1 ชม. ถ้าแก้หลังบ้านแล้วอยากเห็นทันทีใช้ `CONTENT_LIVE_MODE=true`
- **SEO** — ทุกหน้ามี canonical, hreflang, OG, JSON-LD; sitemap/robots อัตโนมัติ; `/` redirect ถาวรไป `/th`; `<html lang>` ตามภาษา
- **ข้อมูลบริษัท** (เบอร์, LINE, อีเมล, ที่อยู่) อยู่ที่ `src/lib/site.ts` ที่เดียว
- **รูป** ใช้ `next/image` ทุกรูป — รูปจากหลังบ้านใช้ `CloudinaryImage` (Cloudinary ย่อขนาดให้)
- **heading** — หน้าละ h1 เดียว ข้อความที่ไม่ใช่หัวข้อเปลี่ยนเป็น `p` (className เดิม หน้าตาไม่เปลี่ยน)
- **footer** — เอาลิงก์ Privacy / Terms / YouTube ที่เป็น `#` ออก, Sitemap ชี้ `/sitemap.xml`
- **pre-commit hook** จัด format + lint ให้อัตโนมัติ

## ไฟล์เดิม → ไฟล์ใหม่

| เดิม                                         | ใหม่                                                                                                                                                 |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/api.js`                            | `src/lib/api/` (`client`, `sections`, `services`, `blogs`, `visitors`, ...)                                                                         |
| `src/lib/articlesConfig.js`                 | ลบแล้ว — บทความอยู่ในแท็บ Blog ของหลังบ้าน (Markdown)                                                                                                     |
| `src/lib/i18n.js`                           | `src/lib/i18n.ts` (`isValidLocale` → `isLocale`, เพิ่ม `asLocale`)                                                                                    |
| `src/app/layout.jsx` + `src/app/page.jsx`   | `src/app/[locale]/layout.tsx` (root layout) + redirect ใน `next.config.ts`                                                                          |
| `src/app/sitemap.js`, `robots.js`           | `src/app/sitemap.ts`, `robots.ts` (ดึงจาก API)                                                                                                       |
| `next.config.mjs`, `jsconfig.json`          | `next.config.ts`, `tsconfig.json`                                                                                                                   |
| `src/components/home/*`                     | `src/components/sections/home/*` (PascalCase เช่น `hero.jsx` → `HomeHero.jsx`, `process.jsx` → `HomeProcess.jsx`, `banner.jsx` → `HomeBanner.jsx`)   |
| `src/components/about/*`                    | `src/components/sections/about/AboutPage.tsx` (รวมทุกส่วนของหน้าเกี่ยวกับเรา)                                                                             |
| `src/components/contact/contactpage.jsx`    | `src/components/sections/contact/ContactPage.tsx` (+ `ContactMap.tsx`)                                                                              |
| `src/components/services/*`                 | `src/components/sections/services/*` (+ `ServiceGallery.tsx` ใช้ร่วมกัน)                                                                               |
| `src/app/[locale]/article/components/*`     | ลบแล้ว — หน้า `/blog` ใช้ `src/components/sections/blog/*` (`/article` redirect 308 ไป `/blog`)                                                        |
| `src/components/services/ServiceDetail.jsx` | ลบแล้ว (ไม่ได้ใช้)                                                                                                                                      |
| `src/utils/textParser.js`                   | ลบแล้ว — ข้อความหลายบรรทัดในหน้ารวมบริการใช้ `src/components/sections/services/ServicesRichText.tsx`                                                      |
| `src/utils/email/*`                         | `src/lib/email/*`                                                                                                                                   |
| SEO object ในแต่ละ page                      | `src/content/seo.ts` + `buildMetadata()`                                                                                                            |
| —                                           | ใหม่: `src/lib/{env,site,seo,seo-pages,structured-data,text,image-loader,fonts}.ts`, `src/proxy.ts`, `src/components/seo/*`, `scripts/check-seo.mjs` |

## งานที่ยังค้าง (ทำต่อได้)

- **เนื้อหาที่ต้องตรวจ** (เฟส C หายจากหน้าล้าง Cooling Tower, section ที่ไม่ได้ใช้, section ที่ลบได้) — ดู [docs/content-issues.md](content-issues.md)

- แปลง component `.jsx` เป็น `.tsx` แล้วปิด `allowJs` ใน `tsconfig.json`
- แยกไฟล์ที่ยังยาว: `FeedbackButton.jsx` (~580), `CookieConsent.jsx`
- หน้าใหม่ที่ช่วย SEO — ดูท้าย [docs/seo-guide.md](seo-guide.md)
