import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { telHref } from "@/lib/company-contact";
import type { Locale } from "@/lib/i18n";
import { navItems, type NavService } from "@/lib/nav";
import { localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";
import LanguageSwitch from "./header/LanguageSwitch";
import MobileMenu from "./header/MobileMenu";
import NavLink from "./header/NavLink";

/**
 * แถบเมนูบนสุด (server component) — ไม่มี h1–h6 (หัวข้อเป็นของแต่ละหน้า)
 * ลิงก์เมนูทั้งหมดอยู่ใน HTML ตั้งแต่ต้น (แผงมือถือซ่อนด้วย CSS) · "บริการ" ไปหน้ารวมบริการอย่างเดียว ไม่มีเมนูย่อย
 * (ลิงก์ไปบริการแต่ละหน้าอยู่ใน footer และหน้ารวมบริการ)
 */
export default function Header({ locale, services }: { locale: Locale; services: NavService[] }) {
  const items = navItems(services);
  const mainItems = items.filter((item) => item.key !== "contact");
  const contact = items.find((item) => item.key === "contact")!;

  return (
    <header className="site-header sticky top-0 z-[55] border-b border-lux-line bg-black">
      <Container className="flex h-14 items-center justify-between gap-6 lg:h-16">
        <Link href={localizedPath(locale, "")} className="flex shrink-0 items-center" aria-label={site.name[locale]}>
          <Image
            src={site.logo}
            alt={site.name[locale]}
            width={487}
            height={487}
            priority
            className="h-10 w-28 object-cover lg:h-12 lg:w-32"
          />
        </Link>

        <nav aria-label={locale === "th" ? "เมนูหลัก" : "Main menu"} className="hidden items-center gap-8 lg:flex">
          {mainItems.map((item) => (
            <NavLink
              key={item.key}
              href={localizedPath(locale, item.path)}
              match={item.path}
              className="inline-flex min-h-11 items-center border-b border-transparent text-base text-lux-soft transition-colors hover:text-lux-text"
              activeClassName="!border-lux-gold !text-lux-text"
            >
              {item.label[locale]}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitch locale={locale} />
          <Button href={localizedPath(locale, contact.path)} variant="line">
            {contact.label[locale]}
          </Button>
        </div>

        <MobileMenu
          locale={locale}
          items={mainItems}
          contact={contact}
          phone={site.companyPhone}
          phoneHref={telHref(site.companyPhone)}
        />
      </Container>
    </header>
  );
}
