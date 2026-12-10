import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * title / description ของหน้าคงที่ (หน้าบริการและบทความดึงจาก API)
 * title ต้องไม่ซ้ำกันทุกหน้า ไม่เกิน 60 ตัวอักษร (TITLE_MAX), description ควรยาว 70–160 ตัวอักษรและมีคำค้นหลัก
 */
export type StaticPageKey = "home" | "about" | "services" | "products" | "blog" | "contact";

export const pageSeo: Record<StaticPageKey, Record<Locale, { title: string; description: string }>> = {
  home: {
    th: {
      title: "ล้าง Cooling Tower & บำรุงรักษาเครื่องจักร | บริษัท รันภา จำกัด",
      description:
        "ล้าง Cooling Tower บำรุงรักษาเครื่องจักร และเคมีภัณฑ์อุตสาหกรรม ป้องกันตะกรัน สนิม ตะไคร่ ลดการใช้พลังงาน บริการสมุทรปราการ กรุงเทพฯ และทั่วประเทศ",
    },
    en: {
      title: "Cooling Tower Cleaning & Industrial Maintenance | Runpar",
      description:
        "Cooling tower cleaning, industrial machinery maintenance and chemicals that prevent scale, rust and algae. Serving Samut Prakan, Bangkok and nationwide.",
    },
  },
  about: {
    th: {
      title: "บริษัท รันภา จำกัด | เกี่ยวกับเรา",
      description:
        "บริษัท รันภา จำกัด (Runpar Co., Ltd.) ผู้เชี่ยวชาญเคมีอุตสาหกรรม ล้าง Cooling Tower ซ่อมผนัง และเคลือบผิว เน้นคุณภาพ ความปลอดภัย และความยั่งยืน",
    },
    en: {
      title: "Runpar Co., Ltd. | About Us",
      description:
        "Runpar Co., Ltd. is a trusted partner for industrial chemicals, cooling tower cleaning, wall repair and surface coating, committed to quality and safety.",
    },
  },
  services: {
    th: {
      title: "บริการล้าง Cooling Tower และเคมีภัณฑ์อุตสาหกรรม | Runpar",
      description:
        "รวมบริการล้างและซ่อม Cooling Tower ตรวจตู้ควบคุมไฟฟ้า เคมีป้องกันตะกรัน สนิม ตะไคร่ และรับผสมสูตรเคมีตามสั่ง สมุทรปราการ กรุงเทพฯ และทั่วประเทศ",
    },
    en: {
      title: "Cooling Tower Cleaning & Industrial Chemicals | Runpar",
      description:
        "Cooling tower cleaning and repair, control panel inspection, anti-scale, anti-rust and anti-algae chemicals, and custom chemical blending across Thailand.",
    },
  },
  // หน้าสินค้ามีเฉพาะภาษาไทย (en ใช้เป็นค่าสำรองเท่านั้น: /en/products redirect ไป /th/products)
  products: {
    th: {
      title: "เคมีบอยเลอร์ เคมี Cooling Tower และน้ำยาล้างตะกรัน | Runpar",
      description:
        "เคมีดูแลน้ำหม้อไอน้ำ Boiler น้ำหล่อเย็น Cooling Tower Chiller Condenser และน้ำยาล้างตะกรัน สนิม คราบน้ำมัน จากบริษัท รันภา จำกัด สอบถามทาง LINE หรือโทร",
    },
    en: {
      title: "Boiler & Cooling Tower Water Treatment Chemicals | Runpar",
      description:
        "Boiler and cooling tower water treatment chemicals, chiller and condenser corrosion inhibitors, and descaling and degreasing cleaners from Runpar Co., Ltd.",
    },
  },
  blog: {
    th: {
      title: "บทความ Cooling Tower และเคมีภัณฑ์อุตสาหกรรม | บริษัท รันภา จำกัด",
      description:
        "รวมบทความความรู้เกี่ยวกับการล้างและบำรุงรักษาระบบ Cooling Tower การป้องกันตะกรัน สนิม ตะไคร่ และเคมีภัณฑ์อุตสาหกรรม จากทีมผู้เชี่ยวชาญ Runpar",
    },
    en: {
      title: "Cooling Tower & Industrial Chemical Articles | Runpar",
      description:
        "Articles about cooling tower cleaning and maintenance, preventing scale, rust and algae, and industrial chemicals from the Runpar expert team.",
    },
  },
  contact: {
    th: {
      title: "ติดต่อเรา | บริษัท รันภา จำกัด – ล้าง Cooling Tower สมุทรปราการ",
      description: `ติดต่อบริษัท รันภา จำกัด รับล้าง Cooling Tower และบำรุงรักษาเครื่องจักรอุตสาหกรรม สมุทรปราการ กรุงเทพฯ โทร ${site.companyPhone} (บริษัท) ${site.phone} (${site.contactPerson.th}) LINE ${site.line}`,
    },
    en: {
      title: "Contact Runpar | Cooling Tower Cleaning, Samut Prakan",
      description: `Contact Runpar for cooling tower cleaning and machinery maintenance in Samut Prakan. Call ${site.companyPhone} (company), ${site.phone} (${site.contactPerson.en}) or LINE ${site.line}.`,
    },
  },
};

/** ชื่อหน้าใน breadcrumb */
export const breadcrumbLabels: Record<Exclude<StaticPageKey, "home">, Record<Locale, string>> = {
  about: { th: "เกี่ยวกับเรา", en: "About Us" },
  services: { th: "บริการของเรา", en: "Our Services" },
  products: { th: "สินค้า", en: "Products" },
  blog: { th: "บทความ", en: "Articles" },
  contact: { th: "ติดต่อเรา", en: "Contact Us" },
};
