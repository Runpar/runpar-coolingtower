/**
 * metadata ของหน้าที่ข้อมูลมาจาก API (บริการ, บทความ)
 * แยกจาก seo.ts เพราะต้องดึงข้อมูล — seo.ts เป็น helper ล้วน
 */
import type { Metadata } from "next";
import { getBlog, getService } from "@/lib/api";
import { blogCover, blogDescription, blogPageTitle } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { titleWithSuffix, truncate } from "@/lib/text";

export async function serviceMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const service = await getService(slug);
  const name = service?.title[locale] || slug;
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: titleWithSuffix(name, site.brand),
    description: truncate(service?.description[locale] || name),
    image: service?.image?.url,
  });
}

export async function blogMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const blog = await getBlog(slug);
  if (!blog) return { title: "404" };
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: blogPageTitle(blog, locale),
    description: truncate(blogDescription(blog, locale)),
    image: blogCover(blog, locale)?.url,
    type: "article",
    publishedTime: blog.createdAt,
    modifiedTime: blog.updatedAt,
  });
}
