import type { BlockImage, ContentBlock, Localized } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n";

/** URL ของทุกรูปใน contentBlocks (รวมบล็อกรูป, รูปของรายการ และบล็อกที่ซ้อนอยู่) */
export function contentBlockImageUrls(blocks: ContentBlock[]): string[] {
  const urls: string[] = [];
  const add = (images: BlockImage[]) => images.forEach((img) => urls.push(img.url));
  const walk = (list: ContentBlock[]) => {
    for (const block of list) {
      add(block.images);
      walk(block.contentBlocks);
      if (block.type === "image") urls.push(block.image.url);
      if (block.type === "list") block.items.forEach((item) => add(item.images));
      if (block.type === "bullets")
        block.items.forEach((item) => {
          add(item.images);
          walk(item.contentBlocks);
        });
      if (block.type === "group") walk(block.children);
    }
  };
  walk(blocks);
  return urls;
}

/** ข้อความหัวข้อของบล็อก: ภาษาของหน้า → ภาษาไทย (หัวข้อที่ยังไม่แปลยังแสดงและมี id) */
export function headingText(text: Localized, locale: Locale): string {
  return (text[locale] || text.th || "").trim();
}

/**
 * id ของหัวข้อสำหรับลิงก์ตรงไปหัวข้อ (#…): ตัวพิมพ์เล็ก เก็บตัวอักษร/สระ/ตัวเลขทุกภาษา
 * อักขระอื่นเป็น "-" ตัวเดียว · ซ้ำกับที่ใช้แล้วต่อท้าย -2, -3 … (used ถูกแก้ไขในฟังก์ชัน)
 */
export function headingId(text: string, used: Map<string, number>): string {
  const base =
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section";
  let n = used.get(base) ?? 1;
  let id = base;
  while (used.has(id)) id = `${base}-${++n}`;
  used.set(base, n);
  used.set(id, 1);
  return id;
}

export interface OutlineHeading {
  block: ContentBlock;
  id: string;
  text: string;
}

/**
 * หัวข้อที่แสดงเป็น h2 (บล็อก h1/h2 ที่มีข้อความ) ทั้งหมดตามลำดับบนหน้า รวมที่ซ้อนอยู่ในบล็อกอื่น
 * เป็นที่เดียวที่กำหนด id ของ h2 — ContentBlocks ใช้ผลจากที่นี่
 */
export function outlineHeadings(blocks: ContentBlock[], locale: Locale): OutlineHeading[] {
  const used = new Map<string, number>();
  const out: OutlineHeading[] = [];
  // ลำดับเดียวกับที่ ContentBlocks แสดง: ตัวบล็อก → รายการ/ลูก → บล็อกที่ซ้อน
  const walk = (list: ContentBlock[]) => {
    for (const block of list) {
      if (block.type === "heading" && block.level <= 2) {
        const text = headingText(block.text, locale);
        if (text) out.push({ block, id: headingId(text, used), text });
      }
      if (block.type === "bullets") block.items.forEach((item) => walk(item.contentBlocks));
      if (block.type === "group") walk(block.children);
      walk(block.contentBlocks);
    }
  };
  walk(blocks);
  return out;
}

const THAI = /[฀-๿]/;

/**
 * alt ของรูปในเนื้อหา/แกลเลอรี: alt จากหลังบ้าน → คำบรรยายรูป → หัวข้อก่อนหน้ารูป → ชื่อบริการ
 * alt ในหลังบ้านมีภาษาเดียว (ส่วนใหญ่ภาษาไทย) — หน้า en จึงข้ามข้อความที่มีอักษรไทย
 */
export function blockImageAlt(
  { alt, caption, heading, title }: { alt: string; caption?: Localized; heading?: Localized; title: Localized },
  locale: Locale,
): string {
  const candidates = [alt, caption?.[locale], heading?.[locale], title[locale]];
  for (const raw of candidates) {
    const value = (raw ?? "").trim();
    if (value && (locale === "th" || !THAI.test(value))) return value;
  }
  return "";
}
