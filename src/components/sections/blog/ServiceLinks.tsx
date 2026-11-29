import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Service } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";

const LABEL: Record<Locale, string> = { th: "บริการของเรา", en: "Our services" };

/** ลิงก์ไปหน้าบริการทั้งหมด ในแถบข้างของหน้าบทความ (ลิงก์ภายในจากบทความไปหน้าบริการ) */
export default function ServiceLinks({ services, locale }: { services: Service[]; locale: Locale }) {
  if (services.length === 0) return null;
  return (
    <nav
      aria-label={LABEL[locale]}
      className="rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 p-5"
    >
      <p className="mb-2 text-xl font-bold text-light-gold">{LABEL[locale]}</p>
      <ul>
        {services.map((service) => (
          <li key={service.slug} className="border-t border-gold/25 first:border-t-0">
            <Link
              href={localizedPath(locale, `/services/${service.slug}`)}
              className="flex min-h-11 items-center gap-2 py-2 text-base leading-snug text-gray-200 hover:text-light-gold"
            >
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-light-gold" />
              <span className="min-w-0">{service.title[locale] || service.title.th}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
