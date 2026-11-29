import Image from "@/components/ui/CloudinaryImage";
import { galleryItemAlt } from "@/lib/text";
export default function HomeAgent({ locale, agentData }) {
  if (!agentData?.data?.galleryItems?.length) return null;

  const items = agentData.data.galleryItems;
  const title = locale === "th" ? "องค์กรที่สนับสนุน" : "Related organizations";

  return (
    <section className="bg-black py-12 px-4 sm:px-6 md:px-12 flex justify-center">
      <div className="flex flex-col items-center w-full max-w-6xl">
        {/* Section Title */}
        <p className="text-3xl md:text-5xl font-bold text-center leading-relaxed mb-8 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold ">
          {title}
        </p>

        {/* Gallery */}
        <div className="flex flex-wrap justify-center gap-6">
          {items.map((item, index) => (
            <div key={index} className="flex justify-center items-center p-2">
              <Image
                src={item.image}
                alt={galleryItemAlt(item, locale)}
                width={480}
                height={480}
                sizes="240px"
                className="w-32 sm:w-36 md:w-40 lg:w-44 h-auto object-contain rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
