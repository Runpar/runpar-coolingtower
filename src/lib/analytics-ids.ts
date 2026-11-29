/**
 * รหัสผู้เข้าชม/รอบการเข้าชม สำหรับส่งสถิติไป dashboard ของหลังบ้าน — สร้างและเก็บเฉพาะเมื่อผู้ใช้ยินยอมคุกกี้วิเคราะห์
 * (หลังบ้านอยู่คนละโดเมน คุกกี้ที่หลังบ้านตั้งจึงใช้ไม่ได้ เว็บต้องส่งรหัสเอง)
 */

/** Storage ที่ใช้ (localStorage) — แยกเป็น interface เพื่อทดสอบได้ */
export interface IdStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const VISITOR_KEY = "runpar_visitor";
const SESSION_KEY = "runpar_session";
/** รอบการเข้าชมหมดอายุเมื่อไม่มีการใช้งาน 30 นาที (เท่ากับอายุ session ของหลังบ้าน) */
export const SESSION_TIMEOUT_MS = 30 * 60 * 1000;

/** รหัสผู้เข้าชม (คงที่ข้ามการเข้าเว็บ) */
export function visitorId(store: IdStorage, newId: () => string): string {
  const saved = store.getItem(VISITOR_KEY);
  if (saved) return saved;
  const id = `v_${newId()}`;
  store.setItem(VISITOR_KEY, id);
  return id;
}

/** รหัสรอบการเข้าชม — ใช้รหัสเดิมถ้าใช้งานล่าสุดไม่เกิน 30 นาที และต่ออายุทุกครั้งที่เรียก */
export function sessionId(store: IdStorage, now: number, newId: () => string): string {
  let saved: { id?: unknown; last?: unknown } | null = null;
  try {
    saved = JSON.parse(store.getItem(SESSION_KEY) ?? "null");
  } catch {
    saved = null;
  }
  const valid =
    saved && typeof saved.id === "string" && typeof saved.last === "number" && now - saved.last < SESSION_TIMEOUT_MS;
  const id = valid ? (saved!.id as string) : newId();
  store.setItem(SESSION_KEY, JSON.stringify({ id, last: now }));
  return id;
}

/** ลบรหัสทั้งหมด (เมื่อผู้ใช้ไม่ยินยอม/ถอนความยินยอม) */
export function clearAnalyticsIds(store: IdStorage): void {
  store.removeItem(VISITOR_KEY);
  store.removeItem(SESSION_KEY);
}
