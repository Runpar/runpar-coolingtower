import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlog, getBlogs, getCompanyInfo, getServicesWithPages } from "@/lib/api";
import { relatedBlogs } from "@/lib/blog-list";
import { asLocale, locales } from "@/lib/i18n";
import type { LocaleSlugParams } from "@/types/next";
import { blogMetadata } from "@/lib/seo-pages";
import JsonLd from "@/components/seo/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { breadcrumbLabels } from "@/content/seo";
import { truncate } from "@/lib/text";
import { blogCover, blogDescription, blogTitle } from "@/lib/blog";
import BlogContent from "@/components/sections/blog/BlogContent";

/**
 * หน้าบทความ — เนื้อหาจากแท็บ "Blog" ในหลังบ้าน
 * บทความใหม่ที่เพิ่มในหลังบ้านภายหลังจะแสดงได้เองหลัง cache หมดอายุ (dynamicParams); slug ที่ไม่มี → 404
 */
export async function generateStaticParams() {
  const blogs = await getBlogs();
  return locales.flatMap((locale) => blogs.map((blog) => ({ locale, slug: blog.slug })));
}

export async function generateMetadata({ params }: LocaleSlugParams): Promise<Metadata> {
  const { locale, slug } = await params;
  return blogMetadata(slug, asLocale(locale));
}

export default async function BlogPage({ params }: LocaleSlugParams) {
  const { locale: rawLocale, slug } = await params;
  const [blog, company, blogs, services] = await Promise.all([
    getBlog(slug),
    getCompanyInfo(),
    getBlogs(),
    getServicesWithPages(),
  ]);
  if (!blog) notFound();

  const locale = asLocale(rawLocale);
  const path = `/blog/${slug}`;
  const title = blogTitle(blog, locale);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            locale,
            title,
            description: truncate(blogDescription(blog, locale)),
            path,
            datePublished: blog.createdAt,
            dateModified: blog.updatedAt,
            image: blogCover(blog, locale)?.url,
          }),
          breadcrumbSchema(locale, [
            { name: breadcrumbLabels.blog[locale], path: "/blog" },
            { name: title, path },
          ]),
        ]}
      />
      <BlogContent
        blog={blog}
        company={company}
        locale={locale}
        related={relatedBlogs(blogs, slug)}
        services={services}
      />
    </>
  );
}
