import JsonLd from "@/components/seo/JsonLd";
import type { Service } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { breadcrumbLabels } from "@/content/seo";

/** Service + BreadcrumbList ของหน้าบริการย่อย */
export default function ServiceJsonLd({ locale, slug, service }: { locale: Locale; slug: string; service?: Service }) {
  const path = `/services/${slug}`;
  const name = service?.title[locale] || slug;
  return (
    <JsonLd
      data={[
        serviceSchema({
          locale,
          name,
          description: service?.description[locale] || name,
          path,
          image: service?.image?.url,
        }),
        breadcrumbSchema(locale, [
          { name: breadcrumbLabels.services[locale], path: "/services" },
          { name, path },
        ]),
      ]}
    />
  );
}
