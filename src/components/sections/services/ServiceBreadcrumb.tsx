import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";

const HOME_LABEL: Record<Locale, string> = { th: "หน้าแรก", en: "Home" };

export interface BreadcrumbItem {
  label: string;
  /** path ภายในเว็บ (ไม่ใส่ locale) — รายการสุดท้าย (หน้าปัจจุบัน) ไม่ต้องมี */
  path?: string;
}

/**
 * เส้นทางหน้า "หน้าแรก › … › หน้าปัจจุบัน" ที่กดได้ (ลิงก์สูงอย่างน้อย 44px ให้กดง่ายบนมือถือ)
 * JSON-LD BreadcrumbList อยู่แยกใน components/seo
 */
export default function ServiceBreadcrumb({
  locale,
  items,
  className = "",
}: {
  locale: Locale;
  items: BreadcrumbItem[];
  className?: string;
}) {
  const all: BreadcrumbItem[] = [{ label: HOME_LABEL[locale], path: "" }, ...items];
  return (
    <nav aria-label="breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 text-base text-gray-400">
        {all.map((item, i) => {
          const last = i === all.length - 1;
          return (
            // หน้าปัจจุบันอยู่บรรทัดเดียวกับลิงก์ก่อนหน้า ชื่อยาวตัดด้วย "…" (ชื่อเต็มคือ h1 ใต้เส้นทางหน้า)
            <li key={i} className={`flex items-center gap-x-1.5 ${last ? "min-w-0 flex-1" : ""}`}>
              {i > 0 && <ChevronRight aria-hidden="true" className="size-4 shrink-0" />}
              {last || item.path === undefined ? (
                <span
                  aria-current={last ? "page" : undefined}
                  className={`py-2.5 text-gray-300 ${last ? "min-w-0 truncate" : ""}`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={localizedPath(locale, item.path)}
                  className="inline-flex min-h-11 items-center text-light-gold hover:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
