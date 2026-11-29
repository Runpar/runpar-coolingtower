import type { Metadata } from "next";
import { getSectionsByKeys, getServicesWithPages } from "@/lib/api";
import { SERVICES_HERO_SECTIONS } from "@/content/page-sections";
import { asLocale } from "@/lib/i18n";
import type { LocaleParams } from "@/types/next";
import { buildMetadata } from "@/lib/seo";
import { itemListSchema } from "@/lib/structured-data";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLabels, pageSeo } from "@/content/seo";
import ServiceList from "@/components/sections/services/ServiceList";
import ServicesIntro from "@/components/sections/services/ServicesIntro";
import { ServicesIndustries, ServicesTextSections } from "@/components/sections/services/ServicesOverview";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return buildMetadata({ locale, path: "/services", ...pageSeo.services[locale] });
}

export default async function ServiceMainPage({ params }: LocaleParams) {
  const locale = asLocale((await params).locale);
  const [sections, allServices] = await Promise.all([
    getSectionsByKeys(SERVICES_HERO_SECTIONS),
    getServicesWithPages(),
  ]);

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: breadcrumbLabels.services[locale], path: "/services" }]} />
      <JsonLd
        data={itemListSchema(
          locale,
          allServices.map((service) => ({
            name: service.title?.[locale] || service.slug,
            path: `/services/${service.slug}`,
          })),
        )}
      />
      <div className="bg-black">
        <ServicesIntro section={sections.find((s) => s.type === "hero")} locale={locale} />
        <ServiceList services={allServices} locale={locale} />
        <ServicesTextSections sections={sections} locale={locale} />
        <ServicesIndustries section={sections.find((s) => s.type === "bullets")} locale={locale} />
      </div>
    </>
  );
}
