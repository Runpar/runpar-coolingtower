import type { Localized } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n";

export type NavService = { slug: string; title: Localized };

export type NavItem = {
  key: "home" | "services" | "products" | "blog" | "about" | "contact";
  label: Localized;
  path: string;
  children?: { label: Localized; path: string }[];
};

/** เมนูหลักของเว็บ (เรียงตามลำดับที่แสดง) — children ของบริการใช้เป็นรายการลิงก์บริการใน footer (header ไม่มีเมนูย่อย) */
export function navItems(services: NavService[]): NavItem[] {
  return [
    { key: "home", label: { th: "หน้าแรก", en: "Home" }, path: "" },
    {
      key: "services",
      label: { th: "บริการ", en: "Services" },
      path: "/services",
      children: services.map((s) => ({
        label: { th: s.title.th, en: s.title.en || s.title.th },
        path: `/services/${s.slug}`,
      })),
    },
    { key: "products", label: { th: "สินค้า", en: "Products" }, path: "/products" },
    { key: "blog", label: { th: "บทความ", en: "Articles" }, path: "/blog" },
    { key: "about", label: { th: "เกี่ยวกับเรา", en: "About Us" }, path: "/about" },
    { key: "contact", label: { th: "ติดต่อเรา", en: "Contact Us" }, path: "/contact" },
  ];
}

/** สลับ locale หน้าแรกของ path (เก็บ query/hash ไว้) เช่น /th/blog/x → /en/blog/x */
export function switchLocalePath(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(th|en)(?=[/?#]|$)/, "");
  const normalized = rest === "/" ? "" : rest;
  return `/${target}${normalized}`;
}

/** home ตรงกับ /th, /en เท่านั้น; เมนูอื่นตรงกับ path และ path ย่อย */
export function isActivePath(pathname: string, path: string): boolean {
  const rest = pathname.replace(/^\/(th|en)(?=[/?#]|$)/, "").replace(/[?#].*$/, "");
  const current = rest.replace(/\/+$/, "");
  if (path === "") return current === "";
  return current === path || current.startsWith(`${path}/`);
}
