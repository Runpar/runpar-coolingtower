import type { Locale } from "@/lib/i18n";

/**
 * หน้าสินค้า (/th/products, /en/products): รายการเคมี กลุ่มสินค้า และข้อความทั้งหน้า (ไทย/อังกฤษ)
 * เพิ่ม/แก้สินค้า: แก้ในไฟล์นี้ รูปสินค้าอยู่ที่ public/image/products/<slug>.webp
 */

type Text = Record<Locale, string>;

/** ระบบ/งานของลูกค้า ใช้กรองสินค้าในหน้าสินค้า */
export type ProductSystem = "boiler" | "cooling" | "chiller" | "descale" | "clean";

export const productSystems: { value: ProductSystem | "all"; label: Text }[] = [
  { value: "all", label: { th: "ดูทั้งหมด", en: "Show all" } },
  { value: "boiler", label: { th: "หม้อไอน้ำ (Boiler)", en: "Boilers" } },
  { value: "cooling", label: { th: "Cooling Tower", en: "Cooling towers" } },
  { value: "chiller", label: { th: "Chiller และ Condenser", en: "Chillers and condensers" } },
  {
    value: "descale",
    label: { th: "ล้างตะกรันและสนิม / ปกป้องผิวโลหะ", en: "Scale and rust removal / metal protection" },
  },
  {
    value: "clean",
    label: { th: "ขจัดคราบอินทรีย์ ตะไคร่ ไขมัน น้ำมัน", en: "Organic deposits, algae, grease and oil" },
  },
];

export type Product = {
  slug: string;
  name: string;
  description: Text;
  systems: ProductSystem[];
};

export type ProductGroup = {
  id: string;
  title: Text;
  description: Text;
  note?: { title: Text; text: Text };
  products: Product[];
};

export const productGroups: ProductGroup[] = [
  {
    id: "boiler",
    title: { th: "เคมีดูแลน้ำหม้อไอน้ำ Boiler", en: "Boiler Water Treatment" },
    description: {
      th: "ดูแลทั้งตะกรันและตะกอนในหม้อไอน้ำ รวมถึงการกัดกร่อนจากออกซิเจนละลายในน้ำป้อน โดยเลือกเคมีตามคุณภาพน้ำและสภาพการเดินเครื่องของแต่ละโรงงาน",
      en: "Controls scale and sludge inside the boiler, as well as corrosion caused by dissolved oxygen in the feedwater. Chemicals are chosen to suit each plant's water quality and operating conditions.",
    },
    products: [
      {
        slug: "mendeloid-9116",
        name: "MENDELOID 9116",
        description: {
          th: "ควบคุมตะกรันแร่และตะกอนในน้ำหม้อไอน้ำระหว่างเดินเครื่อง เหมาะกับระบบที่ใช้น้ำป้อนความกระด้างต่ำ เช่น น้ำที่ผ่านเครื่องทำน้ำอ่อน",
          en: "Controls mineral scale and sludge in boiler water during operation. Suited to systems with low-hardness feedwater, such as water from a softener.",
        },
        systems: ["boiler"],
      },
      {
        slug: "mendeloid-9114",
        name: "MENDELOID 9114",
        description: {
          th: "ลดออกซิเจนละลายในน้ำป้อนหม้อไอน้ำ เพื่อช่วยควบคุมการกัดกร่อนจากออกซิเจน",
          en: "Reduces dissolved oxygen in boiler feedwater to help control oxygen corrosion.",
        },
        systems: ["boiler"],
      },
    ],
  },
  {
    id: "cooling",
    title: { th: "เคมีดูแลน้ำหล่อเย็น Cooling Tower", en: "Cooling Tower Water Treatment" },
    description: {
      th: "ดูแลน้ำหมุนเวียนให้ครอบคลุมปัญหาตะกรัน การกัดกร่อน และตะไคร่ สำหรับโรงงานและอาคารที่ต้องการจัดหาเคมีดูแลระบบประจำ",
      en: "Treats circulating water against scale, corrosion and algae, for factories and buildings that need a regular supply of maintenance chemicals.",
    },
    products: [
      {
        slug: "mendeloid-c-2007",
        name: "MENDELOID C-2007",
        description: {
          th: "ป้องกันตะกรันและยับยั้งการกัดกร่อนในน้ำหมุนเวียนของ Cooling Tower สำหรับการดูแลระบบระหว่างเดินเครื่อง",
          en: "Prevents scale and inhibits corrosion in cooling tower circulating water, for treatment while the system is running.",
        },
        systems: ["cooling"],
      },
      {
        slug: "mendeloid-c-211-bi",
        name: "MENDELOID C-211 BI",
        description: {
          th: "ควบคุมจุลินทรีย์และตะไคร่ในน้ำหล่อเย็นของ Cooling Tower และใช้กับวงจรน้ำระบบปิดของ Chiller และ Condenser ได้เมื่อต้องการควบคุมตะไคร่",
          en: "Controls microorganisms and algae in cooling tower water. Can also be used in closed-loop chiller and condenser water circuits when algae control is needed.",
        },
        systems: ["cooling", "chiller"],
      },
    ],
  },
  {
    id: "other",
    title: { th: "เคมีสำหรับระบบอื่นและงานล้างคราบ", en: "Other Systems and Cleaning Chemicals" },
    description: {
      th: "ครอบคลุมงานดูแลวงจรน้ำ Chiller และ Condenser งานล้างตะกรันและสนิม งานปกป้องผิวโลหะหลังล้าง และงานขจัดคราบอินทรีย์ ไขมัน และน้ำมัน",
      en: "Covers chiller and condenser water circuits, scale and rust removal, metal surface protection after cleaning, and removal of organic deposits, grease and oil.",
    },
    note: {
      title: { th: "จุดเด่น A/B Series", en: "About the A/B Series" },
      text: {
        th: "ผลิตภัณฑ์ทำความสะอาดสูตรน้ำที่ใช้กรดอินทรีย์ซึ่งพบได้ในธรรมชาติ เช่น กรดซิตริกและกรดแลกติก พัฒนาสำหรับงานขจัดคราบตะกรัน สนิม และคราบอินทรีย์ตามการใช้งานของแต่ละสูตร",
        en: "Water-based cleaners made with naturally occurring organic acids such as citric acid and lactic acid, developed to remove scale, rust and organic deposits according to each formula's purpose.",
      },
    },
    products: [
      {
        slug: "mendeloid-c-2510",
        name: "MENDELOID C-2510",
        description: {
          th: "ยับยั้งการกัดกร่อนในวงจรน้ำของ Chiller และ Condenser",
          en: "Inhibits corrosion in chiller and condenser water circuits.",
        },
        systems: ["chiller"],
      },
      {
        slug: "descale-powder",
        name: "Descale Powder",
        description: {
          th: "ผงขจัดตะกรันแร่และสนิมเบาที่เกิดขึ้นแล้ว ใช้กับ Boiler, Condenser, เครื่องแลกเปลี่ยนความร้อน และระบบท่อ",
          en: "Powder for removing existing mineral scale and light rust from boilers, condensers, heat exchangers and pipework.",
        },
        systems: ["descale", "boiler"],
      },
      {
        slug: "attex-passivation",
        name: "ATTEX Passivation",
        description: {
          th: "ช่วยปกป้องผิวโลหะจากการกัดกร่อน หลังล้าง Cooling Tower ด้วยเคมี",
          en: "Helps protect metal surfaces from corrosion after chemical cleaning of a cooling tower.",
        },
        systems: ["descale", "cooling"],
      },
      {
        slug: "a-1g",
        name: "A-1G",
        description: {
          th: "ขจัดคราบสนิมฝังแน่นเฉพาะจุด บนผิวเหล็ก เช่น อะไหล่และโครงเครื่อง",
          en: "Spot-removes stubborn rust from steel surfaces such as spare parts and machine frames.",
        },
        systems: ["descale"],
      },
      {
        slug: "a-2g-green",
        name: "A-2G Green",
        description: {
          th: "น้ำยาแช่ล้างคราบสนิมและตะกรันสูตรฟองต่ำ สำหรับชิ้นส่วนเหล็กที่ถอดแช่ล้างได้",
          en: "Low-foam soak solution for removing rust and scale from steel parts that can be removed and immersed.",
        },
        systems: ["descale"],
      },
      {
        slug: "b-1g",
        name: "B-1G",
        description: {
          th: "ขจัดคราบอินทรีย์และคราบตะไคร่ที่เกาะบนพื้นผิว",
          en: "Removes organic deposits and algae from surfaces.",
        },
        systems: ["clean"],
      },
      {
        slug: "degreaser-d1-dc",
        name: "Degreaser D1-DC",
        description: {
          th: "น้ำยาขจัดคราบไขมันและคราบน้ำมัน สำหรับพื้นโรงงาน ผิวภายนอกเครื่องจักร และอุปกรณ์อุตสาหกรรม",
          en: "Removes grease and oil from factory floors, machine exteriors and industrial equipment.",
        },
        systems: ["clean"],
      },
    ],
  },
];

export const productCount = productGroups.reduce((n, g) => n + g.products.length, 0);

export const productImage = (slug: string) => `/image/products/${slug}.webp`;

/** ข้อมูลที่ควรเตรียมก่อนสอบถาม (ส่วน "เตรียมข้อมูลนี้ไว้") */
export const prepLists: { title: Text; items: { text: Text; optional?: boolean }[] }[] = [
  {
    title: { th: "หม้อไอน้ำ Boiler", en: "Boilers" },
    items: [
      { text: { th: "ขนาดหรือกำลังผลิตไอน้ำ", en: "Size or steam output" } },
      { text: { th: "ระบบปรับสภาพน้ำป้อน", en: "Feedwater treatment system" } },
      { text: { th: "เคมีที่ใช้อยู่", en: "Chemicals currently in use" } },
      { text: { th: "ผลตรวจน้ำล่าสุด", en: "Latest water test results" }, optional: true },
    ],
  },
  {
    title: { th: "Cooling Tower", en: "Cooling towers" },
    items: [
      { text: { th: "ขนาดหรือจำนวนเครื่อง", en: "Size or number of units" } },
      { text: { th: "ปัญหาที่พบ", en: "Problems you are seeing" } },
      { text: { th: "เคมีที่ใช้อยู่", en: "Chemicals currently in use" } },
      { text: { th: "ผลตรวจน้ำล่าสุด", en: "Latest water test results" }, optional: true },
    ],
  },
];

export const whyRunpar: { title: Text; text: Text }[] = [
  {
    title: { th: "ผลิตและพัฒนาสูตรเองที่สมุทรปราการ", en: "Made and formulated in-house in Samut Prakan" },
    text: { th: "ซื้อตรงจากผู้ผลิตในราคาโรงงาน", en: "Buy direct from the manufacturer at factory prices." },
  },
  {
    title: { th: "มีทีมล้างและดูแล Cooling Tower", en: "Our own cooling tower cleaning team" },
    text: {
      th: "เข้าใจปัญหาตะกรัน สนิม และตะไคร่ที่เจอจริงในโรงงาน",
      en: "We know the scale, rust and algae problems that real plants face.",
    },
  },
  {
    title: { th: "รับผสมสูตรตามสั่ง", en: "Custom blends to order" },
    text: {
      th: "ปรับสูตรให้เหมาะกับกระบวนการผลิต เครื่องจักร และคุณภาพน้ำของแต่ละโรงงาน",
      en: "Formulas adjusted to each plant's process, equipment and water quality.",
    },
  },
];

/** ข้อความอื่นในหน้าสินค้า */
export const catalogCopy: Record<
  Locale,
  {
    home: string;
    h1: [string, string, string];
    sub: [string, string, string];
    call: string;
    lineCta: string;
    productsTitle: string;
    productsLead: string;
    filterLabel: string;
    showing: [string, string];
    prepTitle: [string, string];
    prepLead: string;
    prepCta: string;
    optional: string;
    whyTitle: string;
    whyPhotoAlt: string;
    contactTitle: string;
    contactLead: string;
    callCompany: string;
  }
> = {
  th: {
    home: "หน้าแรก",
    h1: ["เคมีดูแลน้ำ Boiler", "และ Cooling Tower", "สำหรับโรงงานและอาคาร"],
    sub: ["รวมเคมีอุตสาหกรรม", "รายการ", "ครบทั้งงานกันตะกรัน กันกัดกร่อน ควบคุมตะไคร่ และงานล้างคราบ เลือกเคมีให้ตรงกับปัญหาของระบบคุณ"],
    call: "โทร",
    lineCta: "ปรึกษาทาง LINE",
    productsTitle: "สินค้าของเรา",
    productsLead: "เลือกเคมีตามระบบที่ใช้งาน สนใจตัวไหนสอบถามทาง LINE หรือโทรได้เลย",
    filterLabel: "ระบบหรืองานของคุณ",
    showing: ["แสดง", "รายการ"],
    prepTitle: ["เตรียมข้อมูลนี้ไว้", "เลือกเคมีได้ตรงขึ้น"],
    prepLead: "ส่งข้อมูลระบบให้ทีมงานทาง LINE เพื่อเลือกเคมีที่เหมาะกับคุณภาพน้ำและสภาพการเดินเครื่องของโรงงาน",
    prepCta: "ส่งข้อมูลทาง LINE",
    optional: "(ถ้ามี)",
    whyTitle: "ทำไมต้องเลือก",
    whyPhotoAlt: "ทีมงาน Runpar ล้าง Fill Pack ของ Cooling Tower",
    contactTitle: "สอบถามราคาและสูตรที่เหมาะกับระบบ",
    contactLead: "ติดต่อทีมงานได้โดยตรง หรือคุยกับคุณพัฒนะ (Mixx) ผู้พัฒนาสูตรเคมี",
    callCompany: "โทรบริษัท",
  },
  en: {
    home: "Home",
    h1: ["Boiler and Cooling Tower", "Water Treatment Chemicals", "for Factories and Buildings"],
    sub: [
      "",
      "industrial chemicals",
      "for scale prevention, corrosion control, algae control and cleaning. Choose the right chemical for your system's problem.",
    ],
    call: "Call",
    lineCta: "Ask us on LINE",
    productsTitle: "Our Products",
    productsLead: "Choose chemicals by the system you run. Ask about any product on LINE or by phone.",
    filterLabel: "Your system or job",
    showing: ["Showing", "products"],
    prepTitle: ["Have this information ready", "for a better match"],
    prepLead:
      "Send your system details to our team on LINE so we can choose chemicals that suit your water quality and operating conditions.",
    prepCta: "Send details on LINE",
    optional: "(if available)",
    whyTitle: "Why choose",
    whyPhotoAlt: "Runpar team cleaning a cooling tower fill pack",
    contactTitle: "Ask for prices and the right formula",
    contactLead: "Contact our team directly, or talk to Khun Pattana (Mixx), who develops our chemical formulas.",
    callCompany: "Company line",
  },
};
