/** ตัวช่วยของหน้ารวมบทความ/หน้าบทความ ที่ไม่ต้องดึงข้อมูล (วันที่, บทความอื่น) — ใช้วันที่ตามเวลาไทย */
import type { Blog } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n";

const TIME_ZONE = "Asia/Bangkok";

function validDate(iso: string): Date | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** วันที่แบบอ่านง่าย เช่น "20 พฤศจิกายน 2569" / "November 20, 2026" — วันที่ไม่ถูกต้องคืน "" */
export function formatBlogDate(iso: string, locale: Locale): string {
  const date = validDate(iso);
  if (!date) return "";
  return date.toLocaleDateString(locale === "th" ? "th-TH" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: TIME_ZONE,
  });
}

/** แสดง "อัปเดต" เฉพาะเมื่อแก้ไขหลังวันที่เผยแพร่ (คนละวันตามเวลาไทย) */
export function showUpdated(createdAt: string, updatedAt: string): boolean {
  const created = validDate(createdAt);
  const updated = validDate(updatedAt);
  if (!created || !updated) return false;
  const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TIME_ZONE });
  return day(updated) > day(created);
}

/** ชื่อไฟล์ท้าย URL แบบถอดรหัสแล้ว (ชื่อไทยอาจมาแบบ %E0… หรือแบบตัวอักษรจริง) */
function fileName(url: string): string {
  const name = (url.split("?")[0] ?? "").split("/").pop() ?? "";
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

/**
 * รูปปกอยู่ในเนื้อหาแล้วหรือไม่ (เทียบชื่อไฟล์ Cloudinary ไม่สนเลขเวอร์ชัน/การแปลงรูป)
 * — ถ้าอยู่แล้ว หน้าบทความไม่แสดงรูปปกซ้ำด้านบน
 */
export function coverInMarkdown(markdown: string, coverUrl: string): boolean {
  const cover = fileName(coverUrl);
  if (!cover) return false;
  return [...markdown.matchAll(/!\[[^\]]*\]\(\s*([^)\s]+)/g)].some((m) => fileName(m[1] ?? "") === cover);
}

/** บทความอื่นสำหรับแถบข้างของหน้าบทความ: ไม่รวมบทความนี้ ตามลำดับจาก API (ใหม่ → เก่า) */
export function relatedBlogs<T extends Pick<Blog, "slug">>(all: T[], slug: string, limit = 4): T[] {
  return all.filter((blog) => blog.slug !== slug).slice(0, limit);
}
