"use client";

import { Phone, Mail, MapPin, Globe, MessageSquare } from "lucide-react";

export default function HomeContact({ locale, homeContactData }) {
  const bullets = homeContactData?.data?.bulletsItems || [];
  if (!bullets.length) return null;

  const mainTitle = bullets[0].title[locale];
  const mainDescription = bullets[0].description[locale];
  const contactItems = bullets.slice(1);

  // ฟังก์ชันเลือกไอคอน
  const getIcon = (title) => {
    const t = title.toLowerCase();
    if (t.includes("โทรศัพท์") || t.includes("tel")) return <Phone />;
    if (t.includes("อีเมล") || t.includes("email")) return <Mail />;
    if (t.includes("เว็บไซต์") || t.includes("website")) return <Globe />;
    if (t.includes("line") || t.includes("ไลน์")) return <MessageSquare />;
    return null;
  };

  // สร้าง href ตามประเภท
  const getHref = (title, description) => {
    const t = title.toLowerCase();
    if (t.includes("โทรศัพท์") || t.includes("tel")) return `tel:${description.replace(/[^0-9+]/g, "")}`;
    if (t.includes("อีเมล") || t.includes("email")) return `mailto:${description}`;
    if (t.includes("เว็บไซต์") || t.includes("website"))
      return description.startsWith("http") ? description : `https://${description}`;
    if (t.includes("line") || t.includes("ไลน์")) return `https://line.me/R/ti/p/~${description}`;
    return null; // ไม่ใช่ช่องทางติดต่อ (เช่น ชื่อบริษัท) → แสดงเป็นข้อความ ไม่ทำเป็นลิงก์ "#"
  };

  // ดึงเฉพาะที่อยู่สำหรับแสดงด้านซ้าย
  const addressItem = contactItems.find((item) =>
    ["บริษัท", "address", "ที่อยู่"].some((k) => item.title[locale].toLowerCase().includes(k)),
  );

  // ดึงข้อมูลอื่น ๆ สำหรับด้านขวา
  const rightItems = contactItems.filter(
    (item) => !["บริษัท", "address", "ที่อยู่"].some((k) => item.title[locale].toLowerCase().includes(k)),
  );

  return (
    <section className="home-contact px-6 py-20 md:px-24 bg-gradient-to-b from-black via-dark-gold/10 to-black font-sarabun">
      <div className="flex flex-col items-center justify-center text-center mb-15">
        {/* Title */}
        {mainTitle && (
          <h2 className="text-3xl md:text-5xl font-bold leading-relaxed mb-4 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold">
            {mainTitle}
          </h2>
        )}

        {/* Description */}
        {mainDescription && (
          <p className="text-xl md:text-2xl text-gray-300 font-semibold mb-8 max-w-3xl">{mainDescription}</p>
        )}
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Left: Address + Map */}
        <div className="flex flex-col gap-6">
          {addressItem && (
            <a
              href="https://maps.app.goo.gl/s45XL5Jy3gwNJZRE9"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-gray-900/70 to-gray-800/50 border border-gold/40 rounded-2xl p-6 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] transition-all duration-300 flex items-start gap-4"
            >
              <MapPin className="text-gold w-7 h-7 mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold text-lg md:text-xl text-light-gold mb-2  ">{addressItem.title[locale]}</p>
                <span className="text-white/90 text-base md:text-lg hover:text-light-gold ">
                  {addressItem.description[locale]}
                </span>
              </div>
            </a>
          )}

          <div className="rounded-2xl overflow-hidden shadow-lg border border-gold">
            <iframe
              title="Runpar Co., Ltd. Map"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3877.983287168076!2d100.59553607410936!3d13.597832986778167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDM1JzUyLjIiTiAxMDDCsDM1JzUzLjIiRQ!5e0!3m2!1sth!2sth!4v1763047699658!5m2!1sth!2sth"
              width="100%"
              height="100%"
              style={{ minHeight: "450px", border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            ></iframe>
          </div>
        </div>

        {/* Right: Other Contact Items */}
        <ul className="flex flex-col gap-6">
          {rightItems.map((item, index) => {
            const title = item.title[locale];
            const description = item.description[locale];
            const href = getHref(title, description);
            const target =
              title.toLowerCase().includes("line") || title.toLowerCase().includes("website") ? "_blank" : "_self";

            return (
              <li
                key={index}
                className="group relative bg-gradient-to-br from-gray-900/70 to-gray-800/50 border border-gold/40 rounded-2xl p-6 shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] transition-all duration-300 backdrop-blur-sm flex items-start gap-4"
              >
                {/* Icon */}
                <div className="text-gold w-7 h-7 mt-1 group-hover:scale-110 transition-transform flex-shrink-0">
                  {getIcon(title)}
                </div>

                {/* Content */}
                <div>
                  {title && <p className="font-semibold text-lg md:text-xl text-light-gold mb-2">{title}</p>}
                  {description && !href && (
                    <p className="text-gray-300 text-base md:text-lg break-words flex items-center gap-2">
                      <span>{description}</span>
                    </p>
                  )}
                  {description && href && (
                    <a
                      href={href}
                      target={target}
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-light-gold transition-colors text-base md:text-lg break-words flex items-center gap-2"
                    >
                      <span>{description}</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
