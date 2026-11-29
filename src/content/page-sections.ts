/**
 * sectionKey (Semantic ID) ของแต่ละหน้า — รูปแบบ "<หน้า>.<ชื่อส่วน>" ตรงกับ sectionKey ในระบบหลังบ้าน
 * ลำดับใน array = ลำดับที่แสดงบนหน้า
 * เพิ่ม section ใหม่: ตั้ง sectionKey ในหลังบ้าน แล้วเติม key ในรายการของหน้านั้นตรงตำแหน่งที่จะแสดง
 */
/** หน้าแรก /[locale] */
export const HOME_SECTIONS = {
  banner: "home.banner",
  hero: "home.hero",
  whatCoolingTower: "home.what-cooling-tower",
  cause: "home.cause",
  process: "home.process",
  proCleaning: "home.pro-cleaning",
  homeService: "home.home-service",
  agent: "home.agent",
  customer: "home.customer",
  imageSlideLR: "home.image-slide-lr",
  imageSlideRL: "home.image-slide-rl",
  productImage: "home.product-image",
} as const;

/** หน้าเกี่ยวกับเรา /[locale]/about */
export const ABOUT_SECTIONS = {
  aboutHero: "about.about-hero",
  expertise: "about.expertise",
  ourProductAndService: "about.our-product-and-service",
  vision: "about.vision",
  productAndService: "about.product-and-service",
  process: "about.process",
  quality: "about.quality",
  sustain: "about.sustain",
  whyChooseRunpar: "about.why-choose-runpar",
} as const;

/** หน้าติดต่อเรา /[locale]/contact */
export const CONTACT_SECTION = "contact.main";

/** ส่วน hero ของหน้ารวมบริการ /[locale]/services */
export const SERVICES_HERO_SECTIONS = [
  "services.overview.industrial-chemicals-distribution",
  "services.overview.consumer-goods-manufacturing-plants",
  "services.overview.main-services-include",
  "services.overview.custom-chemical-blending-service",
  "services.overview.machinery-maintenance-service",
] as const;
