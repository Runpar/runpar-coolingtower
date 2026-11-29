import type { Metadata } from "next";
import { getSectionMap, getServicesWithPages } from "@/lib/api";
import { ABOUT_SECTIONS } from "@/content/page-sections";
import { asLocale } from "@/lib/i18n";
import type { LocaleParams } from "@/types/next";
import { buildMetadata } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { breadcrumbLabels, pageSeo } from "@/content/seo";
import AboutPage from "@/components/sections/about/AboutPage";
import ContactCta from "@/components/sections/services/ContactCta";
import ServiceLinkGrid from "@/components/sections/services/ServiceLinkGrid";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return buildMetadata({ locale, path: "/about", ...pageSeo.about[locale] });
}

/** หน้าเกี่ยวกับเรา — section about.* จากหลังบ้าน → บริการของเรา (ลิงก์ภายใน) → กล่องติดต่อ */
export default async function AboutMainPage({ params }: LocaleParams) {
  const locale = asLocale((await params).locale);
  const [sections, services] = await Promise.all([
    getSectionMap(ABOUT_SECTIONS),
    getServicesWithPages().catch(() => []),
  ]);

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: breadcrumbLabels.about[locale], path: "/about" }]} />
      <AboutPage locale={locale} sections={sections} />
      <ServiceLinkGrid services={services} locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
