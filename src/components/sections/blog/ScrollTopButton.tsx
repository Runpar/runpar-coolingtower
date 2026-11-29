"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

/** ปุ่ม "กลับขึ้นด้านบน" ท้ายบทความ — แสดงเมื่อเลื่อนลงเกิน 400px */
export default function ScrollTopButton({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`scroll-top-fab fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 transform items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-gold px-6 py-3 shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-yellow-500/50 md:bottom-8 md:px-8 md:py-4 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-16 opacity-0"
      }`}
      aria-label={locale === "th" ? "เลื่อนขึ้นด้านบน" : "Scroll to top"}
    >
      <svg className="h-5 w-5 text-black md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
      <span className="hidden text-sm font-semibold text-black sm:inline md:text-base">
        {locale === "th" ? "กลับขึ้นด้านบน" : "Back to Top"}
      </span>
    </button>
  );
}
