/**
 * แปลง JSON ดิบจาก API → type ที่หน้าเว็บใช้
 * ข้อมูลที่รูปแบบผิด (เช่น ไม่มี id/slug) จะถูกตัดทิ้ง แทนที่จะทำให้หน้าเว็บพัง
 */
import type {
  BlockImage,
  Blog,
  BlogImage,
  CompanyInfo,
  ContentBlock,
  Localized,
  Section,
  SectionData,
  Service,
  ServiceImage,
  SocialChannel,
  SocialLink,
} from "@/lib/api/types";

type Raw = Record<string, unknown>;

const isObject = (value: unknown): value is Raw => typeof value === "object" && value !== null && !Array.isArray(value);
const str = (value: unknown): string => (typeof value === "string" ? value : "");

function localized(value: unknown): Localized {
  return isObject(value) ? { th: str(value.th), en: str(value.en) } : { th: "", en: "" };
}

export function toSection(raw: unknown): Section | null {
  if (!isObject(raw) || typeof raw.sectionId !== "string") return null;
  return {
    sectionKey: str(raw.sectionKey),
    sectionId: raw.sectionId,
    pageSlug: str(raw.pageSlug),
    pageId: str(raw.pageId),
    type: str(raw.type),
    // คงโครงสร้าง data ตามที่ API ส่งมา — component เดิมอ่านฟิลด์เหล่านี้ตรงๆ
    data: (isObject(raw.data) ? raw.data : {}) as SectionData,
    updatedAt: str(raw.updatedAt),
  };
}

function toServiceImage(raw: unknown, fallbackAlt: string): ServiceImage | null {
  if (!isObject(raw) || !str(raw.url)) return null;
  return {
    url: str(raw.url),
    publicId: str(raw.publicId),
    name: str(raw.name),
    alt: str(raw.alt) || fallbackAlt,
  };
}

function toBlockImages(raw: unknown): BlockImage[] {
  return Array.isArray(raw)
    ? raw
        .filter(isObject)
        .map((img) => ({ url: str(img.url), alt: str(img.alt) }))
        .filter((img) => img.url)
    : [];
}

const HEADING_LEVELS = [1, 2, 3, 4, 5, 6] as const;

/** contentBlocks จากหลังบ้าน → ContentBlock[] (บล็อกที่ไม่รู้จักหรือผิดรูปแบบจะถูกตัดทิ้ง) */
export function toContentBlocks(raw: unknown): ContentBlock[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isObject).flatMap((block): ContentBlock[] => {
    const base = {
      id: str(block.id),
      images: toBlockImages(block.images),
      contentBlocks: toContentBlocks(block.contentBlocks),
    };
    switch (block.type) {
      case "heading": {
        const level = HEADING_LEVELS.find((l) => l === block.level) ?? 2;
        return [{ ...base, type: "heading", level, text: localized(block.text) }];
      }
      case "paragraph":
        return [{ ...base, type: "paragraph", text: localized(block.text) }];
      case "image": {
        const [image] = toBlockImages([block.image]);
        return image ? [{ ...base, type: "image", image, caption: localized(block.caption) }] : [];
      }
      case "list":
        return [
          {
            ...base,
            type: "list",
            ordered: block.ordered === true,
            items: Array.isArray(block.items)
              ? block.items
                  .filter(isObject)
                  .map((item) => ({ id: str(item.id), text: localized(item.text), images: toBlockImages(item.images) }))
              : [],
          },
        ];
      case "bullets":
        return [
          {
            ...base,
            type: "bullets",
            title: localized(block.title),
            description: localized(block.description),
            items: Array.isArray(block.items)
              ? block.items.filter(isObject).map((item) => ({
                  id: str(item.id),
                  title: localized(item.title),
                  description: localized(item.description),
                  images: toBlockImages(item.images),
                  contentBlocks: toContentBlocks(item.contentBlocks),
                }))
              : [],
          },
        ];
      case "group":
        return [
          {
            ...base,
            type: "group",
            title: localized(block.title),
            description: localized(block.description),
            children: toContentBlocks(block.children),
          },
        ];
      default:
        return [];
    }
  });
}

export function toService(raw: unknown): Service | null {
  if (!isObject(raw) || !str(raw.slug)) return null;
  const title = localized(raw.title);
  return {
    serviceId: str(raw.serviceId),
    slug: str(raw.slug),
    category: localized(raw.category),
    title,
    description: localized(raw.description),
    content: localized(raw.content),
    bullets: Array.isArray(raw.bullets)
      ? raw.bullets.filter(isObject).map((bullet) => ({ context: localized(bullet.context) }))
      : [],
    image: toServiceImage(raw.image, title.th),
    gallery: Array.isArray(raw.gallery)
      ? raw.gallery.map((item) => toServiceImage(item, title.th)).filter((item): item is ServiceImage => item !== null)
      : [],
    contentBlocks: toContentBlocks(raw.contentBlocks),
    updatedAt: str(raw.updatedAt),
  };
}

function toBlogImage(raw: unknown): BlogImage | null {
  return isObject(raw) && str(raw.url) ? { url: str(raw.url), alt: str(raw.alt) } : null;
}

/** บทความจาก /api/company/blogs (รายการใน data[] หรือรายชิ้นใน data) — ไม่มี slug หรือชื่อ = ตัดทิ้ง */
export function toBlog(raw: unknown): Blog | null {
  if (!isObject(raw) || !str(raw.slug)) return null;
  const title = localized(raw.title);
  if (!title.th && !title.en) return null;
  const cover = isObject(raw.cover) ? raw.cover : {};
  const seo = isObject(raw.seo) ? raw.seo : {};
  return {
    entryId: str(raw.entryId),
    slug: str(raw.slug),
    title,
    summary: localized(raw.summary),
    markdown: localized(raw.markdown),
    cover: { th: toBlogImage(cover.th), en: toBlogImage(cover.en) },
    seo: { title: localized(seo.title), description: localized(seo.description) },
    createdAt: str(raw.createdAt),
    updatedAt: str(raw.updatedAt) || str(raw.createdAt),
  };
}

export function mapList<T>(raw: unknown, mapper: (item: unknown) => T | null): T[] {
  return Array.isArray(raw) ? raw.map(mapper).filter((item): item is T => item !== null) : [];
}

const SOCIAL_CHANNELS: SocialChannel[] = ["line", "facebook", "whatsapp", "instagram", "tiktok", "youtube", "fastwork"];

function toSocialLinks(raw: unknown): SocialLink[] {
  return Array.isArray(raw)
    ? raw
        .filter(isObject)
        .map((item) => ({ label: str(item.label), url: str(item.url) }))
        .filter((link) => link.url)
    : [];
}

function toNumber(value: unknown): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
  return Number.isFinite(n) ? n : null;
}

export function toCompanyInfo(raw: unknown): CompanyInfo | null {
  if (!isObject(raw)) return null;
  const location = isObject(raw.location) ? raw.location : {};
  const social = isObject(raw.socialMedia) ? raw.socialMedia : {};
  const lat = toNumber(location.lat);
  const lng = toNumber(location.long);
  return {
    name: localized(raw.companyName),
    address: localized(location.address),
    zip: str(location.zip),
    geo: lat !== null && lng !== null ? { lat, lng } : null,
    contacts: Array.isArray(raw.contact)
      ? raw.contact.filter(isObject).map((c) => ({
          name: localized(c.name),
          position: localized(c.position),
          phone: str(c.phone),
          email: str(c.email),
        }))
      : [],
    social: Object.fromEntries(SOCIAL_CHANNELS.map((ch) => [ch, toSocialLinks(social[ch])])) as Record<
      SocialChannel,
      SocialLink[]
    >,
  };
}

/** LINE ID จากลิงก์ เช่น "https://line.me/ti/p/~pattana-w" → "pattana-w" */
export function lineIdFromUrl(url: string): string {
  return url.match(/~([^/?#]+)/)?.[1] ?? "";
}
