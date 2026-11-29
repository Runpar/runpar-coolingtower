import JsonLd from "@/components/seo/JsonLd";
import type { Locale } from "@/lib/i18n";
import { breadcrumbSchema } from "@/lib/structured-data";

/** BreadcrumbList ของหน้าย่อย (หน้าแรกถูกใส่ให้อัตโนมัติ) */
export default function BreadcrumbJsonLd({
  locale,
  items,
}: {
  locale: Locale;
  items: { name: string; path: string }[];
}) {
  return <JsonLd data={breadcrumbSchema(locale, items)} />;
}
