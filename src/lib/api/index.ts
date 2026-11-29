/** Data layer — หน้าเว็บ import จากที่นี่ (ยกเว้น client component ที่ใช้ visitors.ts โดยตรง) */
export { getSections, getSection, getSectionsByKeys, getSectionMap } from "@/lib/api/sections";
export {
  getServices,
  getService,
  getBlockServices,
  getServicesWithPages,
  hasServicePage,
  isBlockService,
} from "@/lib/api/services";
export { getCompanyInfo } from "@/lib/api/company";
export { getBlogs, getBlog } from "@/lib/api/blogs";
export { REVALIDATE_SECONDS } from "@/lib/api/cache";
export type * from "@/lib/api/types";
