"use client";
import Image from "@/components/ui/CloudinaryImage";

export default function Process({ locale, processData }) {
  const bullets = processData?.data?.bulletsItems || [];

  if (!bullets.length) return null;

  const mainTitle = bullets[0].title[locale];
  const mainDescription = bullets[0].description[locale];
  const mainImage = bullets[0].image;
  const steps = bullets.slice(1);

  return (
    <section className="process-section px-6 py-20 md:px-20 bg-black">
      {/* แร็ปทั้งรูปและหัวข้อให้อยู่ตรงกลาง */}
      <div className="flex flex-col items-center">
        {/* รูปหลัก */}
        {mainImage && (
          <Image
            src={mainImage}
            alt={mainTitle || "Main Image"}
            width={480}
            height={480}
            sizes="240px"
            className="w-40 md:w-60 mb-8 object-contain h-auto"
          />
        )}

        {/* หัวข้อหลัก */}
        {mainTitle && (
          <h3 className="text-3xl md:text-5xl font-bold text-center max-w-5xl leading-relaxed mb-16 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold">
            {mainTitle}
          </h3>
        )}
      </div>

      {mainDescription && (
        <p className="text-xl md:text-2xl font-semibold mb-16 max-w-4xl mx-auto text-center text-gray-300 leading-relaxed">
          {mainDescription}
        </p>
      )}

      {/* ขั้นตอน 1-4 แบบ Grid 2 คอลัมน์ */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {steps.map((step, index) => {
          const descriptionLines = step.description[locale] ? step.description[locale].split("\n") : [];

          return (
            <div key={index} className="space-y-6">
              {/* Header with step number */}
              <div className="flex items-center gap-4">
                {/* Step number */}
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-light-gold to-gold flex items-center justify-center shadow-lg shadow-gold/50">
                  <span className="text-2xl font-bold text-black">{index + 1}</span>
                </div>

                {step.title[locale] && (
                  <h4 className="text-xl md:text-2xl font-semibold text-light-gold">{step.title[locale]}</h4>
                )}
              </div>

              {/* Image */}
              {step.image && (
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-gold to-light-gold rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                  <Image
                    src={step.image}
                    alt={step.title[locale] || "Process Image"}
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
                  />
                </div>
              )}

              {/* Description */}
              {descriptionLines.length > 0 && (
                <ul className="space-y-2">
                  {descriptionLines.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-lg md:text-xl leading-relaxed pl-20 text-gray-300"
                    >
                      <span className="text-gold mt-1 flex-shrink-0">▸</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
