/**
 * ตัวแปร environment ทั้งหมดของโปรเจกต์ อ่านจากที่นี่ที่เดียว
 * ถ้าขาดตัวที่จำเป็น จะ throw ตั้งแต่ตอน build (next.config.ts import ไฟล์นี้)
 *
 * หมายเหตุ: ต้องอ้าง process.env.NEXT_PUBLIC_* แบบตรงตัว เพื่อให้ Next.js inline ค่าให้ฝั่ง browser ได้
 */

const raw = {
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_HUB_API_URL: process.env.NEXT_PUBLIC_HUB_API_URL,
  NEXT_PUBLIC_COMPANY_ID: process.env.NEXT_PUBLIC_COMPANY_ID,
};

const missing = Object.entries(raw)
  .filter(([, value]) => !value)
  .map(([key]) => key);
if (missing.length) {
  throw new Error(`Missing env: ${missing.join(", ")} (ดูตัวอย่างใน .env.example)`);
}

function absoluteUrl(name: string, value: string): string {
  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch {
    throw new Error(`Invalid env: ${name} ต้องเป็น URL เต็ม เช่น https://www.runpar.co.th (ได้ "${value}")`);
  }
}

export const env = {
  /** URL โดเมนจริง ไม่มี / ท้าย เช่น https://www.runpar.co.th */
  siteUrl: absoluteUrl("NEXT_PUBLIC_SITE_URL", raw.NEXT_PUBLIC_SITE_URL!),
  /** URL ของ Hub API ไม่มี / ท้าย */
  hubApiUrl: absoluteUrl("NEXT_PUBLIC_HUB_API_URL", raw.NEXT_PUBLIC_HUB_API_URL!),
  companyId: raw.NEXT_PUBLIC_COMPANY_ID!,
  /** true = ดึงข้อมูลจาก API สดทุกครั้ง (ใช้ช่วงกำลังแก้เนื้อหา) — อ่านได้เฉพาะฝั่ง server */
  contentLiveMode: process.env.CONTENT_LIVE_MODE === "true",
} as const;
