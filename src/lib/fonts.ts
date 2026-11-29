import { IBM_Plex_Sans_Thai } from "next/font/google";

// ฟอนต์หลักของทั้งเว็บ (ใช้ผ่าน CSS variable --font-site)
// สลับกลับเป็น Prompt: แก้ที่ไฟล์นี้ไฟล์เดียว
//   1) import { Prompt } from "next/font/google";
//   2) export const siteFont = Prompt({ variable: "--font-site", subsets: ["latin", "thai"], weight: ["400", "500", "700"], display: "swap" });
export const siteFont = IBM_Plex_Sans_Thai({
  variable: "--font-site",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});
