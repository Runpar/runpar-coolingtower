import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "@/components/ui/CloudinaryImage";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/api/types";
import { localizedPath } from "@/lib/seo";
import { serviceCover, serviceIcon } from "@/lib/services";

const LABELS = {
  heading: { th: "บริการของเรา", en: "Our Services" },
  fallback: { th: "คลิกเพื่อดูรายละเอียดบริการเพิ่มเติม", en: "Click to view service details" },
  more: { th: "ดูรายละเอียด", en: "View details" },
} satisfies Record<string, Record<Locale, string>>;

const CARD =
  "bg-gradient-to-br from-gray-900/70 to-gray-800/50 border border-gold/40 rounded-2xl shadow-[0_0_20px_rgba(255,215,0,0.08)]";

export default function ServiceList({ services, locale }: { services: Service[]; locale: Locale }) {
  if (!services || services.length === 0) return null;

  return (
    <section className="bg-black py-16 md:py-20">
      <Container>
        <div className="mb-12">
          <GoldHeading as="h2">{LABELS.heading[locale]}</GoldHeading>
        </div>

        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:[&>*:last-child:nth-child(3n+1)]:col-start-2">
          {services.map((service) => {
            const title = service.title?.[locale] || "-";
            const desc = service.description?.[locale] || LABELS.fallback[locale];
            return (
              <li key={service.slug} className="flex">
                <Link
                  href={localizedPath(locale, `/services/${service.slug}`)}
                  className={`group flex w-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(255,215,0,0.25)] ${CARD}`}
                >
                  <div className="relative aspect-square w-full">
                    <Image
                      src={serviceCover(service)}
                      alt={title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover object-bottom"
                    />
                    <span className="absolute -bottom-9 left-5 z-10 size-[76px] overflow-hidden rounded-full border-[3px] border-light-gold bg-black">
                      <Image src={serviceIcon(service)} alt="" fill sizes="76px" className="object-cover" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 px-5 pb-6 pt-12">
                    <h3 className="text-xl font-semibold leading-snug text-light-gold">{title}</h3>
                    <p className="flex-1 text-base leading-relaxed text-gray-300 line-clamp-3">{desc}</p>
                    <span className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-light-gold">
                      {LABELS.more[locale]}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
