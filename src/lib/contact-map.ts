import type { Locale } from "@/lib/i18n";

/**
 * URL แผนที่ Google สำหรับฝังในหน้า (ไม่ต้องใช้ API key) จากลิงก์ Google Maps แบบ ?q=<lat,lng>
 * ลิงก์ไม่มีตำแหน่ง → null (หน้าแสดงแค่ปุ่มเปิด Google Maps)
 */
export function mapEmbedUrl(mapsUrl: string, locale: Locale): string | null {
  let query: string | null;
  try {
    query = new URL(mapsUrl).searchParams.get("q");
  } catch {
    return null;
  }
  if (!query) return null;
  const params = new URLSearchParams({ q: query, z: "16", hl: locale, output: "embed" });
  return `https://www.google.com/maps?${params}`;
}
