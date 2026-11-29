import Image from "@/components/ui/CloudinaryImage";
import { galleryItemAlt } from "@/lib/text";
export default function ProductImage({ locale = "th", productImageData }) {
  const galleryItems = productImageData?.data?.galleryItems || [];
  if (!galleryItems.length) return null;

  return (
    <section className="w-full py-0">
      <div className="flex flex-col justify-center items-center gap-6 mb-20">
        {galleryItems.map((item, index) => {
          const altText = galleryItemAlt(item, locale);

          return (
            <div key={index} className="flex justify-center w-full">
              <Image
                src={item.image}
                alt={altText}
                width={1920}
                height={1080}
                sizes="100vw"
                className="w-full max-h-screen object-contain h-auto"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
