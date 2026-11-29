import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlockServices, getService, getServicesWithPages, isBlockService } from "@/lib/api";
import { asLocale, locales } from "@/lib/i18n";
import type { LocaleSlugParams } from "@/types/next";
import { serviceMetadata } from "@/lib/seo-pages";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import ServiceBlocksPage from "@/components/sections/services/ServiceBlocksPage";

/**
 * หน้าบริการที่เนื้อหามาจาก contentBlocks ในหน้า "สินค้าและบริการ" ของหลังบ้าน
 * บริการเดิม 5 หน้ามีโฟลเดอร์ของตัวเอง (Next ใช้โฟลเดอร์นั้นก่อน route นี้)
 * บริการใหม่ที่เพิ่มในหลังบ้านภายหลังจะแสดงได้เองหลัง cache หมดอายุ (dynamicParams)
 */
export async function generateStaticParams() {
  const services = await getBlockServices();
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({ params }: LocaleSlugParams): Promise<Metadata> {
  const { locale, slug } = await params;
  return serviceMetadata(slug, asLocale(locale));
}

export default async function BlockServicePage({ params }: LocaleSlugParams) {
  const { locale: rawLocale, slug } = await params;
  const [service, services] = await Promise.all([getService(slug), getServicesWithPages()]);
  if (!service || !isBlockService(service)) notFound();

  const locale = asLocale(rawLocale);
  return (
    <>
      <ServiceJsonLd locale={locale} slug={slug} service={service} />
      <ServiceBlocksPage service={service} locale={locale} related={services.filter((other) => other.slug !== slug)} />
    </>
  );
}
