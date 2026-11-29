"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { switchLocalePath } from "@/lib/nav";

const OPTIONS: { locale: Locale; label: string; name: string }[] = [
  { locale: "th", label: "TH", name: "ภาษาไทย" },
  { locale: "en", label: "EN", name: "English" },
];

/** สลับ /th ↔ /en บน path ปัจจุบัน เก็บ query และ hash ไว้ (ไม่มี JS ก็ยังเป็นลิงก์ปกติ) */
export default function LanguageSwitch({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const onSwitch = (event: MouseEvent<HTMLAnchorElement>, target: Locale) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    router.push(`${switchLocalePath(pathname, target)}${window.location.search}${window.location.hash}`);
  };

  return (
    <div className={`flex items-center ${className}`.trim()}>
      {OPTIONS.map(({ locale: target, label, name }, index) => {
        const current = target === locale;
        return (
          <span key={target} className="flex items-center">
            {index > 0 && <span aria-hidden="true" className="h-4 w-px bg-lux-line" />}
            <Link
              href={switchLocalePath(pathname, target)}
              hrefLang={target}
              lang={target}
              aria-current={current ? "true" : undefined}
              onClick={(event) => onSwitch(event, target)}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-base font-medium tracking-wider transition-colors ${
                current ? "text-lux-gold" : "text-lux-soft hover:text-lux-text"
              }`}
            >
              {label}
              <span className="sr-only"> {name}</span>
            </Link>
          </span>
        );
      })}
    </div>
  );
}
