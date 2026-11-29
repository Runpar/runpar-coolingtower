import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/globals.css";
import { siteFont } from "@/lib/fonts";

// หน้า 404 ของทั้งเว็บ (Next 16 ใช้หน้านี้กับทุก 404 เพราะ root layout อยู่ใต้ [locale]) — แสดงสองภาษา ไม่มี <html> ครอบจึงต้องมีเอง
export const metadata: Metadata = {
  title: "404 | ไม่พบหน้าที่คุณต้องการ",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="th">
      <body className={`${siteFont.variable} ${siteFont.className} antialiased bg-black`}>
        <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center text-white">
          <p className="text-6xl font-extrabold text-gold">404</p>
          <h1 className="text-2xl font-bold">ไม่พบหน้าที่คุณต้องการ</h1>
          <p className="text-gray-300">Page not found</p>
          <div className="flex gap-4">
            <Link href="/th" className="px-6 py-2 rounded-lg bg-yellow-700 hover:bg-yellow-600 font-semibold">
              กลับหน้าแรก
            </Link>
            <Link href="/en" className="px-6 py-2 rounded-lg bg-yellow-900 hover:bg-yellow-800 font-semibold">
              Home (EN)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
