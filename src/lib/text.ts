/** ตัดข้อความให้ไม่เกิน `max` ตัวอักษร (พยายามตัดที่ช่องว่าง) — ใช้กับ meta description */
export function truncate(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${space > max * 0.6 ? cut.slice(0, space) : cut}…`;
}

/** ความยาว title ที่ Google แสดงได้โดยประมาณ (เกินกว่านี้จะถูกตัดเป็น "…") */
export const TITLE_MAX = 60;

/** สระบน/ล่างและวรรณยุกต์ภาษาไทย — ซ้อนบนตัวอักษรอื่น ไม่กินความกว้าง */
const THAI_COMBINING = /[ัิ-ฺ็-๎]/g;

/** ความยาวตามที่มองเห็น (ไม่นับสระบน/ล่างและวรรณยุกต์ไทย) — ใช้ประมาณว่า title จะถูกตัดไหม */
export function visibleLength(text: string): number {
  return [...text.replace(THAI_COMBINING, "")].length;
}

/** "ชื่อหน้า | suffix" ถ้าไม่เกิน TITLE_MAX — ถ้าเกินใช้ชื่อหน้าอย่างเดียว (ให้คำค้นในชื่อหน้าไม่ถูกตัด) */
export function titleWithSuffix(name: string, suffix: string): string {
  const full = `${name} | ${suffix}`;
  return visibleLength(full) <= TITLE_MAX ? full : name;
}

/** สร้างข้อความ alt จาก publicId ของ Cloudinary เช่น "eec-search-files/ล้าง-Cooling-Tower.png" → "ล้าง Cooling Tower" */
export function altFromPublicId(publicId: string): string {
  return publicId
    .replace(/^.*\//, "")
    .replace(/\.(jpe?g|png|webp|gif|avif)$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * alt ของรูปใน section แบบ gallery (โลโก้ลูกค้า, รูปผลงาน …): ชื่อรูปตามภาษาของหน้า → ชื่อไทย → ชื่อไฟล์
 * ตั้งชื่อรูป (title.th / title.en) ในหลังบ้านเพื่อ alt ที่ดีที่สุด — ชื่อไฟล์เป็นแค่ทางสำรอง
 */
export function galleryItemAlt(
  item: { title?: { th?: string; en?: string }; imagePublicId?: string },
  locale: "th" | "en",
): string {
  return item.title?.[locale]?.trim() || item.title?.th?.trim() || altFromPublicId(item.imagePublicId ?? "");
}
