import { env } from "@/lib/env";

/**
 * ข้อมูลบริษัท — แหล่งข้อมูลเดียวของทั้งเว็บ
 * ห้ามเขียนเบอร์โทร อีเมล ที่อยู่ หรือชื่อบริษัทซ้ำในไฟล์อื่น ให้ import จากที่นี่
 */
export const site = {
  name: { th: "บริษัท รันภา จำกัด", en: "Runpar Co., Ltd." },
  brand: "Runpar",
  url: env.siteUrl,
  /** เบอร์บริษัท (เบอร์หลักของธุรกิจ — ใช้ใน JSON-LD) */
  companyPhone: "094-458-5655",
  companyPhoneIntl: "+66944585655",
  /** เบอร์ส่วนตัวของผู้ติดต่อ (contactPerson) — หลังบ้านเก็บเบอร์นี้ไว้ที่ "ผู้ติดต่อ" */
  phone: "082-263-9141",
  phoneIntl: "+66822639141",
  contactPerson: { th: "คุณพัฒนะ", en: "Khun Pattana" },
  line: "pattana-w",
  email: "runpar2025@gmail.com",
  address: {
    streetAddress: "72 ซอย 1 ถนนศรีสมุทร ตำบลปากน้ำ",
    addressLocality: "อำเภอเมืองสมุทรปราการ",
    addressRegion: "สมุทรปราการ",
    postalCode: "10270",
    addressCountry: "TH",
  },
  /** ที่อยู่แบบข้อความเต็ม (ใช้แสดงผล) */
  addressText: {
    th: "72 ซอย 1 ถนนศรีสมุทร ตำบลปากน้ำ อำเภอเมืองสมุทรปราการ จังหวัดสมุทรปราการ 10270",
    en: "72 Soi 1, Srisamut Road, Paknam Subdistrict, Mueang Samut Prakan, Samut Prakan 10270, Thailand",
  },
  areaServed: ["สมุทรปราการ", "กรุงเทพมหานคร", "ประเทศไทย"],
  /** พื้นที่ให้บริการแบบข้อความ (แสดงในหน้าติดต่อ) — areaServed ด้านบนใช้ใน JSON-LD */
  areaServedText: { th: "สมุทรปราการ · กรุงเทพมหานคร · ทั่วประเทศ", en: "Samut Prakan · Bangkok · Nationwide" },
  facebook: "https://www.facebook.com/share/1BcA9yu6Nd/",
  /** ลิงก์แผนที่ Google Maps ของสำนักงาน */
  mapsUrl: "https://www.google.com/maps?q=13.5978300,100.5981120",
  /** เครดิตผู้พัฒนาเว็บ (แสดงท้ายเว็บ) */
  credit: { name: "eecsearch.co.th", url: "https://eecsearch.co.th" },
  /** URL เพจสำหรับ Facebook Page Plugin (embed) */
  facebookPageId: "61584275315755",
  website: "www.runpar.co.th",
  logo: "/image/runper-logo.png",
  defaultOgImage: {
    th: "/image/runper-banner-desktop-th.jpg",
    en: "/image/runper-banner-desktop-en.jpg",
  },
  gaId: "G-TPSGP4QEVC",
} as const;
