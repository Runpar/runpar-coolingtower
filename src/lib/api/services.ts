import { cache } from "react";
import { hubGet } from "@/lib/api/client";
import { mapList, toService } from "@/lib/api/mappers";
import type { Service } from "@/lib/api/types";

export const getServices = cache(async (): Promise<Service[]> => {
  const raw = await hubGet<unknown>("/api/company/services-and-products", "services", []);
  return mapList(raw, toService);
});

export async function getService(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((service) => service.slug === slug);
}

/**
 * บริการที่มีหน้า /services/[slug] = มีเนื้อหา (contentBlocks) ในหน้า "สินค้าและบริการ" ของหลังบ้าน
 * ทุกบริการแสดงจาก contentBlocks — บริการที่ยังไม่มีเนื้อหาจะเป็น 404 และไม่อยู่ในเมนู/sitemap
 */
export function isBlockService(service: Service): boolean {
  return service.contentBlocks.length > 0;
}

export async function getBlockServices(): Promise<Service[]> {
  return (await getServices()).filter(isBlockService);
}

/** บริการที่มีหน้าเว็บจริง (มี contentBlocks) — บริการอื่นใน API จะเป็น 404 */
export function hasServicePage(service: Service): boolean {
  return isBlockService(service);
}

/** รายการบริการสำหรับเมนู หน้ารวมบริการ และ sitemap — เรียงตามลำดับในหลังบ้าน */
export async function getServicesWithPages(): Promise<Service[]> {
  return (await getServices()).filter(hasServicePage);
}
