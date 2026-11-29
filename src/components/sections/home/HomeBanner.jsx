import { getImageProps } from "next/image";
import { pageSeo } from "@/content/seo";
import { cloudinaryLoader } from "@/lib/image-loader";

// เลือกรูป banner ด้วย <picture> (browser เลือกเองตามขนาดจอ) แทนการเช็คขนาดจอด้วย JavaScript
// → ไม่มีภาพกระพริบ/เลื่อน (CLS) และมือถือไม่ต้องโหลดรูป desktop
const MOBILE_MEDIA = "(max-width: 767px)";
// ขนาดจริงของไฟล์ banner ในหลังบ้าน (ใช้จองพื้นที่ให้ถูกสัดส่วนก่อนรูปโหลด) — ถ้าเปลี่ยนสัดส่วนรูป ต้องแก้ตรงนี้
const DESKTOP_SIZE = { width: 2732, height: 1200 };
const MOBILE_SIZE = { width: 1200, height: 1200 };

function findItem(items, device, locale) {
  return items.find((item) => item.title?.th?.toLowerCase() === `${device} version ${locale}`);
}

export default function HomeBanner({ locale, banner }) {
  const items = banner?.data?.galleryItems;
  if (!items) return null;

  const desktop = findItem(items, "desktop", locale);
  const mobile = findItem(items, "mobile", locale);
  if (!desktop) return null;

  // alt อธิบายสิ่งที่ banner สื่อ (ข้อความในรูป) แทนชื่อไฟล์ "desktop version th"
  const alt = pageSeo.home[locale].title.replace(" | ", " ");
  // banner คือ LCP ของหน้าแรก: โหลดทันทีด้วย priority สูง
  const common = { alt, sizes: "100vw", loading: "eager", fetchPriority: "high", loader: cloudinaryLoader };
  const { props: desktopProps } = getImageProps({ ...common, src: desktop.image, ...DESKTOP_SIZE });
  const mobileSrcSet = mobile
    ? getImageProps({ ...common, src: mobile.image, ...MOBILE_SIZE }).props.srcSet
    : undefined;

  return (
    <div className="home-banner relative">
      <picture>
        {mobileSrcSet && <source media={MOBILE_MEDIA} srcSet={mobileSrcSet} sizes="100vw" {...MOBILE_SIZE} />}
        <img {...desktopProps} alt={alt} className="w-full h-auto" />
      </picture>
    </div>
  );
}
