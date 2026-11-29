import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import Image from "@/components/ui/CloudinaryImage";
import type { Blog } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { blogCover, blogTitle, pick } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-list";

const READ_MORE: Record<Locale, string> = { th: "อ่านต่อ", en: "Read more" };

/** รูปปกการ์ดบทความ (สัดส่วนรูปแชร์ 1.91:1, ชิดบนเพราะปกส่วนใหญ่เป็นโปสเตอร์ที่หัวข้ออยู่ด้านบน) — ไม่มีรูปใช้กล่องไอคอน */
export function BlogCover({
  blog,
  locale,
  sizes,
  priority,
}: {
  blog: Blog;
  locale: Locale;
  sizes: string;
  priority?: boolean;
}) {
  const cover = blogCover(blog, locale);
  return (
    <div className="relative aspect-[1.91/1] overflow-hidden bg-gray-900">
      {cover ? (
        <Image
          src={cover.url}
          alt={cover.alt || blogTitle(blog, locale)}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <Newspaper aria-hidden="true" className="size-14 text-gold/60" />
        </div>
      )}
    </div>
  );
}

/** วันที่เผยแพร่ (ไอคอนปฏิทิน + <time>) */
export function BlogDate({ iso, locale }: { iso: string; locale: Locale }) {
  const text = formatBlogDate(iso, locale);
  if (!text) return null;
  return (
    <p className="flex items-center gap-2 text-base text-gray-400">
      <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-light-gold" />
      <time dateTime={iso}>{text}</time>
    </p>
  );
}

/** "อ่านต่อ →" ท้ายการ์ด */
export function ReadMore({ locale }: { locale: Locale }) {
  return (
    <span className="mt-auto inline-flex items-center gap-2 pt-2 text-base font-semibold text-light-gold">
      {READ_MORE[locale]}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
    </span>
  );
}

/** การ์ดบทความในหน้ารวมบทความ /[locale]/blog */
export default function BlogCard({ blog, locale }: { blog: Blog; locale: Locale }) {
  const summary = pick(blog.summary, locale);
  return (
    <Link
      href={localizedPath(locale, `/blog/${blog.slug}`)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 shadow-[0_0_20px_rgba(255,215,0,0.06)] transition-colors hover:border-light-gold"
    >
      <BlogCover blog={blog} locale={locale} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" />
      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        <BlogDate iso={blog.createdAt} locale={locale} />
        <h2 className="text-xl font-semibold leading-normal text-light-gold">{blogTitle(blog, locale)}</h2>
        {summary && <p className="line-clamp-3 text-base leading-relaxed text-gray-300">{summary}</p>}
        <ReadMore locale={locale} />
      </div>
    </Link>
  );
}
