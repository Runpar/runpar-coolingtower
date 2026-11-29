import type { ReactNode } from "react";
import Image from "@/components/ui/CloudinaryImage";
import CheckList from "@/components/ui/CheckList";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import ServiceBreadcrumb from "@/components/sections/services/ServiceBreadcrumb";
import type { BulletItem, Localized, Section } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n";
import { textBlocks } from "@/lib/text-blocks";
import { breadcrumbLabels } from "@/content/seo";

export type AboutSections = Record<
  | "aboutHero"
  | "expertise"
  | "ourProductAndService"
  | "vision"
  | "productAndService"
  | "process"
  | "quality"
  | "sustain"
  | "whyChooseRunpar",
  Section | undefined
>;

const CARD =
  "rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 shadow-[0_0_20px_rgba(255,215,0,0.06)]";
const PARAGRAPH = "mb-4 text-lg leading-relaxed text-gray-300 last:mb-0";

const items = (section: Section | undefined): BulletItem[] => section?.data.bulletsItems ?? [];
/** ข้อความตามภาษา (ไม่ใช้ภาษาไทยแทนบนหน้า EN ยกเว้นระบุ fallback) */
const text = (value: Localized | undefined, locale: Locale, fallback = false) =>
  (value?.[locale] || (fallback ? value?.th : "") || "").trim();

/** ข้อความหลายบรรทัด: บรรทัด "- " เป็นรายการเครื่องหมายถูก ที่เหลือเป็นย่อหน้า (ทุกบรรทัดแสดงครบ) */
function AboutText({ value, allList }: { value: string; allList?: boolean }) {
  return (
    <>
      {textBlocks(value, { allList }).map((block, i) =>
        block.type === "p" ? (
          <p key={i} className={PARAGRAPH}>
            {block.text}
          </p>
        ) : (
          <CheckList key={i} items={block.items} />
        ),
      )}
    </>
  );
}

/** หัวข้อย่อย (h3) ของแต่ละส่วน */
function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 text-2xl font-bold leading-normal text-light-gold md:text-[26px]">{children}</h3>;
}

/** ส่วนหนึ่งของหน้า: หัวข้อ h2 ทอง (จากรายการแรกของ section) + เนื้อหา */
function AboutBlock({ title, children, center = true }: { title: string; children: ReactNode; center?: boolean }) {
  return (
    <section className="py-12 md:py-16">
      <Container>
        {title && (
          <GoldHeading as="h2" align={center ? "center" : "left"} className="mx-auto max-w-4xl">
            {title}
          </GoldHeading>
        )}
        <div className="mt-8 md:mt-10">{children}</div>
      </Container>
    </section>
  );
}

function AboutImage({ src, alt, priority, sizes }: { src: string; alt: string; priority?: boolean; sizes: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes={sizes}
      priority={priority}
      className="h-auto w-full rounded-2xl object-contain"
    />
  );
}

/** หน้าเกี่ยวกับเรา — เนื้อหาทุกส่วนจาก section about.* ในหลังบ้าน (ลำดับเดิม) · h1 เดียว ทุกส่วนเป็น h2 หัวข้อย่อยเป็น h3 */
export default function AboutPage({ locale, sections }: { locale: Locale; sections: AboutSections }) {
  const hero = items(sections.aboutHero);
  const expertise = items(sections.expertise);
  const ourProduct = items(sections.ourProductAndService);
  const vision = items(sections.vision);
  const products = items(sections.productAndService);
  const process = items(sections.process);
  const quality = items(sections.quality);
  const sustain = items(sections.sustain);
  const why = items(sections.whyChooseRunpar);
  const heroTitle = text(hero[0]?.title, locale, true);

  return (
    <div className="bg-black">
      {/* ===== ส่วนบน: h1 + คำโปรย + โปสเตอร์ ===== */}
      <section className="relative overflow-hidden border-b border-gold/30 pt-6 pb-12 md:pb-16">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/4 h-96 w-[560px] max-w-full rounded-full bg-light-gold/10 blur-[110px]"
        />
        <Container className="relative">
          <ServiceBreadcrumb
            locale={locale}
            items={[{ label: breadcrumbLabels.about[locale] }]}
            className="mb-5 md:mb-6"
          />
          <GoldHeading as="h1" align="left" className="max-w-4xl">
            {heroTitle || breadcrumbLabels.about[locale]}
          </GoldHeading>
          <div className="mt-6 max-w-4xl space-y-2">
            {hero.map((item, i) => {
              const sub = i === 0 ? "" : text(item.title, locale, true);
              const desc = text(item.description, locale, true);
              return (
                <div key={i}>
                  {sub && (
                    <p
                      className={
                        i === 1
                          ? "text-xl font-semibold leading-relaxed text-gray-100 md:text-2xl"
                          : "text-lg text-gray-300 md:text-xl"
                      }
                    >
                      {sub}
                    </p>
                  )}
                  {desc && <p className={PARAGRAPH}>{desc}</p>}
                </div>
              );
            })}
          </div>
          {hero.slice(0, 2).some((item) => item.image) && (
            <div className="mt-10 grid items-center gap-6 md:grid-cols-[2fr_3fr]">
              {hero
                .slice(0, 2)
                .map(
                  (item, i) =>
                    item.image && (
                      <AboutImage
                        key={i}
                        src={item.image}
                        alt={text(item.title, locale, true) || heroTitle}
                        priority={i === 0}
                        sizes="(max-width: 768px) 100vw, 640px"
                      />
                    ),
                )}
            </div>
          )}
        </Container>
      </section>

      {/* ===== ความเชี่ยวชาญ: หัวข้อ + รูป + ข้อมูลบริษัท + รูปที่ 2 ===== */}
      {expertise[0] && (
        <AboutBlock title={text(expertise[0].title, locale)}>
          <div className="mx-auto max-w-4xl space-y-8">
            {expertise[0].image && (
              <AboutImage
                src={expertise[0].image}
                alt={text(expertise[0].title, locale)}
                sizes="(max-width: 768px) 100vw, 896px"
              />
            )}
            <div className={`${CARD} p-6 md:p-10`}>
              {textBlocks(text(expertise[0].description, locale)).map((block, i) =>
                block.type === "list" ? (
                  <CheckList key={i} items={block.items} />
                ) : /บริษัท|Runpar Co\./.test(block.text) ? (
                  // ชื่อบริษัท: เน้นด้วยตัวหนาทอง (ไม่ใช่หัวข้อ)
                  <p key={i} className="mb-4 text-2xl font-bold leading-normal text-light-gold md:text-3xl">
                    {block.text}
                  </p>
                ) : (
                  <p key={i} className={PARAGRAPH}>
                    {block.text}
                  </p>
                ),
              )}
            </div>
            {expertise[1]?.image && (
              <AboutImage
                src={expertise[1].image}
                alt={text(expertise[1].title, locale) || text(expertise[0].title, locale)}
                sizes="(max-width: 768px) 100vw, 896px"
              />
            )}
          </div>
        </AboutBlock>
      )}

      {/* ===== ผลิตภัณฑ์และบริการของเรา: บริการหลักเป็นการ์ดมีเลข + ข้อความต่อท้าย ===== */}
      {ourProduct[0] && (
        <AboutBlock title={text(ourProduct[0].title, locale)}>
          {text(ourProduct[0].description, locale) && (
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <AboutText value={text(ourProduct[0].description, locale)} />
            </div>
          )}
          {ourProduct[1] && (
            <div className="mb-10">
              {text(ourProduct[1].title, locale) && <SubHeading>{text(ourProduct[1].title, locale)}</SubHeading>}
              <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {textBlocks(text(ourProduct[1].description, locale), { allList: true })
                  .flatMap((block) => (block.type === "list" ? block.items : [block.text]))
                  .map((line, i) => (
                    <li key={i} className={`${CARD} flex gap-4 p-6`}>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-light-gold to-gold text-lg font-bold text-black">
                        {i + 1}
                      </span>
                      <span className="text-lg leading-relaxed text-gray-200">{line}</span>
                    </li>
                  ))}
              </ol>
            </div>
          )}
          <div className="mx-auto max-w-4xl space-y-8">
            {ourProduct.slice(2).map((item, i) => (
              <div key={i}>
                {text(item.title, locale) && <SubHeading>{text(item.title, locale)}</SubHeading>}
                <AboutText value={text(item.description, locale)} />
              </div>
            ))}
          </div>
        </AboutBlock>
      )}

      {/* ===== วิสัยทัศน์และพันธกิจ ===== */}
      {vision[0] && (
        <AboutBlock title={text(vision[0].title, locale)}>
          {text(vision[0].description, locale) && (
            <div className="mx-auto mb-8 max-w-3xl text-center">
              <AboutText value={text(vision[0].description, locale)} />
            </div>
          )}
          <div className="grid gap-6 md:grid-cols-2">
            {vision.slice(1).map((item, i) => (
              <div key={i} className={`${CARD} p-6 md:p-8`}>
                {text(item.title, locale) && <SubHeading>{text(item.title, locale)}</SubHeading>}
                {/* วิสัยทัศน์เป็นย่อหน้า, พันธกิจ (รายการที่ 2) แสดงทุกบรรทัดเป็นรายการเครื่องหมายถูก ตามหน้าเดิม */}
                <AboutText value={text(item.description, locale)} allList={i === 1} />
              </div>
            ))}
          </div>
        </AboutBlock>
      )}

      {/* ===== สินค้าและบริการของบริษัท ===== */}
      {products[0] && (
        <AboutBlock title={text(products[0].title, locale)}>
          <div className="grid gap-6 md:grid-cols-2">
            {products.slice(1).map((item, i) => (
              <div key={i} className={`${CARD} p-6 md:p-8`}>
                {text(item.title, locale) && <SubHeading>{text(item.title, locale)}</SubHeading>}
                <AboutText value={text(item.description, locale)} allList />
              </div>
            ))}
          </div>
        </AboutBlock>
      )}

      {/* ===== กระบวนการทำงาน: ขั้นตอน (เลข) | ผลลัพธ์ ===== */}
      {process[0] && (
        <AboutBlock title={text(process[0].title, locale)}>
          <div className="grid gap-6 md:grid-cols-2">
            {process.slice(1).map((item, i) => {
              const lines = textBlocks(text(item.description, locale), { allList: true }).flatMap((b) =>
                b.type === "list" ? b.items : [b.text],
              );
              return (
                <div key={i} className={`${CARD} p-6 md:p-8`}>
                  {text(item.title, locale) && <SubHeading>{text(item.title, locale)}</SubHeading>}
                  {i === 0 ? (
                    <ol className="space-y-4">
                      {lines.map((line, n) => (
                        <li key={n} className="flex gap-4">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-light-gold to-gold font-bold text-black">
                            {n + 1}
                          </span>
                          <span className="pt-1 text-lg leading-relaxed text-gray-200">{line}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <CheckList items={lines} />
                  )}
                </div>
              );
            })}
          </div>
        </AboutBlock>
      )}

      {/* ===== มาตรฐานคุณภาพ | ความยั่งยืน ===== */}
      {(quality[0] || sustain[0]) && (
        <section className="py-12 md:py-16">
          <Container className="grid gap-6 md:grid-cols-2">
            {[...(quality[0] ? [quality] : []), ...(sustain[0] ? [sustain] : [])].map((group, g) => (
              <div key={g} className={`${CARD} p-6 md:p-8`}>
                <GoldHeading as="h2" align="left">
                  {text(group[0]!.title, locale)}
                </GoldHeading>
                <div className="mt-6">
                  <AboutText value={text(group[0]!.description, locale)} />
                  {group.slice(1).map((item, i) => (
                    <div key={i} className="mt-4">
                      {text(item.title, locale) && <SubHeading>{text(item.title, locale)}</SubHeading>}
                      <AboutText value={text(item.description, locale)} allList />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Container>
        </section>
      )}

      {/* ===== ทำไมต้อง Runpar ===== */}
      {why[0] && (
        <AboutBlock title={text(why[0].title, locale)}>
          <div className={`${CARD} mx-auto max-w-4xl p-6 md:p-8`}>
            <AboutText value={text(why[0].description, locale)} allList />
            {why.slice(1).map((item, i) => (
              <div key={i} className="mt-4">
                {text(item.title, locale) && <SubHeading>{text(item.title, locale)}</SubHeading>}
                <AboutText value={text(item.description, locale)} allList />
              </div>
            ))}
          </div>
        </AboutBlock>
      )}
    </div>
  );
}
