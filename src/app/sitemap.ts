import type { MetadataRoute } from "next";
import { getBlogs, getSections, getServicesWithPages } from "@/lib/api";
import { defaultLocale, locales } from "@/lib/i18n";
import { absoluteUrl, localizedPath } from "@/lib/seo";
import { STATIC_PATHS, type StaticPath } from "@/content/routes";

/** pageSlug ของ section ในหลังบ้าน ที่ตรงกับหน้าคงที่ (ใช้หา lastModified) — /blog ใช้วันที่ของบทความแทน */
const PAGE_SLUG: Record<Exclude<StaticPath, "/blog">, string> = {
  "": "home",
  "/about": "about",
  "/services": "services",
  "/contact": "contact",
};

function latest(dates: string[]): Date | undefined {
  const times = dates.map((d) => Date.parse(d)).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
}

/** หนึ่งหน้า = หนึ่ง entry ต่อภาษา พร้อม hreflang ของทุกภาษา */
function entries(path: string, lastModified: Date | undefined, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, absoluteUrl(localizedPath(l, path))]));
  return locales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale, path)),
    lastModified,
    priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [sections, services, blogs] = await Promise.all([getSections(), getServicesWithPages(), getBlogs()]);

  const staticPages = STATIC_PATHS.flatMap((path) =>
    entries(
      path,
      path === "/blog"
        ? latest(blogs.map((b) => b.updatedAt))
        : latest(sections.filter((s) => s.pageSlug === PAGE_SLUG[path]).map((s) => s.updatedAt)),
      path === "" ? 1 : 0.8,
    ),
  );

  // เฉพาะบริการที่มีหน้าจริง: มี contentBlocks (หน้า /services/[slug])
  // บริการใน API ที่ยังไม่มีเนื้อหา จะไม่ถูกใส่ เพื่อไม่ให้ sitemap มี URL 404
  const servicePages = services.flatMap((service) =>
    entries(`/services/${service.slug}`, latest([service.updatedAt]), 0.8),
  );

  const blogPages = blogs.flatMap((blog) => entries(`/blog/${blog.slug}`, latest([blog.updatedAt]), 0.7));

  // หน้าสินค้า: มีเฉพาะภาษาไทย (/en/products redirect ไป /th/products) จึงใส่ entry เดียว
  const productsPage: MetadataRoute.Sitemap = [
    { url: absoluteUrl(localizedPath(defaultLocale, "/products")), priority: 0.8 },
  ];

  return [...staticPages, ...productsPage, ...servicePages, ...blogPages];
}
