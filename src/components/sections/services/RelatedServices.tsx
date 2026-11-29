import Link from "next/link";
import Image from "@/components/ui/CloudinaryImage";
import type { Service } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { serviceCover } from "@/lib/services";

const LABEL: Record<Locale, string> = { th: "บริการอื่นของเรา", en: "Our other services" };

/** ลิงก์ไปบริการอื่นทุกหน้า (รูปเล็ก + ชื่อจากหลังบ้าน) — หัวข้อเป็น p เพื่อไม่แทรก heading ในคอลัมน์ข้าง */
export default function RelatedServices({ services, locale }: { services: Service[]; locale: Locale }) {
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
              className="group flex items-center gap-3 py-2.5 text-base leading-snug text-gray-200 hover:text-light-gold"
            >
              <span className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-gold/45">
                <Image src={serviceCover(service)} alt="" fill sizes="56px" className="object-cover object-bottom" />
              </span>
              <span className="min-w-0">{service.title[locale] || service.title.th}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
