import Image from "@/components/ui/CloudinaryImage";
import { galleryItemAlt } from "@/lib/text";

// รวมรายการซ้ำ 3 รอบเพื่อให้แถบรูปไหลต่อเนื่อง (animation ใน CSS)
const REPEAT = 3;

function SlideRow({ items, direction, animationClass, locale }) {
  const repeated = Array.from({ length: REPEAT }, () => items).flat();

  return (
    <div className="relative w-full overflow-hidden">
      <div className={`flex ${animationClass} whitespace-nowrap`}>
        {repeated.map((item, index) => {
          // ชุดที่ 2–3 เป็นสำเนาเพื่อการเลื่อนเท่านั้น: ซ่อนจาก screen reader และ Google (alt ว่าง)
          const isCopy = index >= items.length;
          return (
            <Image
              key={`${direction}-${index}`}
              src={item.image}
              alt={isCopy ? "" : galleryItemAlt(item, locale)}
              aria-hidden={isCopy || undefined}
              width={480}
              height={480}
              sizes="192px"
              className="w-32 sm:w-40 md:w-48 h-auto mx-4 rounded-xl object-contain"
            />
          );
        })}
      </div>
    </div>
  );
}

export default function ImageSlide({ locale = "th", imageSlideLRData, imageSlideRLData }) {
  const leftToRight = imageSlideLRData?.data?.galleryItems || [];
  const rightToLeft = imageSlideRLData?.data?.galleryItems || [];

  return (
    <section className="bg-black py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* แถวที่ 1 → ซ้ายไปขวา */}
        <SlideRow items={leftToRight} direction="lr" animationClass="animate-scroll-left-to-right" locale={locale} />

        {/* แถวที่ 2 → ขวาไปซ้าย */}
        <SlideRow items={rightToLeft} direction="rl" animationClass="animate-scroll-right-to-left" locale={locale} />
      </div>
    </section>
  );
}
