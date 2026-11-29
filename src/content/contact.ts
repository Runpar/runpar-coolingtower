import type { Localized } from "@/lib/api/types";

/** วงเล็บหลังเบอร์บริษัท เช่น "094-458-5655 (บริษัท)" — เบอร์ส่วนตัวใช้ชื่อผู้ติดต่อแทน เช่น "082-263-9141 (คุณพัฒนะ)" */
export const COMPANY_PHONE_NOTE: Localized = { th: "บริษัท", en: "Company" };

/** หัวข้อและข้อความแนะนำของส่วน "ติดต่อ" (หน้าแรก, about) — ข้อมูลติดต่อมาจาก "ข้อมูลบริษัท" ในหลังบ้าน */
export const CONTACT_HEADING: { title: Localized; description: Localized } = {
  title: { th: "ติดต่อ Runpar", en: "Contact Runpar" },
  description: {
    th: "Runner Service Team – Cooling & Boiler Cleaning Services, Samut Prakan",
    en: "Runner Service Team – Cooling & Boiler Cleaning Services, Samut Prakan",
  },
};
