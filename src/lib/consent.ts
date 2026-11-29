/** การยินยอมคุกกี้ (เก็บใน localStorage โดย CookieConsent) — อ่าน/แจ้งเปลี่ยนจากที่เดียว ใช้ฝั่ง browser เท่านั้น */

export type ConsentPreferences = { necessary: boolean; functional: boolean; analytics: boolean; marketing: boolean };

export const CONSENT_STORAGE_KEY = "cookieConsent";
/** event ที่ CookieConsent ส่งหลังบันทึกการยินยอม (GoogleAnalytics ฟังเพื่อโหลดสคริปต์ทันที) */
export const CONSENT_CHANGE_EVENT = "runpar:consent-change";

/** ค่าที่เก็บไว้ — ไม่มี/ข้อมูลเสีย/อ่านไม่ได้ (เช่น private mode) ถือว่ายังไม่เคยยินยอม */
export function readConsent(): ConsentPreferences | null {
  try {
    const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved)?.preferences;
    return parsed && typeof parsed === "object" ? (parsed as ConsentPreferences) : null;
  } catch {
    return null;
  }
}

/** ยินยอมคุกกี้เพื่อการวิเคราะห์แล้วหรือไม่ (ใช้ทั้งสถิติหลังบ้านและ Google Analytics) */
export function hasAnalyticsConsent(): boolean {
  return readConsent()?.analytics === true;
}
