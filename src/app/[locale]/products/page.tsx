import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { asLocale, defaultLocale } from "@/lib/i18n";
import type { LocaleParams } from "@/types/next";
import { absoluteUrl, buildMetadata, localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";
import { lineHref, telHref } from "@/lib/company-contact";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { breadcrumbLabels, pageSeo } from "@/content/seo";
import { productCount, prepLists, whyRunpar } from "@/content/products";
import CatalogShell from "@/components/sections/products/CatalogShell";
import ProductFinder from "@/components/sections/products/ProductFinder";
import "@/components/sections/products/catalog.css";

/** หน้าสินค้ามีเฉพาะภาษาไทย: /en/products ส่งต่อไป /th/products (ไม่มี hreflang en จนกว่าจะมีคำแปล) */
const PATH = "/products";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const meta = buildMetadata({ locale: defaultLocale, path: PATH, ...pageSeo.products[defaultLocale] });
  const thUrl = absoluteUrl(localizedPath(defaultLocale, PATH));
  return {
    ...meta,
    alternates: { canonical: thUrl, languages: { th: thUrl, "x-default": thUrl } },
    ...(locale !== defaultLocale ? { robots: { index: false } } : {}),
  };
}

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </svg>
);
const LineIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6 1.1-.5 5.9-3.5 8-6 1.4-1.6 2-3.2 2-4.9C22 6.6 17.5 3 12 3z" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export default async function ProductsPage({ params }: LocaleParams) {
  const locale = asLocale((await params).locale);
  if (locale !== defaultLocale) redirect(localizedPath(defaultLocale, PATH));

  const line = lineHref(site.line);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: breadcrumbLabels.products[locale], path: PATH }]} />
      <CatalogShell>
        <section className="hero">
          <div className="bg">
            <Image src="/image/catalog/runpar-chemical-stock.webp" alt="" fill priority sizes="100vw" />
          </div>
          <div className="wrap">
            <div className="hero-copy">
              <nav aria-label="breadcrumb">
                <ol className="crumb rv">
                  <li>
                    <Link href={localizedPath(locale, "")}>หน้าแรก</Link>
                  </li>
                  <li aria-hidden="true" className="sep">
                    /
                  </li>
                  <li aria-current="page">{breadcrumbLabels.products[locale]}</li>
                </ol>
              </nav>
              <h1 className="gt rv">
                เคมีดูแลน้ำ Boiler
                <br />
                และ Cooling Tower<span>สำหรับโรงงานและอาคาร</span>
              </h1>
              <p className="sub rv">
                รวมเคมีอุตสาหกรรม <b>{productCount} รายการ</b> ครบทั้งงานกันตะกรัน กันกัดกร่อน ควบคุมตะไคร่ และงานล้างคราบ
                เลือกเคมีให้ตรงกับปัญหาของระบบคุณ
              </p>
              <div className="hero-cta rv">
                <a className="btn btn-gold" href={telHref(site.companyPhone)} data-cta="call_hero">
                  <PhoneIcon />
                  โทร {site.companyPhone}
                </a>
                <a className="btn btn-line" href={line} {...external} data-cta="line_hero">
                  <LineIcon />
                  ปรึกษาทาง LINE
                </a>
              </div>
            </div>
            <div className="hero-vis">
              <Image
                src="/image/catalog/mendeloid-c-211-bi-cut.webp"
                alt="MENDELOID C-211 BI"
                width={592}
                height={700}
                priority
                sizes="(max-width: 600px) 190px, (max-width: 860px) 240px, 330px"
              />
            </div>
          </div>
        </section>

        <section className="products glow" id="products">
          <div className="wrap">
            <ProductFinder />
          </div>
        </section>

        <section className="prep" id="prep">
          <div className="wrap prep-grid">
            <div className="rv">
              <h2 className="gt">
                เตรียมข้อมูลนี้ไว้
                <br />
                เลือกเคมีได้ตรงขึ้น
              </h2>
              <p className="lead">ส่งข้อมูลระบบให้ทีมงานทาง LINE เพื่อเลือกเคมีที่เหมาะกับคุณภาพน้ำและสภาพการเดินเครื่องของโรงงาน</p>
              <div className="btns">
                <a className="btn btn-line" href={line} {...external} data-cta="line_prep">
                  <LineIcon />
                  ส่งข้อมูลทาง LINE
                </a>
              </div>
            </div>
            <div className="lists rv">
              {prepLists.map((list) => (
                <div key={list.title}>
                  <h3>{list.title}</h3>
                  <ul>
                    {list.items.map((item) => (
                      <li key={item.text}>
                        <CheckIcon />
                        <span>
                          {item.text} {item.optional && <em>(ถ้ามี)</em>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="why glow">
          <div className="wrap why-grid">
            <figure className="why-photo rv">
              <Image
                src="/image/catalog/cooling-tower-fillpack-cleaning.webp"
                alt="ทีมงาน Runpar ล้าง Fill Pack ของ Cooling Tower"
                fill
                sizes="(max-width: 860px) 100vw, 600px"
              />
            </figure>
            <div className="rv">
              <h2 className="gt">
                ทำไมต้องเลือก
                <br />
                {site.name.th}
              </h2>
              <ol>
                {whyRunpar.map((item) => (
                  <li key={item.title}>
                    <div>
                      <b>{item.title}</b>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2 className="gt rv">สอบถามราคาและสูตรที่เหมาะกับระบบ</h2>
            <p className="lead rv">ติดต่อทีมงานได้โดยตรง หรือคุยกับคุณพัฒนะ (Mixx) ผู้พัฒนาสูตรเคมี</p>
            <div className="cbox rv">
              <a href={telHref(site.companyPhone)} data-cta="call_company">
                <PhoneIcon />
                <small>โทรบริษัท</small>
                <b>{site.companyPhone}</b>
              </a>
              <a href={telHref(site.phone)} data-cta="call_pattana">
                <PhoneIcon />
                <small>{site.contactPerson.th}</small>
                <b>{site.phone}</b>
              </a>
              <a href={line} {...external} data-cta="line_contact">
                <LineIcon />
                <small>LINE</small>
                <b>{site.line}</b>
              </a>
            </div>
          </div>
        </section>
      </CatalogShell>
    </>
  );
}
