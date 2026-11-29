"use client";
import Image from "@/components/ui/CloudinaryImage";

import { useRef, useState, useEffect } from "react";

export default function CauseHome({ locale, causeData }) {
  const items = causeData?.data?.bulletsItems || [];
  const containerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const cardItems = items.slice(1);
  const totalCards = cardItems.length;

  const scrollToIndex = (index) => {
    const container = containerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".card-item");
    if (cards[index]) {
      const cardRect = cards[index].getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const scrollLeft = cards[index].offsetLeft - containerRect.width / 2 + cardRect.width / 2;

      container.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    }
    setCurrentIndex(index);
  };

  const nextCard = () => {
    const nextIndex = (currentIndex + 1) % totalCards;
    scrollToIndex(nextIndex);
  };

  const prevCard = () => {
    const prevIndex = (currentIndex - 1 + totalCards) % totalCards;
    scrollToIndex(prevIndex);
  };

  // Auto-slide ทุก ๆ 3 วินาที
  useEffect(() => {
    if (!totalCards) return;
    const interval = setInterval(() => {
      nextCard();
    }, 3000); // ปรับเวลาตามต้องการ
    return () => clearInterval(interval);
  }, [currentIndex]);

  if (!items.length) return null;

  return (
    <div className="bg-gradient-to-b from-black via-gray-950 to-black py-20 px-4 md:px-12 flex flex-col items-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gold rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-600 rounded-full blur-3xl"></div>
      </div>

      {items[0].title[locale] && (
        <div className="relative z-10 mb-16">
          <p className="text-2xl md:text-4xl max-w-4xl font-bold text-center leading-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold leading-relaxed">
            {items[0].title[locale]}
          </p>
        </div>
      )}

      <div className="relative w-full max-w-7xl z-10">
        {/* ปุ่มเลื่อนซ้าย */}
        <button
          onClick={prevCard}
          className="absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-br from-gold via-yellow-500 to-yellow-600 hover:from-yellow-400 hover:via-gold hover:to-yellow-500 text-black rounded-full p-3 md:p-4 shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-gold/50 border-2 border-yellow-300 group"
          aria-label="Previous"
        >
          <svg
            className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Container การ์ด */}
        <div
          ref={containerRef}
          className="overflow-x-auto scroll-smooth w-full scrollbar-none px-2 md:px-12"
          style={{ scrollbarWidth: "none" }}
        >
          <div className="flex gap-6 md:gap-8 py-4">
            {cardItems.map((item, index) => (
              <div
                key={index}
                className="card-item flex-shrink-0 w-full sm:w-72 md:w-80 lg:w-96 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl shadow-2xl p-8 border-2 border-gold/30 flex flex-col"
              >
                {item.image && (
                  <div className="flex-shrink-0 w-full mb-6 overflow-hidden rounded-2xl bg-gray-800/50 p-4">
                    <Image
                      src={item.image}
                      alt={item.title[locale]}
                      width={1200}
                      height={800}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full h-56 object-contain"
                    />
                  </div>
                )}
                <div className="flex-1 flex flex-col justify-center items-center text-center">
                  {item.title[locale] && (
                    <p className="text-xl md:text-2xl font-bold text-gray-300 mb-3 leading-relaxed">
                      {item.title[locale]}
                    </p>
                  )}
                  {item.description?.[locale] && (
                    <p className="text-white text-sm md:text-base leading-relaxed">{item.description[locale]}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ปุ่มเลื่อนขวา */}
        <button
          onClick={nextCard}
          className="absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-br from-gold via-yellow-500 to-yellow-600 hover:from-yellow-400 hover:via-gold hover:to-yellow-500 text-black rounded-full p-3 md:p-4 shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-gold/50 border-2 border-yellow-300 group"
          aria-label="Next"
        >
          <svg
            className="w-6 h-6 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Indicators */}
      <div className="flex gap-2 mt-10 z-10">
        {cardItems.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`transition-all duration-300 rounded-full ${
              currentIndex === index
                ? "w-8 h-3 bg-gradient-to-r from-yellow-400 via-gold to-yellow-400 shadow-lg shadow-gold/50"
                : "w-3 h-3 bg-gray-600 hover:bg-gray-500"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <style jsx>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
