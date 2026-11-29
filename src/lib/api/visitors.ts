/**
 * นับผู้เข้าชม — ถูกเรียกจาก browser (VisitorCounter)
 * ห้าม import "@/lib/env" ในไฟล์นี้ (env.ts throw ได้) ใช้ process.env.NEXT_PUBLIC_* ตรงๆ
 */
export async function countCompanyVisitors(): Promise<{ count: number } | null> {
  const api = process.env.NEXT_PUBLIC_HUB_API_URL;
  const companyId = process.env.NEXT_PUBLIC_COMPANY_ID;
  if (!api || !companyId) return null;
  try {
    const res = await fetch(`${api}/api/track-visitor?id=${companyId}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return (await res.json()) as { count: number };
  } catch (err) {
    console.error("Error tracking visitor:", err);
    return null; // ไม่ throw ออกไป ป้องกันหน้าเว็บพัง
  }
}
