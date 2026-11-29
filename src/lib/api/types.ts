/**
 * Type ของข้อมูลหลังแปลงแล้ว (mapper) — หน้าเว็บและ component ใช้ type ชุดนี้เท่านั้น
 * รูปแบบ JSON ดิบจาก API ดู docs/api.md
 */

export type Localized = { th: string; en: string };

export interface BulletItem {
  title: Localized;
  description?: Localized;
  image?: string;
  imagePublicId?: string;
}

export interface GalleryItem {
  title: Localized;
  image: string;
  imagePublicId?: string;
}

export interface SectionData {
  title?: Localized;
  description?: Localized;
  image?: string;
  imagePublicId?: string;
  bulletsItems?: BulletItem[];
  galleryItems?: GalleryItem[];
  /** ฟิลด์อื่นที่หลังบ้านอาจส่งมา (คงไว้ตามเดิม) */
  [key: string]: unknown;
}

export type SectionType = "bullets" | "gallery" | "hero" | "text";

export interface Section {
  /** Semantic ID เช่น "home.hero" — ใช้อ้าง section ในโค้ด */
  sectionKey: string;
  sectionId: string;
  pageSlug: string;
  pageId: string;
  type: SectionType | string;
  data: SectionData;
  updatedAt: string;
}

export interface ServiceImage {
  url: string;
  publicId: string;
  name: string;
  /** ข้อความ alt (ถ้าหลังบ้านไม่ใส่ จะใช้ชื่อบริการภาษาไทย) */
  alt: string;
}

export interface Service {
  serviceId: string;
  slug: string;
  category: Localized;
  title: Localized;
  description: Localized;
  content: Localized;
  bullets: { context: Localized }[];
  image: ServiceImage | null;
  gallery: ServiceImage[];
  /** เนื้อหาแบบบล็อกจากหลังบ้าน (ว่าง = บริการเดิมที่เนื้อหาอยู่ใน sections) */
  contentBlocks: ContentBlock[];
  updatedAt: string;
}

/** รูปในบล็อกเนื้อหา (url ว่างถูกตัดทิ้งตอน map) */
export interface BlockImage {
  url: string;
  alt: string;
}

/** รายการย่อยของบล็อก bullets */
export interface BlockBulletItem {
  id: string;
  title: Localized;
  description: Localized;
  images: BlockImage[];
  contentBlocks: ContentBlock[];
}

interface BlockBase {
  id: string;
  images: BlockImage[];
  /** บล็อกย่อยที่ซ้อนอยู่ใต้บล็อกนี้ */
  contentBlocks: ContentBlock[];
}

/** บล็อกเนื้อหา (contentBlocks) ของหลังบ้าน EEC — รูปแบบเต็มดู docs/api.md */
export type ContentBlock = BlockBase &
  (
    | { type: "heading"; level: 1 | 2 | 3 | 4 | 5 | 6; text: Localized }
    | { type: "paragraph"; text: Localized }
    | { type: "image"; image: BlockImage; caption: Localized }
    | { type: "list"; ordered: boolean; items: { id: string; text: Localized; images: BlockImage[] }[] }
    | { type: "bullets"; title: Localized; description: Localized; items: BlockBulletItem[] }
    | { type: "group"; title: Localized; description: Localized; children: ContentBlock[] }
  );

export interface SocialLink {
  label: string;
  url: string;
}

export type SocialChannel = "line" | "facebook" | "whatsapp" | "instagram" | "tiktok" | "youtube" | "fastwork";

/** ข้อมูลบริษัทจากหน้า "ข้อมูลบริษัท" ในหลังบ้าน (/api/company/info) */
export interface CompanyInfo {
  name: Localized;
  address: Localized;
  zip: string;
  /** null เมื่อหลังบ้านยังไม่กรอก Latitude/Longitude */
  geo: { lat: number; lng: number } | null;
  contacts: { name: Localized; position: Localized; phone: string; email: string }[];
  social: Record<SocialChannel, SocialLink[]>;
}

/** รูปของบทความ (url ว่างถูกตัดทิ้งตอน map) */
export interface BlogImage {
  url: string;
  alt: string;
}

/** บทความจากแท็บ "Blog" ในหลังบ้าน (GET /api/company/blogs) — เนื้อหาเป็น Markdown (GFM) แยกภาษา */
export interface Blog {
  entryId: string;
  slug: string;
  title: Localized;
  /** คำอธิบายสั้น — ใช้บนการ์ดในหน้ารวมบทความ */
  summary: Localized;
  markdown: Localized;
  /** รูปปกแยกภาษา (ไม่มีรูปภาษาอังกฤษ = ไม่ใช้รูปไทยแทน ตามแนวทางของหลังบ้าน) */
  cover: { th: BlogImage | null; en: BlogImage | null };
  seo: { title: Localized; description: Localized };
  /** วันที่เผยแพร่ (ISO) */
  createdAt: string;
  /** แก้ไขล่าสุด (ISO) */
  updatedAt: string;
}
