"use client";

import { useParams } from "next/navigation";
import { site } from "@/lib/site";

/** แสดงเมื่อดึงข้อมูลจากระบบหลังบ้านไม่ได้ — เมนูและ footer ยังใช้งานได้ */
export default function LocaleError({ reset }: { error: Error; reset: () => void }) {
  const { locale } = useParams<{ locale: string }>();
  const isTH = locale !== "en";

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 text-center text-white">
      <p className="text-2xl font-bold text-gold">
        {isTH ? "ขออภัย ไม่สามารถโหลดข้อมูลได้ในขณะนี้" : "Sorry, we couldn't load this content right now"}
      </p>
      <p className="text-gray-300">
        {isTH
          ? `กรุณาลองใหม่อีกครั้ง หรือติดต่อเราโดยตรงที่ ${site.companyPhone} (บริษัท) หรือ ${site.phone} (${site.contactPerson.th})`
          : `Please try again, or call us at ${site.companyPhone} (company) or ${site.phone} (${site.contactPerson.en})`}
      </p>
      <button onClick={reset} className="px-6 py-2 rounded-lg bg-yellow-700 hover:bg-yellow-600 font-semibold">
        {isTH ? "ลองใหม่" : "Try again"}
      </button>
    </div>
  );
}
