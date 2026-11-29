"use client";

import Image, { type ImageProps } from "next/image";
import { cloudinaryLoader } from "@/lib/image-loader";

/**
 * next/image สำหรับรูปจากระบบหลังบ้าน (Cloudinary) — ย่อขนาด/แปลงฟอร์แมตผ่าน Cloudinary
 * ไม่ใช้โควตา Image Optimization ของ Vercel
 * รูปใน public/ ให้ใช้ next/image ตามปกติ
 */
export default function CloudinaryImage(props: Omit<ImageProps, "loader">) {
  return <Image {...props} loader={cloudinaryLoader} />;
}
