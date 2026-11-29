import { FileText, Phone } from "lucide-react";
import Image from "@/components/ui/CloudinaryImage";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import ServiceBreadcrumb from "./ServiceBreadcrumb";
import ServicesRichText from "./ServicesRichText";
import type { Locale } from "@/lib/i18n";
import type { Section } from "@/lib/api/types";
import { localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbLabels } from "@/content/seo";

const QUOTE_LABEL: Record<Locale, string> = { th: "ขอใบเสนอราคา", en: "Request a Quote" };
const CALL_LABEL: Record<Locale, string> = { th: "โทร", en: "Call" };

/** ส่วนบนสุดของหน้ารวมบริการ: เส้นทางหน้า + h1 + คำอธิบาย + ปุ่มติดต่อ + รูป */
export default function ServicesIntro({ section, locale }: { section: Section | undefined; locale: Locale }) {
  if (!section) return null;
  const title = section.data.title?.[locale] ?? "";
  const description = section.data.description?.[locale];
  const image = section.data.image?.trim();

  return (
    <section className="relative overflow-hidden bg-black pt-8 pb-16 md:pb-20 border-b border-gold/30">
      <div
        aria-hidden="true"
        className="absolute top-[10%] left-[15%] size-96 rounded-full bg-light-gold/10 blur-[110px]"
      />
      <div aria-hidden="true" className="absolute bottom-0 right-[10%] size-80 rounded-full bg-gold/10 blur-[100px]" />
      <Container className="relative">
        <ServiceBreadcrumb
          locale={locale}
          items={[{ label: breadcrumbLabels.services[locale] }]}
          className="mb-6 md:mb-8"
        />

        <div className={`grid items-center gap-10 lg:gap-14 ${image ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
          <div>
            <GoldHeading as="h1" align="left">
              {title}
            </GoldHeading>
            <div className="mt-6">
              <ServicesRichText text={description} className="md:text-xl text-gray-200" />
            </div>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Button href={`tel:${site.companyPhoneIntl}`} className="rounded-xl min-h-13 px-6">
                <Phone className="size-5" aria-hidden="true" />
                {CALL_LABEL[locale]} {site.companyPhone}
              </Button>
              <Button href={localizedPath(locale, "/contact")} variant="line" className="rounded-xl min-h-13 px-6">
                <FileText className="size-5" aria-hidden="true" />
                {QUOTE_LABEL[locale]}
              </Button>
            </div>
          </div>
          {image && (
            <div>
              <Image
                src={image}
                alt={title}
                width={760}
                height={560}
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
