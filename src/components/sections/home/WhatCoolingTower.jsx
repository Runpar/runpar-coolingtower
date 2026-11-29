"use client";
import Image from "@/components/ui/CloudinaryImage";

import CauseHome from "@/components/sections/home/CauseHome";
import ProductImage from "@/components/sections/home/ProductImage";
import FacebookSection from "@/components/sections/home/FacebookSection";

export default function WhatCoolingTower({ locale, whatCoolingTowerData, causeData, productImageData }) {
  const bullets = whatCoolingTowerData?.data?.bulletsItems || [];

  if (!bullets.length) return null;

  const mainTitle = bullets[0].title[locale];
  const mainImage = bullets[0].image;
  const subBullets = bullets.slice(1);

  return (
    <section className="what-cooling-tower px-6 py-20 md:px-20 bg-black">
      {/* แร็ปทั้งรูปและหัวข้อให้อยู่ตรงกลาง */}
      <div className="flex flex-col items-center">
        {/* หัวข้อหลัก */}
        {mainTitle && (
          <h3 className="text-3xl md:text-5xl font-bold text-center max-w-2xl leading-relaxed mb-5 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold">
            {mainTitle}
          </h3>
        )}
      </div>

      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {subBullets.map((item, index) => {
          const descriptionLines = item.description?.[locale]?.split("\n") || [];

          // bullet ตัวแรก → index 0
          if (index === 0) {
            return (
              <div key={index} className="flex flex-col md:flex-row items-center gap-5 rounded-2xl ">
                {/* รูปภาพด้านซ้าย */}
                {mainImage && (
                  <div className="relative group flex-shrink-0 w-full md:w-1/2">
                    <div className="absolute -inset-1 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500 "></div>
                    <Image
                      src={mainImage}
                      alt={mainTitle || "Main Image"}
                      width={1200}
                      height={800}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="relative w-full h-auto object-contain rounded-2xl "
                    />
                  </div>
                )}

                {/* ข้อความด้านขวา */}
                {item.title[locale] && (
                  <div className="flex-1 flex items-center">
                    <p className="text-xl md:text-2xl font-semibold text-gray-300 leading-relaxed">
                      {item.title[locale]}
                    </p>
                  </div>
                )}
              </div>
            );
          }

          // แทรก CauseHome ก่อน bullet index 1
          if (index === 1) {
            return (
              <div key="cause-home-wrapper">
                <ProductImage locale={locale} productImageData={productImageData} />
                <CauseHome locale={locale} causeData={causeData} />
                <FacebookSection />
                {/* Bullet index 1 */}
                <div className="space-y-6 p-8 rounded-2xl border border-gold shadow-xl bg-gradient-to-br from-black via-gray-800 to-black mt-12">
                  {item.title[locale] && (
                    <h4 className="text-xl md:text-2xl font-semibold text-light-gold">{item.title[locale]}</h4>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {descriptionLines.length > 0 && (
                      <ul className="space-y-2">
                        {descriptionLines.map((line, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-lg md:text-xl leading-relaxed text-gray-300"
                          >
                            <span className="mt-1 flex-shrink-0 text-gold">▸</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.image && (
                      <div className="relative group">
                        <div className="absolute -inset-1 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300 bg-gradient-to-r from-light-gold to-gold"></div>
                        <Image
                          src={item.image}
                          alt={item.title[locale] || "Cooling Tower Image"}
                          width={1200}
                          height={800}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          // index 2 และ 3 → grid 2 คอลัมน์
          if (index === 2) {
            return (
              <div key="grid-last-two" className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {subBullets.slice(2, 4).map((gridItem, i) => {
                  const gridDescLines = gridItem.description?.[locale]?.split("\n") || [];
                  return (
                    <div
                      key={i}
                      className="space-y-6 p-8 rounded-2xl shadow-2xl border border-yellow-600/30 bg-gradient-to-br from-gray-900 via-gray-800 to-black hover:via-gray-700 transition-all duration-500"
                    >
                      {gridItem.title[locale] && (
                        <h4 className="text-xl md:text-2xl font-semibold text-light-gold">{gridItem.title[locale]}</h4>
                      )}
                      {gridItem.image && (
                        <div className="relative group">
                          <div className="absolute -inset-1 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300 bg-gradient-to-r from-yellow-600 to-yellow-400"></div>
                          <Image
                            src={gridItem.image}
                            alt={gridItem.title[locale] || "Cooling Tower Image"}
                            width={1200}
                            height={800}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
                          />
                        </div>
                      )}
                      {gridDescLines.length > 0 && (
                        <ul className="space-y-2">
                          {gridDescLines.map((line, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-3 text-lg md:text-xl leading-relaxed text-gray-300"
                            >
                              <span className="mt-1 flex-shrink-0 text-yellow-400">▸</span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          }

          // index >= 4 → แสดงแบบปกติ (เรียงทีละ card)
          if (index >= 4) {
            const gridItem = subBullets[index];
            const gridDescLines = gridItem.description?.[locale]?.split("\n") || [];
            return (
              <div
                key={index}
                className="space-y-6 p-8 rounded-2xl border border-gold shadow-xl bg-gradient-to-br from-black via-gray-800 to-black"
              >
                {gridItem.title[locale] && (
                  <h4 className="text-xl md:text-2xl font-semibold text-light-gold">{gridItem.title[locale]}</h4>
                )}
                {gridItem.image && (
                  <div className="relative group">
                    <div className="absolute -inset-1 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300 bg-gradient-to-r from-light-gold to-gold"></div>
                    <Image
                      src={gridItem.image}
                      alt={gridItem.title[locale] || "Cooling Tower Image"}
                      width={1200}
                      height={800}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
                    />
                  </div>
                )}
                {gridDescLines.length > 0 && (
                  <ul className="space-y-2">
                    {gridDescLines.map((line, j) => (
                      <li key={j} className="flex items-start gap-3 text-lg md:text-xl leading-relaxed text-gray-300">
                        <span className="mt-1 flex-shrink-0 text-gold">▸</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          }

          return null;
        })}
      </div>
    </section>
  );
}
