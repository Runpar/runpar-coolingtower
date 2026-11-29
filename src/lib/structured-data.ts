/**
 * builder ของ schema.org (JSON-LD) — ใช้กับ <JsonLd data={...} />
 * ทดสอบผลด้วย https://search.google.com/test/rich-results
 */
import type { Locale } from "@/lib/i18n";
import { absoluteUrl, localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";

const BUSINESS_ID = `${site.url}/#business`;

const areaServed = site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name }));

/** ข้อมูลธุรกิจ — ใส่ทุกหน้า (อยู่ใน layout) */
export function localBusinessSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: site.name[locale],
    alternateName: locale === "th" ? site.name.en : site.name.th,
    url: absoluteUrl(localizedPath(locale, "")),
    telephone: site.companyPhoneIntl,
    email: site.email,
    image: absoluteUrl(site.defaultOgImage[locale]),
    logo: absoluteUrl(site.logo),
    address: { "@type": "PostalAddress", ...site.address },
    areaServed,
    sameAs: [site.facebook],
  };
}

export function serviceSchema(input: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(localizedPath(input.locale, input.path)),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    provider: { "@id": BUSINESS_ID },
    areaServed,
  };
}

export function articleSchema(input: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image?: string;
}) {
  const url = absoluteUrl(localizedPath(input.locale, input.path));
  const organization = {
    "@type": "Organization",
    name: site.name.en,
    logo: { "@type": "ImageObject", url: absoluteUrl(site.logo) },
  };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    inLanguage: input.locale,
    image: [absoluteUrl(input.image ?? site.defaultOgImage[input.locale])],
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: organization,
    publisher: organization,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

const HOME_LABEL: Record<Locale, string> = { th: "หน้าแรก", en: "Home" };

/** breadcrumb — หน้าแรกถูกใส่เป็นรายการแรกให้อัตโนมัติ */
export function breadcrumbSchema(locale: Locale, items: { name: string; path: string }[]) {
  const all = [{ name: HOME_LABEL[locale], path: "" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(locale, item.path)),
    })),
  };
}

/** รายการหน้าที่เรียงลำดับ เช่น บริการทั้งหมดในหน้ารวมบริการ */
export function itemListSchema(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(localizedPath(locale, item.path)),
    })),
  };
}
