import type { Service } from "@/lib/api/types";

/** บริการที่ยังไม่มีรูปในหลังบ้าน (public/placeholder.png ไม่มีอยู่จริง) */
const FALLBACK_IMAGE = "/image/runper-logo.png";

type ServiceImages = Partial<Pick<Service, "gallery" | "image">>;

/** รูปปกการ์ด: ภาพแรกใน gallery → รูปหลัก → โลโก้ */
export function serviceCover(service: ServiceImages): string {
  return service.gallery?.[0]?.url || service.image?.url || FALLBACK_IMAGE;
}

/** ไอคอนวงกลมของการ์ด: รูปหลัก → โลโก้ */
export function serviceIcon(service: ServiceImages): string {
  return service.image?.url || FALLBACK_IMAGE;
}
