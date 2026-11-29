import { cache } from "react";
import { hubGet } from "@/lib/api/client";
import { toCompanyInfo } from "@/lib/api/mappers";
import type { CompanyInfo } from "@/lib/api/types";

/** ข้อมูลบริษัท (ชื่อ ที่อยู่ ผู้ติดต่อ social media) — แก้ได้ที่หน้า "ข้อมูลบริษัท" ในหลังบ้าน */
export const getCompanyInfo = cache(async (): Promise<CompanyInfo | null> => {
  const raw = await hubGet<unknown>("/api/company/info", "info", null);
  return toCompanyInfo(raw);
});
