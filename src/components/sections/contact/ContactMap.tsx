"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { CONSENT_CHANGE_EVENT, readConsent } from "@/lib/consent";

const TEXT = {
  th: {
    title: "แผนที่ที่ตั้งบริษัท",
    note: "แผนที่ Google ใช้คุกกี้ จะแสดงเมื่อคุณยินยอมคุกกี้เพื่อการใช้งาน หรือกดปุ่มด้านล่าง",
    show: "แสดงแผนที่",
  },
  en: {
    title: "Company location map",
    note: "Google Maps uses cookies. It loads after you allow functional cookies or press the button below.",
    show: "Show map",
  },
} as const;

/**
 * แผนที่ Google ฝังในหน้าติดต่อ — โหลดเฉพาะเมื่อยินยอมคุกกี้เพื่อการใช้งาน (functional) หรือผู้ใช้กด "แสดงแผนที่" (เฉพาะครั้งนี้)
 * ก่อนนั้นเป็นกรอบว่างพร้อมปุ่ม (ไม่มีคำขอไป Google)
 */
export default function ContactMap({ embedUrl, locale }: { embedUrl: string; locale: Locale }) {
  const [allowed, setAllowed] = useState(false);
  const t = TEXT[locale];

  useEffect(() => {
    const update = () => {
      if (readConsent()?.functional) setAllowed(true);
    };
    update();
    window.addEventListener(CONSENT_CHANGE_EVENT, update);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, update);
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/40 bg-gray-900">
      {allowed ? (
        <iframe
          src={embedUrl}
          title={t.title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <MapPin aria-hidden="true" className="size-10 text-light-gold" />
          <p className="max-w-sm text-base leading-relaxed text-gray-300">{t.note}</p>
          <button
            type="button"
            onClick={() => setAllowed(true)}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-light-gold px-5 text-base font-semibold text-light-gold hover:bg-gold/10"
          >
            {t.show}
          </button>
        </div>
      )}
    </div>
  );
}
