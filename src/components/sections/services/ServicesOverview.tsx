import Image from "@/components/ui/CloudinaryImage";
import Container from "@/components/ui/Container";
import ServicesRichText from "./ServicesRichText";
import type { Locale } from "@/lib/i18n";
import type { Section } from "@/lib/api/types";

const CARD =
  "bg-gradient-to-br from-gray-900/70 to-gray-800/50 border border-gold/40 rounded-2xl shadow-[0_0_20px_rgba(255,215,0,0.08)]";

/** ข้อความอธิบายบริการ (type "text") สลับซ้าย-ขวากับรูป — รูปแสดงทุกขนาดจอ */
export function ServicesTextSections({ sections, locale }: { sections: Section[]; locale: Locale }) {
  const texts = sections.filter((s) => s.type === "text");
  if (texts.length === 0) return null;

  return (
    <div className="bg-black py-12 md:py-16">
      <Container className="flex flex-col gap-16 md:gap-20">
        {texts.map((s, i) => {
          const title = s.data.title?.[locale];
          const image = s.data.image?.trim();
          return (
            <section key={s.sectionKey} className="grid items-center gap-8 md:gap-12 md:grid-cols-[1.15fr_0.85fr]">
              <div className={`${CARD} p-6 md:p-9 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                {title && (
                  <>
                    <h2 className="text-2xl md:text-3xl font-bold leading-snug text-light-gold">{title}</h2>
                    <span
                      aria-hidden="true"
                      className="mt-4 mb-5 block h-1 w-24 rounded-full bg-gradient-to-r from-gold to-transparent"
                    />
                  </>
                )}
                <ServicesRichText text={s.data.description?.[locale]} />
              </div>
              {image && (
                <div>
                  {/* ภาพประกอบมีพื้นหลัง/ขอบของตัวเอง — ไม่ใส่กรอบ ไม่ครอป */}
                  <Image
                    src={image}
                    alt={title || ""}
                    width={640}
                    height={640}
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="h-auto w-full"
                  />
                </div>
              )}
            </section>
          );
        })}
      </Container>
    </div>
  );
}

/** กล่องอุตสาหกรรม (type "bullets") — หลังบ้านไม่มีหัวข้อ ชื่อกล่องจึงเป็น p */
export function ServicesIndustries({ section, locale }: { section: Section | undefined; locale: Locale }) {
  const items = section?.data.bulletsItems ?? [];
  if (items.length === 0) return null;

  return (
    <section className="bg-black pt-4 pb-16 md:pb-24">
      <Container>
        <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const title = item.title?.[locale] ?? "";
            const image = item.image?.trim();
            return (
              <li key={i} className={`${CARD} px-6 py-8`}>
                {image && (
                  <div className="relative mx-auto mb-5 size-32 overflow-hidden rounded-full border-[3px] border-light-gold">
                    <Image src={image} alt={title} fill sizes="128px" className="object-cover" />
                  </div>
                )}
                <p className="mb-4 text-center text-xl font-semibold leading-snug text-light-gold">{title}</p>
                <ServicesRichText text={item.description?.[locale]} />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
