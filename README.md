# Runpar — เว็บบริษัท รันภา จำกัด

เว็บ https://www.runpar.co.th (Next.js 16 App Router, deploy บน Vercel) — เนื้อหามาจาก Hub API (ระบบหลังบ้าน)

เอกสารอื่น: [docs/architecture.md](docs/architecture.md) · [docs/seo-guide.md](docs/seo-guide.md) · [docs/api.md](docs/api.md) · [docs/onboarding.md](docs/onboarding.md) · [สรุปกฎตั้งชื่อและการดึงข้อมูล (PDF)](docs/naming-and-data-guide.pdf)

## ติดตั้ง

ต้องมี Node.js 20+ (ใช้ 22)

```bash
npm install          # ติดตั้ง dependency และตั้ง git hook (husky) ให้อัตโนมัติ
cp .env.example .env.local
# แก้ค่าใน .env.local ให้ถูกต้อง (ขอค่าจริงจากเจ้าของโปรเจกต์ ห้าม commit ไฟล์นี้)
```

## Environment variables

| ตัวแปร                              | จำเป็น         | ใช้ทำอะไร                                                                                                                 |
| ---------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`             | ✅            | URL โดเมนจริง ใช้ทำ canonical / OG / sitemap — production: `https://www.runpar.co.th`, เครื่องตัวเอง: `http://localhost:3000` |
| `NEXT_PUBLIC_HUB_API_URL`          | ✅            | URL ของ Hub API (ไม่มี `/` ท้าย)                                                                                            |
| `NEXT_PUBLIC_COMPANY_ID`           | ✅            | Company ID ใน Hub                                                                                                        |
| `CONTENT_LIVE_MODE`                | –             | `true` = ดึงข้อมูลสดทุกครั้ง (ช่วงแก้เนื้อหา) / ไม่ใส่ = cache ตามเวลา (เร็วกว่า)                                                      |
| `EMAIL_FROM`, `EMAIL_APP_PASSWORD` | ฟอร์ม feedback | Gmail + App Password สำหรับส่งอีเมล feedback                                                                                |
| `TURNSTILE_SECRET_KEY`             | ฟอร์ม feedback | Cloudflare Turnstile (กันบอท)                                                                                             |

ถ้าขาดตัวที่จำเป็น `npm run dev` / `npm run build` จะหยุดพร้อมบอกชื่อตัวแปรที่ขาด

## รัน

```bash
npm run dev                     # พัฒนา http://localhost:3000
npm run build && npm start      # ทดสอบแบบ production
npm run check:seo -- http://localhost:3000   # ตรวจ SEO (ต้องรันแบบ production ก่อน)
npm run lint && npm run typecheck
```

## Deploy บน Vercel

1. **Environment Variables** (Project → Settings → Environment Variables) ตั้งทุกตัวในตารางด้านบน
   - Production: `NEXT_PUBLIC_SITE_URL=https://www.runpar.co.th`
   - ระหว่างที่ยังแก้เนื้อหาในหลังบ้านอยู่ ใส่ `CONTENT_LIVE_MODE=true` (เห็นผลทันที) แก้เสร็จแล้ว **ลบออก** แล้ว Redeploy
2. **Domains** (Project → Settings → Domains)
   - `www.runpar.co.th` = โดเมนหลัก
   - `runpar.co.th` → Redirect to `www.runpar.co.th` แบบ **308 Permanent** (ตอนนี้เป็น 307 ชั่วคราว ต้องแก้)
   - `runpar-coolingtower.vercel.app` → Edit → Redirect to `www.runpar.co.th` (308)
   - ถึงไม่ได้ตั้ง redirect เว็บก็ส่ง `X-Robots-Tag: noindex` ให้ทุกโดเมนที่ไม่ใช่ `NEXT_PUBLIC_SITE_URL` อยู่แล้ว (`src/proxy.ts`)
3. Deploy จาก branch `main`

หลัง deploy ทำตาม "ตรวจหลัง deploy" ใน [docs/seo-guide.md](docs/seo-guide.md)

**ถ้าหลัง deploy เนื้อหาบางส่วนหายหรือไม่อัปเดต**: ข้อมูลจาก API ถูก cache ไว้ (ข้าม deploy ได้)
ล้างได้ที่ Vercel → Project → Settings → Data Cache → **Purge Everything** แล้ว Redeploy
ในเครื่อง: ลบโฟลเดอร์ `.next` แล้ว build ใหม่
