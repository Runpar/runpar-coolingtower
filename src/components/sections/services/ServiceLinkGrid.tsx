import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import type { Service } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";

const TITLE: Record<Locale, string> = { th: "บริการของเรา", en: "Our services" };

/** "บริการของเรา" — ลิงก์ไปทุกหน้าบริการ (ลิงก์ภายในจากหน้าติดต่อ/เกี่ยวกับเรา) หัวข้อเป็น h2 */
export default function ServiceLinkGrid({ services, locale }: { services: Service[]; locale: Locale }) {
  if (services.length === 0) return null;
  return (
    <section className="pb-16">
      <Container>
        <h2 className="mb-5 text-2xl font-bold text-light-gold md:text-3xl">{TITLE[locale]}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={localizedPath(locale, `/services/${service.slug}`)}
                className="flex min-h-14 items-center gap-2 rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 px-4 py-3 text-base leading-snug text-gray-200 hover:border-light-gold hover:text-light-gold"
              >
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-light-gold" />
                {service.title[locale] || service.title.th}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
