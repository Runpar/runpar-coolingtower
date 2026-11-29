import type { ReactNode } from "react";
import { ExternalLink, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import ServiceBreadcrumb from "@/components/sections/services/ServiceBreadcrumb";
import ServiceLinkGrid from "@/components/sections/services/ServiceLinkGrid";
import ContactMap from "@/components/sections/contact/ContactMap";
import type { Service } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { breadcrumbLabels } from "@/content/seo";

const TEXT = {
  th: {
    phone: "โทรศัพท์",
    line: "LINE",
    email: "อีเมล",
    facebook: "Facebook",
    facebookText: "เพจ Runpar บน Facebook",
    address: "ที่อยู่",
    area: "พื้นที่ให้บริการ",
    openMaps: "เปิดใน Google Maps",
  },
  en: {
    phone: "Phone",
    line: "LINE",
    email: "Email",
    facebook: "Facebook",
    facebookText: "Runpar on Facebook",
    address: "Address",
    area: "Service area",
    openMaps: "Open in Google Maps",
  },
} as const;

const CARD = "rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50";

export interface ContactPageProps {
  locale: Locale;
  /** หัวข้อหน้า (h1) จาก section contact.main */
  heading: string;
  address: string;
  phones: { href: string; text: string }[];
  lineId: string;
  lineHref: string;
  email: string;
  facebook: string;
  mapsUrl: string;
  /** URL แผนที่สำหรับฝัง (null = ไม่มีพิกัด แสดงแค่ปุ่มเปิด Google Maps) */
  mapEmbedUrl: string | null;
  areaServed: string;
  services: Service[];
}

/** การ์ดช่องทางติดต่อ 1 ช่องทาง — ทั้งใบเป็นลิงก์ (กดง่ายบนมือถือ) */
function ContactCard({
  icon,
  label,
  href,
  external,
  children,
}: {
  icon: ReactNode;
  label: string;
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${CARD} group flex min-h-20 items-center gap-4 p-5 transition-colors hover:border-light-gold`}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-light-gold">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-light-gold">{label}</span>
        <span className="block break-words text-lg font-medium text-white group-hover:text-light-gold">{children}</span>
      </span>
    </a>
  );
}

/** หน้าติดต่อเรา: ช่องทางติดต่อ (ซ้าย) | ที่อยู่ + แผนที่ (ขวา) → บริการของเรา */
export default function ContactPage(props: ContactPageProps) {
  const {
    locale,
    heading,
    address,
    phones,
    lineId,
    lineHref,
    email,
    facebook,
    mapsUrl,
    mapEmbedUrl,
    areaServed,
    services,
  } = props;
  const t = TEXT[locale];
  const icon = "size-6";

  return (
    <div className="bg-black">
      <section className="relative overflow-hidden border-b border-gold/30 pt-6 pb-10 md:pb-12">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/4 h-96 w-[560px] max-w-full rounded-full bg-light-gold/10 blur-[110px]"
        />
        <Container className="relative">
          <ServiceBreadcrumb
            locale={locale}
            items={[{ label: breadcrumbLabels.contact[locale] }]}
            className="mb-5 md:mb-6"
          />
          <GoldHeading as="h1" align="left" className="max-w-4xl">
            {heading || breadcrumbLabels.contact[locale]}
          </GoldHeading>
        </Container>
      </section>

      <Container className="grid items-start gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <div className="flex flex-col gap-4">
          {phones.map((phone) => (
            <ContactCard
              key={phone.href}
              icon={<Phone aria-hidden="true" className={icon} />}
              label={t.phone}
              href={phone.href}
            >
              {phone.text}
            </ContactCard>
          ))}
          <ContactCard
            icon={<MessageCircle aria-hidden="true" className={icon} />}
            label={t.line}
            href={lineHref}
            external
          >
            {lineId}
          </ContactCard>
          <ContactCard icon={<Mail aria-hidden="true" className={icon} />} label={t.email} href={`mailto:${email}`}>
            {email}
          </ContactCard>
          <ContactCard
            icon={<Facebook aria-hidden="true" className={icon} />}
            label={t.facebook}
            href={facebook}
            external
          >
            {t.facebookText}
          </ContactCard>
        </div>

        <div className="flex flex-col gap-5">
          <div className={`${CARD} p-6`}>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-light-gold">
              <MapPin aria-hidden="true" className="size-5" />
              {t.address}
            </p>
            <address className="text-lg leading-relaxed text-white not-italic">{address}</address>
            <p className="mt-4 text-base text-gray-300">
              <span className="font-semibold text-light-gold">{t.area}:</span> {areaServed}
            </p>
          </div>
          {mapEmbedUrl && <ContactMap embedUrl={mapEmbedUrl} locale={locale} />}
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-light-gold px-6 text-base font-semibold text-light-gold hover:bg-gold/10"
          >
            <ExternalLink aria-hidden="true" className="size-5" />
            {t.openMaps}
          </a>
        </div>
      </Container>

      <ServiceLinkGrid services={services} locale={locale} />
    </div>
  );
}
