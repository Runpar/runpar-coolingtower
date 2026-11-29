import { Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";

const LABELS = {
  title: { th: "สนใจบริการของเรา?", en: "Interested in Our Services?" },
  text: { th: "ติดต่อเราเพื่อขอคำปรึกษาและใบเสนอราคาฟรี", en: "Contact us for free consultation and quotation" },
  call: { th: "โทร", en: "Call" },
  contact: { th: "ติดต่อเรา", en: "Contact Us" },
} satisfies Record<string, Record<Locale, string>>;

/** กล่อง "สนใจบริการของเรา?" ท้ายหน้า (หน้าบริการ, บทความ, เกี่ยวกับเรา) — ปุ่มโทรบริษัท + ไปหน้าติดต่อ */
export default function ContactCta({ locale, className = "pb-16" }: { locale: Locale; className?: string }) {
  return (
    <section className={className}>
      <Container>
        <div className="rounded-2xl border border-gold/50 bg-gradient-to-br from-gray-900/80 to-gray-800/60 p-8 text-center shadow-[0_0_40px_rgba(192,140,21,0.15)] md:p-10">
          <p className="mb-3 text-2xl font-bold text-light-gold md:text-3xl">{LABELS.title[locale]}</p>
          <p className="mb-6 text-lg text-gray-300">{LABELS.text[locale]}</p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Button href={`tel:${site.companyPhoneIntl}`} className="rounded-xl min-h-13 px-6">
              <Phone className="size-5" aria-hidden="true" />
              {LABELS.call[locale]} {site.companyPhone}
            </Button>
            <Button href={localizedPath(locale, "/contact")} variant="line" className="rounded-xl min-h-13 px-6">
              {LABELS.contact[locale]}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
