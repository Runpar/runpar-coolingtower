# Architecture

## ภาพรวม

```
Hub API (หลังบ้าน, JSON)
   │  GET /api/company/sections | services-and-products   (?id=<companyId>)
   ▼
src/lib/api/client.ts      hubGet(): fetch กลาง — timeout 10s, ลองใหม่ 1 ครั้ง, cache ตามประเภทข้อมูล
src/lib/api/cache.ts       ISR: sections/services 1 ชม., info 1 วัน  |  CONTENT_LIVE_MODE=true → ไม่ cache
src/lib/api/mappers.ts     JSON ดิบ → type ใน types.ts (ข้อมูลผิดรูปแบบถูกตัดทิ้ง)
src/lib/api/*.ts           getSections / getSection(key) / getSectionsByKeys / getSectionMap / getService(s) / getBlog(s)
   │
   │  + src/content/*      sectionKey ของแต่ละหน้า (เรียงตามลำดับที่แสดง), title/description หน้าคงที่
   ▼
src/app/[locale]/**/page.tsx   (Server Component)
   ├─ generateMetadata → buildMetadata()            (src/lib/seo.ts, seo-pages.ts)
   ├─ <JsonLd> / <ServiceJsonLd> / <BreadcrumbJsonLd> (src/components/seo)
   └─ ส่ง data ให้ src/components/sections/<หน้า>/*  → HTML ที่มีเนื้อหาครบ (Google เห็น)
```

ทุกหน้าถูก **pre-render ตอน build** (`generateStaticParams` ใน layout และหน้า dynamic) และ revalidate ตามเวลาใน `cache.ts`
ในหนึ่ง request ถ้า page และ `generateMetadata` เรียก `getSections()` ซ้ำ จะยิง API ครั้งเดียว (React `cache`)

## sectionKey (Semantic ID)

- โค้ดอ้าง section ด้วย `sectionKey` รูปแบบ `<หน้า>.<ชื่อส่วน>` เช่น `home.hero`, `services.anti-scale.corrosion-inhibitors`
- **ไม่มี section ที่ใช้ข้ามหน้า** — ข้อมูลติดต่อ (ส่วนติดต่อหน้าแรก/about และกล่องติดต่อท้ายบทความ) สร้างจากข้อมูลบริษัท (`src/lib/company-contact.ts`)
- ลำดับการแสดง = ลำดับใน `src/content/page-sections.ts`
- บทความ (`/blog`) มาจากแท็บ Blog ในหลังบ้าน เนื้อหาเป็น Markdown — ไม่ใช้ section
- key ตั้งในหลังบ้าน (ฟิลด์ `sectionKey`) — section ที่ไม่มี key เว็บจะหาไม่เจอ

## เมื่อ API ล่ม

| สถานการณ์                              | ผล                                                                              |
| ------------------------------------- | ------------------------------------------------------------------------------- |
| ตอน build                             | `hubGet` คืนค่าว่าง → build ผ่าน, section ที่ขาดไม่แสดง (มี log `[hub-api] ... failed`) |
| ตอนเว็บรัน (ISR revalidate)             | `hubGet` throw → Next.js เสิร์ฟหน้าเดิมที่ดีต่อ ไม่ cache หน้าว่าง                         |
| ตอนเว็บรัน แบบ `CONTENT_LIVE_MODE=true` | หน้าแสดง `src/app/[locale]/error.tsx` (เมนู/footer ยังอยู่) ตอบ 500                  |

## Routing และภาษา

- `src/app/[locale]/layout.tsx` คือ root layout (`<html lang={locale}>`) — `dynamicParams = false` → locale อื่นนอกจาก `th`/`en` = 404
- `/` → `/th` redirect ถาวรใน `next.config.ts`
- 404: ทุกกรณีแสดงด้วย `src/app/global-not-found.tsx` (สองภาษา, noindex) — Next 16.0.7 ไม่ render `[locale]/not-found.tsx` เมื่อ root layout อยู่ใต้ dynamic segment
- บทความ (`/blog/[slug]`) และบริการแบบ contentBlocks (`/services/[slug]`): slug ที่ไม่มีใน API ได้ 404; บทความ/บริการใหม่ในหลังบ้านแสดงได้หลัง cache หมดอายุ
- `src/proxy.ts` ใส่ `X-Robots-Tag: noindex` ให้ host ที่ไม่ใช่โดเมนใน `NEXT_PUBLIC_SITE_URL`

## SEO

| ส่วน                                                                             | ไฟล์                                                                |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| metadata (title, description, canonical, hreflang th/en/x-default, OG, Twitter) | `src/lib/seo.ts` → `buildMetadata()`                               |
| metadata ของหน้าบริการ/บทความ (จาก API)                                           | `src/lib/seo-pages.ts`                                             |
| title/description หน้าคงที่, ชื่อใน breadcrumb                                       | `src/content/seo.ts`                                               |
| JSON-LD (LocalBusiness ทุกหน้า, Service, Article, BreadcrumbList)                 | `src/lib/structured-data.ts`, `src/components/seo/`                |
| sitemap (ทุก locale + hreflang + lastModified จาก API)                           | `src/app/sitemap.ts`                                               |
| robots                                                                          | `src/app/robots.ts`                                                |
| รูปจากหลังบ้าน (ย่อขนาด/WebP ผ่าน Cloudinary)                                        | `src/components/ui/CloudinaryImage.tsx`, `src/lib/image-loader.ts` |

## ข้อมูลกลาง

- `src/lib/site.ts` — ชื่อบริษัท เบอร์โทร (`companyPhone` = เบอร์บริษัท แสดงเป็น "094-458-5655 (บริษัท)", `phone` = เบอร์ส่วนตัวของผู้ติดต่อ แสดงเป็น "082-263-9141 (คุณพัฒนะ)") LINE อีเมล ที่อยู่ Facebook พื้นที่ให้บริการ (แหล่งเดียว) — แสดงเบอร์ผ่าน `contactPhones()` / `phoneText()` ใน `src/lib/company-contact.ts` เพื่อให้ทุกที่แสดงสองเบอร์รูปแบบเดียวกัน
- `src/lib/env.ts` — env ทั้งหมด validate ตอน build (`next.config.ts` import ไฟล์นี้)
- `src/lib/i18n.ts` — `locales`, `Locale`, `asLocale()`

## ดีไซน์พื้นฐาน (Header / สีธีม / UI primitives)

- เมนูบนสุดคือ `src/components/layout/Header.tsx` (+ `header/`: MobileMenu, NavLink, LanguageSwitch; "บริการ" ไปหน้ารวมบริการอย่างเดียว ไม่มีเมนูย่อย — ลิงก์บริการแต่ละหน้าอยู่ใน footer) — แทน Sidebar เดิม ลิงก์ทุกอันเป็น `<a href>` ที่อยู่ใน HTML ตั้งแต่ server render (SEO ไม่พึ่ง JavaScript)
- ฟอนต์เว็บคือ IBM Plex Sans Thai ผ่าน `siteFont` ใน `src/lib/fonts.ts` (CSS variable `--font-site`)
- สีและค่าธีมเป็น token `lux-*` ใน `src/styles/globals.css` (`--color-lux-gold`, `lux-text`, `lux-soft`, `lux-muted`, `lux-line`, `lux-panel`) — ใช้เป็น class Tailwind เช่น `text-lux-gold` ห้าม hardcode สี hex ใน component
- ชิ้นส่วนพื้นฐานใน `src/components/ui`: `Button` (solid/line/text), `GoldRule`, `Eyebrow`, `Container` — ใช้ซ้ำแทนการเขียน class เอง
- กฎอ่านง่าย: ตัวอักษรเนื้อหา/เมนู ≥ 16px, label ≥ 13px, contrast ≥ 4.5:1, พื้นที่กดบนมือถือ ≥ 44px, focus ต้องมีกรอบสีทอง (`focus-visible`)

## การตรวจคุณภาพ

unit test เฉพาะ logic ล้วน (`npm test`, `tests/`) — ส่วนหน้าเว็บใช้ `scripts/check-seo.mjs` ตรวจ HTML จริงหลัง `npm run build && npm start`
และ `--snapshot <dir>` / `--compare <dir>` เพื่อยืนยันว่า refactor ไม่ทำให้ markup (หน้าตา) เปลี่ยน
