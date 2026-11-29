import type { NextConfig } from "next";
// import เพื่อ validate env ตั้งแต่ตอน build
import "./src/lib/env";
import { defaultLocale } from "./src/lib/i18n";

const nextConfig: NextConfig = {
  experimental: {
    // ใช้ src/app/global-not-found.tsx กับ path ที่ไม่มี locale
    globalNotFound: true,
  },
  async redirects() {
    return [
      // หน้าแรก / → /th แบบถาวร (308 — Google ถือเท่ากับ 301)
      { source: "/", destination: `/${defaultLocale}`, permanent: true },
      // บทความย้ายจาก /article ไป /blog (เนื้อหามาจากแท็บ Blog ในหลังบ้าน) — slug เดิม
      { source: "/:locale(th|en)/article", destination: "/:locale/blog", permanent: true },
      { source: "/:locale(th|en)/article/:slug", destination: "/:locale/blog/:slug", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
