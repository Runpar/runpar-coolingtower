import Link from "next/link";
import { Newspaper } from "lucide-react";
import Image from "@/components/ui/CloudinaryImage";
import type { Blog } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";
import { blogCover, blogTitle } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-list";

const LABEL: Record<Locale, string> = { th: "บทความอื่น", en: "More articles" };

/** บทความอื่นในแถบข้างของหน้าบทความ (รูปเล็ก + ชื่อ + วันที่) — หัวกล่องเป็น p เพื่อไม่แทรก heading */
export default function RelatedBlogs({ blogs, locale }: { blogs: Blog[]; locale: Locale }) {
  if (blogs.length === 0) return null;
  return (
    <nav
      aria-label={LABEL[locale]}
      className="rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 p-5"
    >
      <p className="mb-2 text-xl font-bold text-light-gold">{LABEL[locale]}</p>
      <ul>
        {blogs.map((blog) => {
          const cover = blogCover(blog, locale);
          return (
            <li key={blog.slug} className="border-t border-gold/25 first:border-t-0">
              <Link
                href={localizedPath(locale, `/blog/${blog.slug}`)}
                className="group flex items-center gap-3 py-3 text-base leading-snug text-gray-200 hover:text-light-gold"
              >
                <span className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-900">
                  {cover ? (
                    <Image src={cover.url} alt="" fill sizes="64px" className="object-cover object-top" />
                  ) : (
                    <Newspaper aria-hidden="true" className="size-6 text-gold/60" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-3">{blogTitle(blog, locale)}</span>
                  <time dateTime={blog.createdAt} className="mt-1 block text-sm text-gray-400">
                    {formatBlogDate(blog.createdAt, locale)}
                  </time>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
