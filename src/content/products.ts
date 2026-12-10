/**
 * หน้าสินค้า (/th/products): รายการเคมีและกลุ่มสินค้า
 * เพิ่ม/แก้สินค้า: แก้ในไฟล์นี้ รูปสินค้าอยู่ที่ public/image/products/<slug>.webp
 * (หน้าสินค้ามีเฉพาะภาษาไทย: /en/products redirect ไป /th/products จนกว่าจะมีคำแปล)
 */

/** ระบบ/งานของลูกค้า ใช้กรองสินค้าในหน้าสินค้า */
export type ProductSystem = "boiler" | "cooling" | "chiller" | "descale" | "clean";

export const productSystems: { value: ProductSystem | "all"; label: string }[] = [
  { value: "all", label: "ดูทั้งหมด" },
  { value: "boiler", label: "หม้อไอน้ำ (Boiler)" },
  { value: "cooling", label: "Cooling Tower" },
  { value: "chiller", label: "Chiller และ Condenser" },
  { value: "descale", label: "ล้างตะกรันและสนิม / ปกป้องผิวโลหะ" },
  { value: "clean", label: "ขจัดคราบอินทรีย์ ตะไคร่ ไขมัน น้ำมัน" },
];

export type Product = {
  slug: string;
  name: string;
  description: string;
  systems: ProductSystem[];
};

export type ProductGroup = {
  id: string;
  title: string;
  description: string;
  note?: { title: string; text: string };
  products: Product[];
};

export const productGroups: ProductGroup[] = [
  {
    id: "boiler",
    title: "เคมีดูแลน้ำหม้อไอน้ำ Boiler",
    description:
      "ดูแลทั้งตะกรันและตะกอนในหม้อไอน้ำ รวมถึงการกัดกร่อนจากออกซิเจนละลายในน้ำป้อน โดยเลือกเคมีตามคุณภาพน้ำและสภาพการเดินเครื่องของแต่ละโรงงาน",
    products: [
      {
        slug: "mendeloid-9116",
        name: "MENDELOID 9116",
        description:
          "ควบคุมตะกรันแร่และตะกอนในน้ำหม้อไอน้ำระหว่างเดินเครื่อง เหมาะกับระบบที่ใช้น้ำป้อนความกระด้างต่ำ เช่น น้ำที่ผ่านเครื่องทำน้ำอ่อน",
        systems: ["boiler"],
      },
      {
        slug: "mendeloid-9114",
        name: "MENDELOID 9114",
        description: "ลดออกซิเจนละลายในน้ำป้อนหม้อไอน้ำ เพื่อช่วยควบคุมการกัดกร่อนจากออกซิเจน",
        systems: ["boiler"],
      },
    ],
  },
  {
    id: "cooling",
    title: "เคมีดูแลน้ำหล่อเย็น Cooling Tower",
    description: "ดูแลน้ำหมุนเวียนให้ครอบคลุมปัญหาตะกรัน การกัดกร่อน และตะไคร่ สำหรับโรงงานและอาคารที่ต้องการจัดหาเคมีดูแลระบบประจำ",
    products: [
      {
        slug: "mendeloid-c-2007",
        name: "MENDELOID C-2007",
        description: "ป้องกันตะกรันและยับยั้งการกัดกร่อนในน้ำหมุนเวียนของ Cooling Tower สำหรับการดูแลระบบระหว่างเดินเครื่อง",
        systems: ["cooling"],
      },
      {
        slug: "mendeloid-c-211-bi",
        name: "MENDELOID C-211 BI",
        description:
          "ควบคุมจุลินทรีย์และตะไคร่ในน้ำหล่อเย็นของ Cooling Tower และใช้กับวงจรน้ำระบบปิดของ Chiller และ Condenser ได้เมื่อต้องการควบคุมตะไคร่",
        systems: ["cooling", "chiller"],
      },
    ],
  },
  {
    id: "other",
    title: "เคมีสำหรับระบบอื่นและงานล้างคราบ",
    description:
      "ครอบคลุมงานดูแลวงจรน้ำ Chiller และ Condenser งานล้างตะกรันและสนิม งานปกป้องผิวโลหะหลังล้าง และงานขจัดคราบอินทรีย์ ไขมัน และน้ำมัน",
    note: {
      title: "จุดเด่น A/B Series",
      text: "ผลิตภัณฑ์ทำความสะอาดสูตรน้ำที่ใช้กรดอินทรีย์ซึ่งพบได้ในธรรมชาติ เช่น กรดซิตริกและกรดแลกติก พัฒนาสำหรับงานขจัดคราบตะกรัน สนิม และคราบอินทรีย์ตามการใช้งานของแต่ละสูตร",
    },
    products: [
      {
        slug: "mendeloid-c-2510",
        name: "MENDELOID C-2510",
        description: "ยับยั้งการกัดกร่อนในวงจรน้ำของ Chiller และ Condenser",
        systems: ["chiller"],
      },
      {
        slug: "descale-powder",
        name: "Descale Powder",
        description: "ผงขจัดตะกรันแร่และสนิมเบาที่เกิดขึ้นแล้ว ใช้กับ Boiler, Condenser, เครื่องแลกเปลี่ยนความร้อน และระบบท่อ",
        systems: ["descale", "boiler"],
      },
      {
        slug: "attex-passivation",
        name: "ATTEX Passivation",
        description: "ช่วยปกป้องผิวโลหะจากการกัดกร่อน หลังล้าง Cooling Tower ด้วยเคมี",
        systems: ["descale", "cooling"],
      },
      {
        slug: "a-1g",
        name: "A-1G",
        description: "ขจัดคราบสนิมฝังแน่นเฉพาะจุด บนผิวเหล็ก เช่น อะไหล่และโครงเครื่อง",
        systems: ["descale"],
      },
      {
        slug: "a-2g-green",
        name: "A-2G Green",
        description: "น้ำยาแช่ล้างคราบสนิมและตะกรันสูตรฟองต่ำ สำหรับชิ้นส่วนเหล็กที่ถอดแช่ล้างได้",
        systems: ["descale"],
      },
      {
        slug: "b-1g",
        name: "B-1G",
        description: "ขจัดคราบอินทรีย์และคราบตะไคร่ที่เกาะบนพื้นผิว",
        systems: ["clean"],
      },
      {
        slug: "degreaser-d1-dc",
        name: "Degreaser D1-DC",
        description: "น้ำยาขจัดคราบไขมันและคราบน้ำมัน สำหรับพื้นโรงงาน ผิวภายนอกเครื่องจักร และอุปกรณ์อุตสาหกรรม",
        systems: ["clean"],
      },
    ],
  },
];

export const productCount = productGroups.reduce((n, g) => n + g.products.length, 0);

export const productImage = (slug: string) => `/image/products/${slug}.webp`;

/** ข้อมูลที่ควรเตรียมก่อนสอบถาม (ส่วน "เตรียมข้อมูลนี้ไว้") */
export const prepLists: { title: string; items: { text: string; optional?: boolean }[] }[] = [
  {
    title: "หม้อไอน้ำ Boiler",
    items: [
      { text: "ขนาดหรือกำลังผลิตไอน้ำ" },
      { text: "ระบบปรับสภาพน้ำป้อน" },
      { text: "เคมีที่ใช้อยู่" },
      { text: "ผลตรวจน้ำล่าสุด", optional: true },
    ],
  },
  {
    title: "Cooling Tower",
    items: [
      { text: "ขนาดหรือจำนวนเครื่อง" },
      { text: "ปัญหาที่พบ" },
      { text: "เคมีที่ใช้อยู่" },
      { text: "ผลตรวจน้ำล่าสุด", optional: true },
    ],
  },
];

export const whyRunpar: { title: string; text: string }[] = [
  { title: "ผลิตและพัฒนาสูตรเองที่สมุทรปราการ", text: "ซื้อตรงจากผู้ผลิตในราคาโรงงาน" },
  { title: "มีทีมล้างและดูแล Cooling Tower", text: "เข้าใจปัญหาตะกรัน สนิม และตะไคร่ที่เจอจริงในโรงงาน" },
  {
    title: "รับผสมสูตรตามสั่ง",
    text: "ปรับสูตรให้เหมาะกับกระบวนการผลิต เครื่องจักร และคุณภาพน้ำของแต่ละโรงงาน",
  },
];
