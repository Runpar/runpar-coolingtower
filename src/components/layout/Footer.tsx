import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";
import { navItems, type NavService } from "@/lib/nav";
import { contactPhones, lineHref, phoneText, telHref } from "@/lib/company-contact";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import GoldRule from "@/components/ui/GoldRule";

const COPY = {
  services: { th: "บริการ", en: "Services" },
  menu: { th: "เมนูหลัก", en: "Main Menu" },
  contact: { th: "ติดต่อเรา", en: "Contact Us" },
  rights: { th: "สงวนลิขสิทธิ์ทั้งหมด", en: "All rights reserved." },
  sitemap: { th: "แผนที่เว็บไซต์", en: "Sitemap" },
  credit: { th: "ออกแบบและพัฒนาโดย", en: "Website by" },
};

const LINK =
  "flex min-h-11 items-center py-2 text-base leading-snug text-lux-soft transition-colors hover:text-lux-gold";

export default function Footer({ locale, services }: { locale: Locale; services: NavService[] }) {
  const items = navItems(services);
  const serviceLinks = items.find((i) => i.key === "services")?.children ?? [];
  const phones = contactPhones();
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <footer className="border-t border-lux-line bg-lux-panel">
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src={site.logo}
              alt={site.name[locale]}
              width={160}
              height={160}
              className="size-40 object-contain"
            />
            <p className="mt-4 text-lg font-semibold text-lux-text">{site.name[locale]}</p>
            <a href={site.mapsUrl} {...external} className={`${LINK} mt-2`}>
              {site.addressText[locale]}
            </a>
          </div>

          <nav aria-label={COPY.services[locale]}>
            <Eyebrow>{COPY.services[locale]}</Eyebrow>
            <ul className="mt-3">
              {serviceLinks.map((s) => (
                <li key={s.path}>
                  <Link href={localizedPath(locale, s.path)} className={LINK}>
                    {s.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={COPY.menu[locale]}>
            <Eyebrow>{COPY.menu[locale]}</Eyebrow>
            <ul className="mt-3">
              {items.map((i) => (
                <li key={i.key}>
                  <Link href={localizedPath(locale, i.path)} className={LINK}>
                    {i.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Eyebrow>{COPY.contact[locale]}</Eyebrow>
            <ul className="mt-3">
              {phones.map((p) => (
                <li key={p.number}>
                  <a href={telHref(p.number)} className={LINK}>
                    {phoneText(p, locale)}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className={`${LINK} break-all`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={lineHref(site.line)} {...external} className={LINK}>
                  LINE: {site.line}
                </a>
              </li>
              <li>
                <a href={site.facebook} {...external} className={LINK}>
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <GoldRule className="mt-12" />
        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-sm text-lux-muted md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name[locale]} {COPY.rights[locale]}
          </p>
          <div className="flex flex-wrap justify-center gap-x-6">
            <a href="/sitemap.xml" className="flex min-h-11 items-center transition-colors hover:text-lux-gold">
              {COPY.sitemap[locale]}
            </a>
            <a
              href={site.facebook}
              {...external}
              className="flex min-h-11 items-center transition-colors hover:text-lux-gold"
            >
              Facebook
            </a>
            <p className="flex items-center gap-1">
              {COPY.credit[locale]}
              <a
                href={site.credit.url}
                {...external}
                className="flex min-h-11 items-center transition-colors hover:text-lux-gold"
              >
                {site.credit.name}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
