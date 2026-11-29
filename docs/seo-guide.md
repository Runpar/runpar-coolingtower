# SEO Guide — เพิ่มหน้า / บทความ / บริการ ให้ SEO ครบ

## เพิ่มบทความใหม่ (บ่อยที่สุด)

เพิ่มในแท็บ **Blog** ของหลังบ้าน — ไม่ต้องแก้โค้ด

1. ชื่อ (ไทย/อังกฤษ), URL (`slug` ภาษาอังกฤษตัวเล็ก-ขีดกลาง), คำอธิบายสั้น (ขึ้นบนการ์ด), รูปปก
2. เนื้อหาเป็น Markdown: หัวข้อเริ่มที่ `##` (ชื่อบทความคือ h1 ของหน้า) ห้ามข้ามระดับ, ตาราง/รูป/ลิงก์ได้ (ไม่แสดง HTML ดิบ)
3. SEO: ใส่ SEO title/description ถ้าต้องการต่างจากชื่อ/คำอธิบายสั้น

ได้อัตโนมัติ: หน้า `/th/blog/<slug>` และ `/en/...`, metadata, Article + Breadcrumb JSON-LD, sitemap, กล่องติดต่อท้ายบทความ
บทความใหม่ขึ้นเว็บภายใน 1 ชั่วโมง (cache) — `CONTENT_LIVE_MODE=true` เห็นทันที
URL เดิม `/th/article/<slug>` redirect 308 ไป `/th/blog/<slug>` (`next.config.ts`)

## เพิ่มหน้าบริการใหม่

ไม่ต้องแก้โค้ด — ทุกบริการ (รวม 5 หน้าแรก) ใช้หน้าเดียวกัน `src/app/[locale]/services/[slug]/page.tsx`

1. เพิ่มบริการในหน้า "สินค้าและบริการ" ของหลังบ้าน ใส่ `slug`, ชื่อ, คำอธิบาย (ใช้เป็น meta description — 70–160 ตัวอักษร ไม่ใช่รายการคำค้น)
2. ใส่เนื้อหาใน "เนื้อหาเพิ่มเติม" (`contentBlocks`):
   - หัวข้อเริ่มที่ H2 (H1 คือชื่อบริการ) ห้ามข้ามระดับ
   - ใช้หัวข้อเฉพาะหัวข้อจริง — รายการย่อยใช้บล็อกรายการ/bullets ไม่ใช่หัวข้อ
   - ห้ามใช้อิโมจิ
   - หัวข้อ H2 ทุกตัวได้ id อัตโนมัติ (ลิงก์ตรงไปหัวข้อได้ เช่น `/th/services/<slug>#<หัวข้อ>`)
3. รูป: บล็อกรูปแรกเป็นรูปหัวหน้า (โปสเตอร์), รูปแรกของแกลเลอรีเป็นปกการ์ดในหน้ารวมบริการ, รูปหลักเป็นไอคอนวงกลมบนการ์ด

หน้า `/th|en/services/<slug>`, เมนู, การ์ดในหน้ารวมบริการ, "บริการอื่นของเรา" และ sitemap สร้างให้อัตโนมัติ
บริการที่ไม่มี `contentBlocks` จะไม่มีหน้า (404) และไม่อยู่ในเมนู/sitemap

## เพิ่มหน้าคงที่อื่น (เช่น /th/portfolio)

1. เพิ่ม path ใน `STATIC_PATHS` (`src/content/routes.ts`) และ `PAGE_SLUG` ใน `src/app/sitemap.ts`
2. เพิ่ม title/description ใน `pageSeo` และชื่อใน `breadcrumbLabels` (`src/content/seo.ts`)
3. `page.tsx`: `generateMetadata` → `buildMetadata({ locale, path: "/portfolio", ...pageSeo.portfolio[locale] })` และใส่ `<BreadcrumbJsonLd>`

## Checklist ทุกหน้า

- [ ] `buildMetadata` — title/description ไม่ซ้ำ, title ไม่เกิน 60 ตัวอักษร (หน้าบริการ/บทความต่อท้าย "| Runpar" ให้เองเมื่อไม่เกิน), description 70–160 ตัวอักษร มีคำค้นหลัก ("ล้าง cooling tower", "ล้างคูลลิ่งทาวเวอร์ สมุทรปราการ")
- [ ] h1 เดียว มีคำค้นหลัก, heading ไม่ข้ามระดับ
- [ ] JSON-LD เหมาะกับหน้า
- [ ] อยู่ใน sitemap
- [ ] รูปใช้ `next/image` / `CloudinaryImage` พร้อม alt ภาษาไทยที่อธิบายรูป
- [ ] เนื้อหาอยู่ใน HTML (ดึงฝั่ง server)
- [ ] `npm run check:seo -- http://localhost:3000` ผ่าน

## ตรวจหลัง deploy

1. เปิด `https://www.runpar.co.th/sitemap.xml` และ `/robots.txt` — URL ต้องเป็น `https://www.runpar.co.th/...`
2. `https://runpar.co.th` และ `https://runpar-coolingtower.vercel.app` ต้อง redirect ไป www (308)
3. Google Search Console: ส่ง sitemap `https://www.runpar.co.th/sitemap.xml`, ใช้ URL Inspection กับหน้าใหม่
4. [Rich Results Test](https://search.google.com/test/rich-results): หน้าแรก (LocalBusiness), หน้าบริการ (Service), บทความ (Article + Breadcrumb)
5. Lighthouse (Chrome DevTools) โหมด Mobile: SEO 100, Performance ดู LCP ของ banner
6. แชร์ลิงก์ใน LINE/Facebook ดูว่ารูปและชื่อขึ้นถูก ([Sharing Debugger](https://developers.facebook.com/tools/debug/))
7. Google Business Profile: ชื่อ ที่อยู่ เบอร์โทร ต้องตรงกับ `src/lib/site.ts` ทุกตัวอักษร (เบอร์หลักใช้เบอร์บริษัท `companyPhone` — ตรงกับ `telephone` ใน JSON-LD)

## หน้าใหม่ที่แนะนำ (ยังไม่ได้สร้าง)

- **หน้าพื้นที่ให้บริการ** เช่น `/th/areas/samut-prakan` "ล้างคูลลิ่งทาวเวอร์ สมุทรปราการ", `/th/areas/bangkok` — ตรงคำค้นท้องถิ่นที่สุด
- **หน้าผลงาน** (`/th/portfolio`) รูปก่อน/หลัง + ชื่อลูกค้า/สถานที่ (เช่น สถาบันเทคโนโลยีนิวเคลียร์แห่งชาติ) — สร้างความน่าเชื่อถือ
- **FAQ** คำถามที่พบบ่อยเรื่องราคา ระยะเวลา ความถี่ในการล้าง → ใช้ FAQPage schema ได้
- **หน้าแยกต่อบริการที่ยังรวมอยู่** เช่น ล้างบ่อพักน้ำ, ซ่อมพัดลม Cooling Tower
