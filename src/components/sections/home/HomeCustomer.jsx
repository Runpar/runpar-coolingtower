import Image from "@/components/ui/CloudinaryImage";
import { galleryItemAlt } from "@/lib/text";
export default function HomeCustomer({ locale, customerData }) {
  if (!customerData?.data?.galleryItems?.length) return null;

  const items = customerData.data.galleryItems;

  const mainTitle = locale === "th" ? "ลูกค้างานบริการ Service customers" : "Service customers ลูกค้างานบริการ";

  const description =
    locale === "th"
      ? "รับล้างคลูลิ่ง ทาวเวอร์, งานล้างตะกรันบอยเลอร์, งานล้างทำความสะอาดแผงชิลเลอร์ สมุทรปราการ"
      : "Cooling tower cleaning, boiler descaling, and chiller coil cleaning in Samut Prakan.";

  // แบ่งรูป
  const firstRow = items.slice(0, 2);
  const otherRows = items.slice(2);

  return (
    <section className="bg-black py-12 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-center leading-relaxed mb-3 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold">
          {mainTitle}
        </h2>

        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-300 text-center font-semibold mb-8 max-w-3xl">{description}</p>

        {/* ⭐ แถวแรก – รูป 1 และ 2 เท่ากัน 100% */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full mb-6">
          {firstRow.map((item, index) => (
            <div key={index} className="w-full flex justify-center items-center">
              <Image
                src={item.image}
                alt={galleryItemAlt(item, locale)}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
          ))}
        </div>

        {/* ⭐ แถวต่อไป – เหมือนเดิม */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 w-full">
          {otherRows.map((item, index) => (
            <div key={index + 2} className="flex justify-center items-center">
              <Image
                src={item.image}
                alt={galleryItemAlt(item, locale)}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
