import { FileText, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import ContentBlocks from "./ContentBlocks";
import RelatedServices from "./RelatedServices";
import ContactCta from "@/components/sections/services/ContactCta";
import ServiceBreadcrumb from "./ServiceBreadcrumb";
import ServiceContactCard from "./ServiceContactCard";
import ServiceGallery from "./ServiceGallery";
import type { Service } from "@/lib/api";
import { contentBlockImageUrls, outlineHeadings } from "@/lib/content-blocks";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbLabels } from "@/content/seo";

const LABELS = {
  call: { th: "โทร", en: "Call" },
  quote: { th: "ขอใบเสนอราคา", en: "Request a Quote" },
  gallery: { th: "ภาพผลงาน", en: "Project Photos" },
} satisfies Record<string, Record<Locale, string>>;

/**
 * หน้าบริการที่เนื้อหามาจาก contentBlocks (แบบ A):
 * หัวหน้า (เส้นทางหน้า + h1 ชื่อบริการ + ปุ่ม) → เนื้อหา + ภาพผลงาน | คอลัมน์ขวาติดจอ (ติดต่อ + บริการอื่น) → กล่องติดต่อท้ายหน้า
 * มือถือ: กล่องติดต่อและบริการอื่นต่อท้ายเนื้อหา
 * รูปหลัก (ไอคอนวงกลม) ใช้เฉพาะบนการ์ดในหน้ารวมบริการ — รูปหัวหน้า (โปสเตอร์) คือบล็อกรูปแรกของเนื้อหา
 */
export default function ServiceBlocksPage({
  service,
  locale,
  related,
}: {
  service: Service;
  locale: Locale;
  /** บริการอื่นที่มีหน้าเว็บ (ไม่รวมบริการนี้) */
  related: Service[];
}) {
  const title = service.title[locale] || service.title.th;
  const inContent = new Set(contentBlockImageUrls(service.contentBlocks));
  // id ของ h2 ทุกตัว (ลิงก์ตรงไปหัวข้อ เช่น /services/<slug>#หัวข้อ)
  const headingIds = new Map(outlineHeadings(service.contentBlocks, locale).map(({ block, id }) => [block, id]));

  return (
    <div className="bg-black">
      <section className="relative overflow-hidden border-b border-gold/30 pt-6 pb-12 md:pb-14">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/4 h-96 w-[560px] max-w-full rounded-full bg-light-gold/10 blur-[110px]"
        />
        <Container className="relative">
          <ServiceBreadcrumb
            locale={locale}
            items={[{ label: breadcrumbLabels.services[locale], path: "/services" }, { label: title }]}
            className="mb-5 md:mb-6"
          />
          <GoldHeading as="h1" align="left" className="max-w-4xl">
            {title}
          </GoldHeading>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <Button href={`tel:${site.companyPhoneIntl}`} className="rounded-xl min-h-13 px-6">
              <Phone className="size-5" aria-hidden="true" />
              {LABELS.call[locale]} {site.companyPhone}
            </Button>
            <Button href={localizedPath(locale, "/contact")} variant="line" className="rounded-xl min-h-13 px-6">
              <FileText className="size-5" aria-hidden="true" />
              {LABELS.quote[locale]}
            </Button>
          </div>
        </Container>
      </section>

      <Container className="grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 lg:py-14">
        <article className="min-w-0">
          <ContentBlocks blocks={service.contentBlocks} ctx={{ locale, title: service.title, headingIds }} topLevel />
          {/* แกลเลอรีแสดงเฉพาะรูปที่ยังไม่อยู่ในเนื้อหา (รูปแรกของแกลเลอรีใช้เป็นปกการ์ดในหน้ารวมบริการ จึงอาจซ้ำกับเนื้อหา) */}
          <ServiceGallery
            service={{ ...service, gallery: service.gallery.filter((img) => !inContent.has(img.url)) }}
            locale={locale}
            title={LABELS.gallery}
            className="mt-14"
          />
        </article>

        {/* อยู่หลังเนื้อหาใน DOM (มือถือแสดงต่อท้าย) — จอคอมอยู่คอลัมน์ขวาและติดจอขณะเลื่อน */}
        <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:[scrollbar-width:thin] lg:[scrollbar-color:var(--color-gold)_transparent]">
          <ServiceContactCard locale={locale} />
          <RelatedServices services={related} locale={locale} />
        </aside>
      </Container>

      <ContactCta locale={locale} />
    </div>
  );
}
