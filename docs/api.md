# Hub API — การใช้งานในเว็บ

Base URL: `NEXT_PUBLIC_HUB_API_URL` · ทุก endpoint ส่ง `?id=<NEXT_PUBLIC_COMPANY_ID>` · ไม่มี token
เรียกผ่าน `src/lib/api/*` เท่านั้น

## Endpoint ที่ใช้

| Endpoint                                              | Getter                                                                             | Type                                          | Cache (`CacheKind`) | revalidate    |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------- | ------------------- | ------------- |
| `GET /api/company/sections`                           | `getSections`, `getSection(key)`, `getSectionsByKeys`, `getSectionMap`             | `Section`                                     | `sections`          | 3600s (1 ชม.) |
| `GET /api/company/blogs` (`?companyId=&page=&limit=`) | `getBlogs`, `getBlog(slug)` — ดึงทุกหน้า (หน้าละ 50)                                   | `Blog`                                        | `blogs`             | 3600s         |
| `GET /api/company/services-and-products`              | `getServices`, `getService`                                                        | `Service`                                     | `services`          | 3600s         |
| `GET /api/track-visitor`                              | `countCompanyVisitors` (เรียกจาก browser)                                           | `{ count }`                                   | ไม่ cache            | –             |
| `GET /api/company/info`                               | `getCompanyInfo`                                                                   | `CompanyInfo` (ชื่อ ที่อยู่ ผู้ติดต่อ social media พิกัด) | `info`              | 86400s (1 วัน) |
| `GET /api/company/pages`                              | ยังไม่ใช้                                                                             | –                                             | `pages`             | 3600s         |
| `POST /api/analytics/tracking`                        | `trackPageView` (`src/lib/api/analytics.ts`, เรียกจาก `PageViewTracker` ใน browser) | `PageViewInput`                               | ไม่ cache            | –             |

**สถิติ dashboard หลังบ้าน (`POST /api/analytics/tracking`)** — ส่ง 1 ครั้งต่อการเปิดแต่ละหน้า (รอ ~0.4 วิ ให้ `<title>` ของหน้าใหม่ถูกตั้งก่อน)

- ยินยอมคุกกี้วิเคราะห์ (`analytics`) → ส่ง `visitorId` / `sessionId` ที่เว็บสร้างเอง (`src/lib/analytics-ids.ts`, เก็บใน localStorage, session หมดอายุเมื่อไม่ใช้งาน 30 นาที) เพราะหลังบ้านอยู่คนละโดเมน คุกกี้ที่หลังบ้านตั้งใช้ไม่ได้
- ไม่ยินยอม → `hasConsent: false` ไม่เก็บอะไรในเบราว์เซอร์ หลังบ้านใช้โหมดไม่ระบุตัวตน · ถอนความยินยอม → ลบรหัสที่เก็บไว้
- Google Analytics (`site.gaId`) โหลดเฉพาะหลังยินยอมคุกกี้วิเคราะห์ (`GoogleAnalytics`)

`CONTENT_LIVE_MODE=true` → ทุก endpoint ไม่ cache (`no-store`) เห็นเนื้อหาใหม่ทันที แต่เว็บช้ากว่าและทุกหน้าเป็น dynamic

## Type หลัก (`src/lib/api/types.ts`)

```ts
type Localized = { th: string; en: string };

interface Section {
  sectionKey: string; // Semantic ID เช่น "home.hero" (ตั้งในหลังบ้าน; ว่าง = เว็บหา section นี้ไม่เจอ)
  sectionId: string;
  pageSlug: string;
  pageId: string;
  type: "bullets" | "gallery" | "hero" | "text" | string;
  data: {
    title?: Localized;
    description?: Localized;
    image?: string;
    imagePublicId?: string;
    bulletsItems?: BulletItem[];
    galleryItems?: GalleryItem[];
  };
  updatedAt: string;
}

interface Service {
  serviceId: string;
  slug: string;
  category: Localized;
  title: Localized;
  description: Localized;
  content: Localized;
  bullets: { context: Localized }[];
  image: ServiceImage | null;
  gallery: ServiceImage[];
  contentBlocks: ContentBlock[]; // ว่าง = ยังไม่มีหน้าเว็บ (404)
  updatedAt: string;
}
// contentBlocks (หลังบ้าน EEC: heading H1–H6, paragraph, image, list, bullets, group; ทุกบล็อกมี images และ
// contentBlocks ซ้อนได้) — mapper toContentBlocks ตัดบล็อกที่ไม่รู้จักทิ้ง, แสดงด้วย components/sections/services/ContentBlocks.tsx
// บริการที่มี contentBlocks มีหน้า /services/[slug] อัตโนมัติ (isBlockService) — ทุกบริการ รวม 5 หน้าแรก
// (ย้ายจาก sections มาเป็น contentBlocks เมื่อ 2026-11-28; section services.<slug>.* เดิมไม่ได้ใช้แล้ว)
interface ServiceImage {
  url: string;
  publicId: string;
  name: string;
  alt: string;
} // alt ว่าง → ใช้ title.th

interface Blog {
  // แท็บ "Blog" ในหลังบ้าน — หน้า /[locale]/blog และ /[locale]/blog/[slug]
  entryId: string;
  slug: string;
  title: Localized;
  summary: Localized; // การ์ดในหน้ารวมบทความ
  markdown: Localized; // เนื้อหา Markdown (GFM) แสดงด้วย react-markdown + remark-gfm, skipHtml
  cover: { th: BlogImage | null; en: BlogImage | null };
  seo: { title: Localized; description: Localized }; // ว่าง → ใช้ "ชื่อ | Runpar" (ยาวเกิน 60 ตัวใช้ชื่ออย่างเดียว) และ summary
  createdAt: string; // วันที่เผยแพร่ (JSON-LD datePublished)
  updatedAt: string;
}
```

## ส่วน "ติดต่อ" (หน้าแรก, about)

ไม่ได้มาจาก section แล้ว — `src/lib/company-contact.ts` สร้างจาก `getCompanyInfo()` (หน้า "ข้อมูลบริษัท" ในหลังบ้าน:
ชื่อ ที่อยู่ ผู้ติดต่อคนแรก อีเมล LINE) + หัวข้อใน `src/content/contact.ts`; ช่องที่ว่างใช้ค่าจาก `src/lib/site.ts`
ข้อมูลบริษัท cache 1 วัน (หรือทันทีถ้า `CONTENT_LIVE_MODE=true`)

## sectionKey ในฐานข้อมูล

ทุก section ที่เว็บใช้มี `sectionKey` ในฐานข้อมูลแล้ว (collection `sections`, database `eec`)
section ใหม่: ตั้ง Section Key ในหลังบ้านรูปแบบ `<หน้า>.<ชื่อส่วน>` แล้วเติม key ในรายการของหน้าในโค้ด
ห้ามเปลี่ยน key ในหลังบ้านโดยไม่แก้ในโค้ดด้วย (section จะหายจากหน้า)

## เพิ่ม endpoint ใหม่

1. `types.ts` — type ที่หน้าเว็บจะใช้
2. `mappers.ts` — `toXxx(raw: unknown): Xxx | null` (ตรวจฟิลด์ที่จำเป็น คืน `null` ถ้าผิดรูปแบบ)
3. `cache.ts` — เพิ่มชื่อใน `CacheKind` และเวลาใน `REVALIDATE_SECONDS`
4. ไฟล์ใหม่ `src/lib/api/xxx.ts`

```ts
export const getXxx = cache(async (): Promise<Xxx[]> => {
  const raw = await hubGet<unknown>("/api/company/xxx", "xxx", []);
  return mapList(raw, toXxx);
});
```

5. export จาก `src/lib/api/index.ts`

## ฟิลด์ที่หลังบ้านควรเพิ่มเพื่อ SEO

| ฟิลด์                                  | ที่ไหน                                                                  | ทำไม                                                                                        |
| ------------------------------------ | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `seoTitle`, `seoDescription` (th/en) | services, หน้า, บทความ                                                 | ตอนนี้ description ของบริการสั้นมาก (เช่น "ล้าง Cooling Tower ราคา") ทำให้ snippet ใน Google ไม่ดึงดูด |
| `ogImage`                            | services, บทความ                                                      | รูปตอนแชร์ LINE/Facebook ที่ออกแบบมาเฉพาะ                                                       |
| `alt` (th/en)                        | `galleryItems`, `bulletsItems`, `gallery` ของ services (ตอนนี้ว่างทั้งหมด) | alt ที่อธิบายรูปจริง ตอนนี้ต้องเดาจากชื่อไฟล์                                                          |
| ประเภท FAQ (คำถาม/คำตอบ)             | sections                                                              | ทำ FAQPage schema ได้                                                                        |
| `width`, `height` ของรูป              | ทุกรูป                                                                  | กันหน้าเลื่อนตอนรูปโหลด (CLS)                                                                    |
| title ของ hero section เป็นหัวข้อสั้นๆ    | sections                                                              | panel-inspection มีประโยคยาวเก็บไว้เป็น title ของ hero                                          |
| H1 หน้าแรกภาษาไทยมีคำค้นหลัก             | section hero หน้าแรก (`HOME_SECTIONS.hero`, bullet แรก)                | ตอนนี้เป็น "Cooling Tower Cleaning & Maintenance"                                              |
