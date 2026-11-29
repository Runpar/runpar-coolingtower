"use client";
import Image from "@/components/ui/CloudinaryImage";

import { FaCheckCircle } from "react-icons/fa";

export default function HomeService({ locale, homeServiceData }) {
  const bullets = homeServiceData?.data?.bulletsItems || [];
  if (!bullets.length) return null;

  const mainTitle = bullets[0].title[locale];
  const mainImage = bullets[0].image;
  const subBullets = bullets.slice(1);

  return (
    <section className="home-service-section px-6 py-20 md:px-24 bg-gradient-to-b from-black via-dark-gold/10 to-black font-sarabun relative overflow-hidden">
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
      {/* Sub Bullets */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto">
        {subBullets.map((item, index) => {
          const descriptionLines =
            index === 1 && item.description[locale]
              ? item.description[locale].split(",").map((line) => line.trim())
              : item.description[locale]
                ? item.description[locale].split("\n")
                : [];

          const isTwoColumns = index === 1;

          return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/70 to-gray-800/50 rounded-2xl p-8 border border-gold/40 "
            >
              {/* Title */}
              {item.title[locale] && (
                <div className="mb-8 pb-6 border-b border-gold/30">
                  <p className="text-2xl md:text-3xl font-semibold text-light-gold text-center leading-relaxed">
                    {item.title[locale]}
                  </p>
                </div>
              )}

              {/* Description */}
              <div className={`mb-8 ${isTwoColumns ? "grid grid-cols-2 gap-6" : "space-y-5"}`}>
                {descriptionLines.map((line, i) => (
                  <div key={i} className="flex items-start gap-4 ">
                    <div className="relative">
                      <FaCheckCircle className="text-gold w-6 h-6 flex-shrink-0 mt-0.5 " />
                      <div className="absolute inset-0 bg-gold/20 rounded-full blur-md opacity-0 "></div>
                    </div>
                    <span className="text-gray-300 text-base md:text-lg leading-relaxed ">{line}</span>
                  </div>
                ))}
              </div>

              {/* Image */}
              {item.image && (
                <div className="mt-8 overflow-hidden rounded-xl border border-gold/40 shadow-[0_0_15px_rgba(255,215,0,0.15)] group-hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] transition-all">
                  <Image
                    src={item.image}
                    alt={item.title[locale] || "Service Image"}
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="rounded-xl w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
