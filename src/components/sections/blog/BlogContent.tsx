import { CalendarDays, PenLine, Phone, RefreshCw } from "lucide-react";
import Image from "@/components/ui/CloudinaryImage";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import type { Blog, CompanyInfo, Service } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { site } from "@/lib/site";
import { blogCover, blogTitle, pick } from "@/lib/blog";
import { coverInMarkdown, formatBlogDate, showUpdated } from "@/lib/blog-list";
import { breadcrumbLabels } from "@/content/seo";
import ContactCta from "@/components/sections/services/ContactCta";
import ServiceBreadcrumb from "@/components/sections/services/ServiceBreadcrumb";
import ServiceContactCard from "@/components/sections/services/ServiceContactCard";
import BlogMarkdown from "@/components/sections/blog/BlogMarkdown";
import BlogContact from "@/components/sections/blog/BlogContact";
import RelatedBlogs from "@/components/sections/blog/RelatedBlogs";
import ServiceLinks from "@/components/sections/blog/ServiceLinks";
import ScrollTopButton from "@/components/sections/blog/ScrollTopButton";

const LABELS = {
  kind: { th: "บทความ", en: "Article" },
  updated: { th: "อัปเดต", en: "Updated" },
  by: { th: "โดย", en: "By" },
  call: { th: "โทร", en: "Call" },
} satisfies Record<string, Record<Locale, string>>;

/**
 * หน้าบทความ: หัวหน้า (เส้นทางหน้า + ป้าย + h1 + วันที่/ผู้เขียน) → รูปปก →
 * เนื้อหา (คอลัมน์อ่านแคบ) + กล่องติดต่อบริษัท | แถบขวาติดจอ (ปุ่มติดต่อ + บทความอื่น + บริการของเรา) → กล่องติดต่อท้ายหน้า
 * มือถือ: แถบขวาต่อท้ายเนื้อหา
 */
export default function BlogContent({
  blog,
  company,
  locale,
  related,
  services,
}: {
  blog: Blog;
  company: CompanyInfo | null;
  locale: Locale;
  /** บทความอื่น (ไม่รวมบทความนี้) */
  related: Blog[];
  /** บริการที่มีหน้าเว็บ */
  services: Service[];
}) {
  const title = blogTitle(blog, locale);
  const markdown = pick(blog.markdown, locale);
  const cover = blogCover(blog, locale);
  // รูปปกที่อยู่ในเนื้อหาแล้ว (มักเป็นโปสเตอร์รูปแรก) ไม่แสดงซ้ำด้านบน
  const showCover = cover && !coverInMarkdown(markdown, cover.url);
  const published = formatBlogDate(blog.createdAt, locale);
  const updated = showUpdated(blog.createdAt, blog.updatedAt) ? formatBlogDate(blog.updatedAt, locale) : "";

  return (
    <div className="bg-black">
      <article>
        <header className="relative overflow-hidden border-b border-gold/30 pt-6 pb-10 md:pb-12">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/4 h-96 w-[560px] max-w-full rounded-full bg-light-gold/10 blur-[110px]"
          />
          <Container className="relative">
            <ServiceBreadcrumb
              locale={locale}
              items={[{ label: breadcrumbLabels.blog[locale], path: "/blog" }, { label: title }]}
              className="mb-5 md:mb-6"
            />
            <p className="mb-3 inline-flex rounded-full border border-gold/50 px-3 py-1 text-sm font-semibold text-light-gold">
              {LABELS.kind[locale]}
            </p>
            <GoldHeading as="h1" align="left" className="max-w-4xl">
              {title}
            </GoldHeading>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-gray-300">
              {published && (
                <p className="flex items-center gap-2">
                  <CalendarDays aria-hidden="true" className="size-5 shrink-0 text-light-gold" />
                  <time dateTime={blog.createdAt}>{published}</time>
                </p>
              )}
              {updated && (
                <p className="flex items-center gap-2">
                  <RefreshCw aria-hidden="true" className="size-5 shrink-0 text-light-gold" />
                  {LABELS.updated[locale]} <time dateTime={blog.updatedAt}>{updated}</time>
                </p>
              )}
              <p className="flex items-center gap-2">
                <PenLine aria-hidden="true" className="size-5 shrink-0 text-light-gold" />
                {LABELS.by[locale]} {site.name.en}
              </p>
            </div>
          </Container>
        </header>

        <Container className="grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 lg:py-14">
          <div className="min-w-0">
            {showCover && (
              <Image
                src={cover.url}
                alt={cover.alt || title}
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="mb-10 aspect-[1.91/1] w-full rounded-2xl object-cover object-top"
              />
            )}
            <div className="max-w-[720px]">
              <BlogMarkdown markdown={markdown} priorityFirstImage={!showCover} />
              <BlogContact info={company} locale={locale} />
            </div>
          </div>

          {/* อยู่หลังเนื้อหาใน DOM (มือถือแสดงต่อท้าย) — จอคอมอยู่คอลัมน์ขวาและติดจอขณะเลื่อน */}
          <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:[scrollbar-width:thin] lg:[scrollbar-color:var(--color-gold)_transparent]">
            <ServiceContactCard locale={locale} />
            <RelatedBlogs blogs={related} locale={locale} />
            <ServiceLinks services={services} locale={locale} />
          </aside>
        </Container>
      </article>

      <ContactCta locale={locale} />

      <ScrollTopButton locale={locale} />
    </div>
  );
}
