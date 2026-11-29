import { env } from "@/lib/env";
import { fetchCacheOptions, type CacheKind } from "@/lib/api/cache";

const TIMEOUT_MS = 10_000;
const ATTEMPTS = 2; // ครั้งแรก + ลองใหม่ 1 ครั้ง

/**
 * GET จาก Hub API — ใช้ผ่าน function ใน src/lib/api/* เท่านั้น ห้ามเรียกจาก component
 *
 * ถ้า API ล่ม ช้าเกิน 10 วินาที หรือตอบไม่ใช่ 2xx: ลองใหม่ 1 ครั้ง แล้ว
 * - ตอน build: คืนค่า `fallback` (build ไม่ fail เพราะ API ช้าครั้งเดียว — section ที่ขาดจะไม่แสดง)
 * - ตอนเว็บรันอยู่: throw → ISR เก็บหน้าเดิมที่ดีไว้ต่อ (ไม่ cache หน้าว่าง)
 *   ถ้าไม่มีหน้าเดิม จะแสดง src/app/[locale]/error.tsx แทนเนื้อหา (เมนูและ footer ยังอยู่)
 */
export async function hubGet<T>(
  path: string,
  kind: CacheKind,
  fallback: T,
  /** query string — ค่าเริ่มต้น `?id=<companyId>` (API ชุด projects/blogs ใช้ `companyId` แทน) */
  query: Record<string, string> = { id: env.companyId },
): Promise<T> {
  const url = `${env.hubApiUrl}${path}?${new URLSearchParams(query)}`;

  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        ...fetchCacheOptions(kind),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as T;
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      console.error(`[hub-api] GET ${path} failed (attempt ${attempt}/${ATTEMPTS}): ${reason}`);
    }
  }
  if (process.env.NEXT_PHASE === "phase-production-build") return fallback;
  throw new Error(`[hub-api] GET ${path} unavailable`);
}
