import Link from "next/link";
import type { Blog } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { blogTitle, pick } from "@/lib/blog";
import { BlogCover, BlogDate, ReadMore } from "@/components/sections/blog/BlogCard";

const LATEST: Record<Locale, string> = { th: "บทความล่าสุด", en: "Latest article" };

/** บทความล่าสุดในหน้ารวมบทความ — การ์ดใหญ่แนวนอน (รูปซ้าย ข้อความขวา), รูปโหลดก่อน */
export default function BlogFeatured({ blog, locale }: { blog: Blog; locale: Locale }) {
  const summary = pick(blog.summary, locale);
  return (
    <Link
      href={localizedPath(locale, `/blog/${blog.slug}`)}
      className="group grid overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 shadow-[0_0_20px_rgba(255,215,0,0.06)] transition-colors hover:border-light-gold lg:grid-cols-2"
    >
      <BlogCover blog={blog} locale={locale} sizes="(max-width: 1024px) 100vw, 580px" priority />
      <div className="flex flex-col gap-3 p-6 md:p-8">
        <p className="text-sm font-semibold text-light-gold">{LATEST[locale]}</p>
        <BlogDate iso={blog.createdAt} locale={locale} />
        <h2 className="text-2xl font-bold leading-normal text-light-gold md:text-3xl">{blogTitle(blog, locale)}</h2>
        {summary && <p className="line-clamp-4 text-base leading-relaxed text-gray-300 md:text-lg">{summary}</p>}
        <ReadMore locale={locale} />
      </div>
    </Link>
  );
}
