import type { Metadata } from "next";
import { env } from "@/lib/env";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** URL เต็มจาก path เช่น "/th/about" → "https://www.runpar.co.th/th/about" */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${env.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** path ที่มี locale นำหน้า: ("th", "/about") → "/th/about", ("en", "") → "/en" */
export function localizedPath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}

const OG_LOCALE: Record<Locale, string> = { th: "th_TH", en: "en_US" };

export interface BuildMetadataInput {
  locale: Locale;
  /** path ไม่รวม locale เช่น "" (หน้าแรก), "/about", "/services/anti-scale" */
  path: string;
  /** title เต็ม (ไม่มี template ต่อท้ายให้) ต้องไม่ซ้ำกับหน้าอื่น */
  title: string;
  /** meta description ต้องไม่ซ้ำกับหน้าอื่น ควรยาว 70–160 ตัวอักษร */
  description: string;
  /** รูปสำหรับแชร์ (path ใน public/ หรือ URL เต็ม) — ไม่ใส่ใช้ banner ของภาษานั้น */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * metadata ของทุกหน้า: title, description, canonical, hreflang, Open Graph, Twitter card
 * ทุกหน้าต้องใช้ฟังก์ชันนี้ใน generateMetadata — ห้ามสร้าง Metadata เอง
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(localizedPath(locale, path));
  const images = [absoluteUrl(image ?? site.defaultOgImage[locale])];

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(localizedPath(l, path))])),
        "x-default": absoluteUrl(localizedPath(defaultLocale, path)),
      },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name.en,
      locale: OG_LOCALE[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images,
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
