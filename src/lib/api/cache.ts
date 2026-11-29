import { env } from "@/lib/env";

/** ประเภทข้อมูล — ใช้กำหนดเวลา cache และเป็น tag สำหรับ revalidateTag */
export type CacheKind = "sections" | "services" | "pages" | "info" | "blogs";

/** เวลา revalidate (วินาที) แยกตามประเภทข้อมูล */
export const REVALIDATE_SECONDS: Record<CacheKind, number> = {
  sections: 3600, // 1 ชั่วโมง
  services: 3600,
  blogs: 3600,
  pages: 3600,
  info: 86400, // 1 วัน
};

/**
 * ตัวเลือก cache ของ fetch
 * - CONTENT_LIVE_MODE=true → ไม่ cache (เห็นข้อมูลใหม่ทันที แต่ทุกหน้าเป็น dynamic)
 * - ปกติ → ISR ตามเวลาใน REVALIDATE_SECONDS
 */
export function fetchCacheOptions(kind: CacheKind): RequestInit {
  if (env.contentLiveMode) return { cache: "no-store" };
  return { next: { revalidate: REVALIDATE_SECONDS[kind], tags: [kind] } };
}
