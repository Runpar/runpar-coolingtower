import type { Metadata } from "next";
import { getCompanyInfo, getSection, getServicesWithPages } from "@/lib/api";
import { companyContactDetails, lineHref, phoneText, telHref } from "@/lib/company-contact";
import { mapEmbedUrl } from "@/lib/contact-map";
import { CONTACT_SECTION } from "@/content/page-sections";
import { asLocale } from "@/lib/i18n";
import type { LocaleParams } from "@/types/next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { breadcrumbLabels, pageSeo } from "@/content/seo";
import ContactPage from "@/components/sections/contact/ContactPage";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return buildMetadata({ locale, path: "/contact", ...pageSeo.contact[locale] });
}

export default async function ContactMainPage({ params }: LocaleParams) {
  const locale = asLocale((await params).locale);
  const [section, company, services] = await Promise.all([
    getSection(CONTACT_SECTION),
    getCompanyInfo(),
    getServicesWithPages().catch(() => []),
  ]);
  // หัวข้อและที่อยู่จาก section contact.main (รายการที่ 1 และ 2) — เบอร์/อีเมล/LINE จากข้อมูลบริษัท (กฎ: ข้อมูลติดต่อไม่ดึงจาก section)
  const bullets = section?.data.bulletsItems ?? [];
  const contact = companyContactDetails(company);

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: breadcrumbLabels.contact[locale], path: "/contact" }]} />
      <ContactPage
        locale={locale}
        heading={bullets[0]?.title?.[locale] ?? ""}
        address={bullets[1]?.title?.[locale] || contact.address[locale]}
        phones={contact.phones.map((phone) => ({ href: telHref(phone.number), text: phoneText(phone, locale) }))}
        lineId={contact.lineId}
        lineHref={lineHref(contact.lineId)}
        email={contact.email}
        facebook={site.facebook}
        mapsUrl={site.mapsUrl}
        mapEmbedUrl={mapEmbedUrl(site.mapsUrl, locale)}
        areaServed={site.areaServedText[locale]}
        services={services}
      />
    </>
  );
}
