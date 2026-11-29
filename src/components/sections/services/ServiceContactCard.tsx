import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/seo";

const LABEL: Record<Locale, string> = { th: "สนใจบริการนี้? ติดต่อเรา", en: "Interested? Contact us" };

/** ปุ่มเดียวในคอลัมน์ข้างของหน้าบริการ — กดแล้วไปหน้าติดต่อเรา (เบอร์/LINE/แบบฟอร์มอยู่ที่หน้านั้น) */
export default function ServiceContactCard({ locale }: { locale: Locale }) {
  return (
    <Button href={localizedPath(locale, "/contact")} className="w-full rounded-xl min-h-13 px-5">
      {LABEL[locale]}
      <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
    </Button>
  );
}
