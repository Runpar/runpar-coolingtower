import { env } from "@/lib/env";

/** ข้อมูลการเปิดหน้า 1 ครั้ง ส่งให้ dashboard ของหลังบ้าน (POST /api/analytics/tracking) */
export interface PageViewInput {
  path: string;
  fullUrl: string;
  pageTitle: string;
  referrer: string;
  screen: { width: number; height: number };
  /** true = ยินยอมคุกกี้วิเคราะห์ → ส่ง visitorId/sessionId; false = โหมดไม่ระบุตัวตนของหลังบ้าน */
  hasConsent: boolean;
  visitorId?: string;
  sessionId?: string;
}

/**
 * ส่งสถิติการเปิดหน้า (ข้อยกเว้นของกฎดึงข้อมูล: เรียกจาก browser ใน PageViewTracker)
 * ไม่ส่งคุกกี้ (หลังบ้านเปิด CORS แบบ *), keepalive ให้ส่งได้แม้ผู้ใช้กำลังออกจากหน้า, ล้มเหลวเงียบ
 */
export async function trackPageView(input: PageViewInput): Promise<void> {
  try {
    await fetch(`${env.hubApiUrl}/api/analytics/tracking`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companyId: env.companyId, eventType: "PAGE_VIEW", ...input }),
      keepalive: true,
    });
  } catch {
    // สถิติไม่สำคัญพอจะรบกวนผู้ใช้
  }
}
