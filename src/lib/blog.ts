/** กติกาการใช้ข้อมูลบทความ (Blog) ร่วมกันระหว่าง metadata, JSON-LD และหน้าเว็บ */
import type { Blog, BlogImage, Localized } from "@/lib/api/types";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { titleWithSuffix } from "@/lib/text";

/** ข้อความตามภาษา — ภาษาอังกฤษว่างใช้ภาษาไทย */
export function pick(value: Localized, locale: Locale): string {
  return value[locale] || value.th;
}

export function blogTitle(blog: Blog, locale: Locale): string {
  return pick(blog.title, locale) || blog.slug;
}

/** <title> ของหน้า: SEO title จากหลังบ้าน ถ้าไม่มีใช้ "ชื่อบทความ | Runpar" (ยาวเกินใช้ชื่อบทความอย่างเดียว) */
export function blogPageTitle(blog: Blog, locale: Locale): string {
  return pick(blog.seo.title, locale) || titleWithSuffix(blogTitle(blog, locale), site.brand);
}

/** meta description: SEO description → คำอธิบายสั้น → ชื่อบทความ */
export function blogDescription(blog: Blog, locale: Locale): string {
  return pick(blog.seo.description, locale) || pick(blog.summary, locale) || blogTitle(blog, locale);
}

/** รูปปกตามภาษา (ภาษาอังกฤษไม่มีปก → ใช้ปกภาษาไทย เพื่อให้การ์ดและ og:image มีรูป) */
export function blogCover(blog: Blog, locale: Locale): BlogImage | null {
  return blog.cover[locale] ?? blog.cover.th;
}
