import { lineIdFromUrl } from "@/lib/api/mappers";
import type { BulletItem, CompanyInfo, Localized } from "@/lib/api/types";
import { site } from "@/lib/site";
import { COMPANY_PHONE_NOTE, CONTACT_HEADING } from "@/content/contact";
import type { Locale } from "@/lib/i18n";

const same = (text: string): Localized => ({ th: text, en: text });

export interface ContactPhone {
  number: string;
  /** ข้อความในวงเล็บ: "บริษัท" สำหรับเบอร์บริษัท, ชื่อผู้ติดต่อสำหรับเบอร์ส่วนตัว */
  note: Localized;
}

/**
 * เบอร์ที่แสดงบนเว็บ: เบอร์บริษัทก่อน ตามด้วยเบอร์ส่วนตัวของผู้ติดต่อ
 * วงเล็บของเบอร์ส่วนตัวใช้ชื่อสั้น site.contactPerson ("คุณพัฒนะ") ทุกที่ — ไม่ใช้ชื่อเต็มจากหลังบ้าน
 */
export function contactPhones(personPhone: string = site.phone): ContactPhone[] {
  return [
    { number: site.companyPhone, note: COMPANY_PHONE_NOTE },
    { number: personPhone, note: site.contactPerson },
  ];
}

/** ข้อความเบอร์ เช่น "094-458-5655 (บริษัท)", "082-263-9141 (คุณพัฒนะ)" */
export function phoneText(phone: ContactPhone, locale: Locale): string {
  return `${phone.number} (${phone.note[locale]})`;
}

/** ลิงก์เพิ่มเพื่อน LINE จาก LINE ID */
export function lineHref(lineId: string): string {
  return `https://line.me/R/ti/p/~${lineId}`;
}

/** ค่า href="tel:..." (ตัด - และช่องว่าง) */
export function telHref(number: string): string {
  return `tel:${number.replace(/[^0-9+]/g, "")}`;
}

/**
 * ข้อมูลติดต่อจากข้อมูลบริษัท (หน้าแรก, about, กล่องติดต่อท้ายบทความ)
 * ช่องที่หลังบ้านยังว่าง (หรือดึงข้อมูลบริษัทไม่ได้) ใช้ค่าจาก src/lib/site.ts
 */
export function companyContactDetails(info: CompanyInfo | null) {
  const person = info?.contacts[0];
  return {
    name: info?.name.th ? info.name : site.name,
    address: info?.address.th ? info.address : site.addressText,
    phones: contactPhones(person?.phone || site.phone),
    email: person?.email || site.email,
    lineId: lineIdFromUrl(info?.social.line[0]?.url ?? "") || site.line,
    website: new URL(site.url).host,
  };
}

export function companyContactSection(info: CompanyInfo | null): { data: { bulletsItems: BulletItem[] } } {
  const { name, address, phones, email, lineId, website } = companyContactDetails(info);

  return {
    data: {
      bulletsItems: [
        CONTACT_HEADING,
        // title ภาษาไทยต้องมีคำว่า "บริษัท" — HomeContact ใช้แยกช่องที่อยู่ไปแสดงด้านซ้าย
        { title: { th: `${name.th} (${name.en})`, en: name.en }, description: address },
        // หัวข้อต้องเป็น "โทรศัพท์"/"Tel" (HomeContact ใช้ทำลิงก์ tel:) และห้ามมีคำว่า "บริษัท" (จะถูกนับเป็นที่อยู่)
        ...phones.map((phone) => ({
          title: { th: "โทรศัพท์", en: "Tel" },
          description: { th: phoneText(phone, "th"), en: phoneText(phone, "en") },
        })),
        { title: { th: "อีเมล", en: "Email" }, description: same(email) },
        { title: { th: "เว็บไซต์", en: "Website" }, description: same(website) },
        { title: { th: "LINE", en: "LINE" }, description: same(lineId) },
      ],
    },
  };
}
