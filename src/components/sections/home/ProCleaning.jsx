"use client";
import Image from "@/components/ui/CloudinaryImage";

import { FaCheckCircle } from "react-icons/fa";

export default function ProCleaning({ locale, proCleaningdata }) {
  const data = proCleaningdata?.data;

  if (!data) return null;

  const descriptionLines = data.description[locale] ? data.description[locale].split("\n") : [];

  return (
    <section className="pro-cleaning-section px-6 py-20 md:px-20 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Image — ชิดซ้ายเท่ากับ title */}
        {data.image && (
          <Image
            src={data.image}
            alt={data.title[locale] || "Pro Cleaning Image"}
            width={480}
            height={480}
            sizes="240px"
            className="w-40 md:w-60 mb-10 h-auto"
          />
        )}

        <div className="flex flex-col md:flex-row items-start md:items-center gap-12">
          {/* Title */}
          {data.title[locale] && (
            <h3
              className="text-3xl md:text-5xl font-bold leading-relaxed text-left md:w-2/3 mb-16 
                            text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold"
            >
              {data.title[locale]}
            </h3>
          )}

          {/* Description */}
          {descriptionLines.length > 0 && (
            <div className="flex flex-col space-y-4 md:w-2/3">
              {descriptionLines.map((line, index) => (
                <div key={index} className="flex items-start gap-4">
                  <FaCheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-gold" />
                  <span className="text-gray-300 text-lg md:text-xl leading-relaxed">{line}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
