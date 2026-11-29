import Image from "@/components/ui/CloudinaryImage";
import type { Localized, Service } from "@/lib/api";
import { blockImageAlt } from "@/lib/content-blocks";
import type { Locale } from "@/lib/i18n";

interface ServiceGalleryProps {
  service?: Service;
  locale: Locale;
  title: Localized;
  subtitle?: Localized;
  /** ข้อความ alt แทน alt จากหลังบ้าน (ต่อท้ายด้วยลำดับรูป) — ใช้เฉพาะหน้าบริการเดิม */
  altPrefix?: Localized;
  /** คลาสของ section (ค่าเริ่มต้น: กว้างเต็มหน้าแบบหน้าบริการเดิม) */
  className?: string;
}

/**
 * แกลเลอรีรูปผลงานของหน้าบริการ (รูปจาก service.gallery ในหลังบ้าน) — รูปสี่เหลี่ยมจัตุรัสขอบทอง
 * alt = alt จากหลังบ้าน (ไม่ต่อเลข) → ชื่อบริการ · หน้า en ไม่ใช้ alt ภาษาไทย
 */
export default function ServiceGallery({
  service,
  locale,
  title,
  subtitle,
  altPrefix,
  className = "max-w-6xl mx-auto px-6 lg:px-8 py-8 lg:py-12",
}: ServiceGalleryProps) {
  const images = (service?.gallery ?? []).filter((img) => img.url.trim() !== "");
  if (!service || images.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="text-[28px] md:text-3xl font-bold leading-snug text-light-gold">{title[locale]}</h2>
      {subtitle && <p className="mt-3 text-lg text-gray-300">{subtitle[locale]}</p>}

      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((image, index) => (
          <li key={image.url + index} className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src={image.url}
              alt={
                altPrefix
                  ? `${altPrefix[locale]} ${index + 1}`
                  : blockImageAlt({ alt: image.alt, title: service.title }, locale)
              }
              fill
              sizes="(max-width: 640px) 50vw, 300px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
