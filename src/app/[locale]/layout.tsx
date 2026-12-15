import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "@/styles/globals.css";
import { env } from "@/lib/env";
import { siteFont } from "@/lib/fonts";
import { isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import Header from "@/components/layout/Header";
import { getServicesWithPages } from "@/lib/api";
import Footer from "@/components/layout/Footer";
import Chat from "@/components/layout/Chat";
import FeedbackButton from "@/components/layout/FeedbackButton";
import VisitorCounter from "@/components/layout/VisitorCounter";
import CookieConsent from "@/components/layout/CookieConsent";
import PageViewTracker from "@/components/layout/PageViewTracker";
import GoogleAnalytics from "@/components/layout/GoogleAnalytics";
import JsonLd from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/lib/structured-data";

// root layout ของทั้งเว็บ — อยู่ใต้ [locale] เพื่อให้ <html lang> ตรงกับภาษาของหน้า
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
// locale อื่นนอกจาก th/en → 404
// หมายเหตุ: 404 ทุกกรณีแสดงด้วย src/app/global-not-found.tsx (Next 16 ไม่ render [locale]/not-found ใน root layout แบบ dynamic segment ได้)
export const dynamicParams = false;

// ค่าพื้นฐาน — title/description/canonical/OG ของแต่ละหน้ามาจาก buildMetadata ใน page
export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  icons: { icon: site.logo },
  verification: {
    google: "lOGrx99Tvns0dWSvb0AgGT2m_1DR-EEY7qjMflZJ_Lg",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  // เมนูบริการจากหน้า "สินค้าและบริการ" ในหลังบ้าน (เฉพาะบริการที่มีหน้าจริง)
  // API ล่ม → เมนูเหลือ "บริการทั้งหมด" แทนที่จะทำให้ทุกหน้า error
  const serviceMenu = await getServicesWithPages()
    .then((services) => services.map(({ slug, title }) => ({ slug, title })))
    .catch(() => []);

  return (
    <html lang={locale}>
      <body className={`${siteFont.variable} antialiased`}>
        <JsonLd data={localBusinessSchema(locale)} />
        <div className={`${siteFont.className}`}>
          {/* Header เป็น sticky (อยู่ใน flow) จึงไม่ต้องเว้น padding บนให้ main */}
          <Header locale={locale} services={serviceMenu} />
          <main className="min-h-screen bg-black">{children}</main>
          <FeedbackButton locale={locale} />
          <VisitorCounter />

          <CookieConsent locale={locale} />
          {/* สถิติ: dashboard หลังบ้าน (ทุกหน้า, ระบุตัวตนเฉพาะเมื่อยินยอม) + Google Analytics (เฉพาะเมื่อยินยอม) */}
          <PageViewTracker />
          <GoogleAnalytics />
          <Footer locale={locale} services={serviceMenu} />
          <Chat locale={locale} />
        </div>
      </body>
    </html>
  );
}
