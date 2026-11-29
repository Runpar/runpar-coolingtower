import type { Metadata } from "next";
import { getBlogs } from "@/lib/api";
import { asLocale } from "@/lib/i18n";
import type { LocaleParams } from "@/types/next";
import { buildMetadata } from "@/lib/seo";
import { blogTitle } from "@/lib/blog";
import { itemListSchema } from "@/lib/structured-data";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLabels, pageSeo } from "@/content/seo";
import Container from "@/components/ui/Container";
import GoldHeading from "@/components/ui/GoldHeading";
import ServiceBreadcrumb from "@/components/sections/services/ServiceBreadcrumb";
import BlogCard from "@/components/sections/blog/BlogCard";
import BlogFeatured from "@/components/sections/blog/BlogFeatured";

const COPY = {
  title: {
    th: "บทความเกี่ยวกับระบบ Cooling Tower และเคมีภัณฑ์อุตสาหกรรม",
    en: "Articles about Cooling Tower and industrial chemicals",
  },
  intro: {
    th: "ความรู้เกี่ยวกับการบำรุงรักษาระบบทำความเย็นและเคมีภัณฑ์อุตสาหกรรม",
    en: "Knowledge about cooling system maintenance and industrial chemicals",
  },
  emptyTitle: { th: "ไม่มีบทความในขณะนี้", en: "No articles available" },
  emptyText: { th: "กำลังอัพเดทเนื้อหาใหม่", en: "Coming soon" },
} as const;

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return buildMetadata({ locale, path: "/blog", ...pageSeo.blog[locale] });
}

/** หน้ารวมบทความ — บทความจากแท็บ "Blog" ในหลังบ้าน เรียงใหม่ → เก่า: บทความล่าสุดเป็นการ์ดใหญ่ ที่เหลือเป็น grid */
export default async function BlogListPage({ params }: LocaleParams) {
  const locale = asLocale((await params).locale);
  const blogs = await getBlogs();
  const [latest, ...rest] = blogs;

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={[{ name: breadcrumbLabels.blog[locale], path: "/blog" }]} />
      {blogs.length > 0 && (
        <JsonLd
          data={itemListSchema(
            locale,
            blogs.map((blog) => ({ name: blogTitle(blog, locale), path: `/blog/${blog.slug}` })),
          )}
        />
      )}
      <div className="bg-black">
        <section className="relative overflow-hidden border-b border-gold/30 pt-6 pb-12 md:pb-14">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/4 h-96 w-[560px] max-w-full rounded-full bg-light-gold/10 blur-[110px]"
          />
          <Container className="relative">
            <ServiceBreadcrumb
              locale={locale}
              items={[{ label: breadcrumbLabels.blog[locale] }]}
              className="mb-5 md:mb-6"
            />
            <GoldHeading as="h1" align="left" className="max-w-4xl">
              {COPY.title[locale]}
            </GoldHeading>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-300 md:text-xl">{COPY.intro[locale]}</p>
          </Container>
        </section>

        <Container className="py-10 lg:py-14">
          {latest ? (
            <>
              <BlogFeatured blog={latest} locale={locale} />
              {rest.length > 0 && (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {rest.map((blog) => (
                    <li key={blog.slug}>
                      <BlogCard blog={blog} locale={locale} />
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 p-10 text-center">
              <p className="mb-2 text-xl font-semibold text-light-gold">{COPY.emptyTitle[locale]}</p>
              <p className="text-gray-400">{COPY.emptyText[locale]}</p>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}
