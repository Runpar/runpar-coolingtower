"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { countCompanyVisitors } from "@/lib/api/visitors";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import GoldRule from "@/components/ui/GoldRule";

const COPY = {
  th: { label: "ผู้เข้าชมทั้งหมด", thanks: "ขอบคุณที่ไว้วางใจ Runpar" },
  en: { label: "Total visitors", thanks: "Thank you for trusting Runpar" },
} as const;

export default function VisitorCounter() {
  const pathname = usePathname();
  const locale = pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "th";
  const copy = COPY[locale];

  const [count, setCount] = useState<number | null>(null); // null = ยังไม่รู้ผล/โหลดไม่สำเร็จ
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      const data = await countCompanyVisitors();
      if (data && typeof data.count === "number") {
        setCount(data.count);
      }
    };
    fetchCount();
  }, []);

  useEffect(() => {
    if (count === null || count === displayCount) return;

    let start = displayCount;
    const end = count;
    const diff = Math.abs(end - start) || 1;
    const step = Math.max(1, Math.ceil(diff / 75));

    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setDisplayCount(start);
      if (start >= end) clearInterval(timer);
    }, 20);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  // ยังไม่ได้ข้อมูล (กำลังโหลด หรือ fetch ล้มเหลว เช่น CORS) → ไม่แสดง section
  if (count === null) return null;

  return (
    <section className="border-y border-lux-line bg-black py-8 md:py-10" data-nosnippet data-visitor-counter>
      <Container>
        <div className="flex items-center justify-center gap-5 md:gap-8">
          <span className="sr-only">
            {copy.label}: {count.toLocaleString("en-US")}
          </span>
          <span
            aria-hidden="true"
            className="text-[40px] md:text-[44px] font-light leading-none tabular-nums text-lux-text"
          >
            {displayCount.toLocaleString("en-US")}
          </span>
          <GoldRule orientation="vertical" short />
          <div className="min-w-0 break-words">
            <Eyebrow>{copy.label}</Eyebrow>
            <p className="mt-1 text-sm text-lux-muted">{copy.thanks}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
