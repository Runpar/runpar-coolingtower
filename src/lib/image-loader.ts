import type { ImageLoaderProps } from "next/image";

/**
 * loader ของ next/image สำหรับรูปจาก Cloudinary: ให้ Cloudinary ย่อขนาดตามความกว้างที่ใช้จริง
 * และส่งเป็น WebP/AVIF อัตโนมัติ (f_auto) — URL ที่ไม่ใช่ Cloudinary ส่งกลับตามเดิม
 */
export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  const marker = "/image/upload/";
  if (!src.startsWith("https://res.cloudinary.com/") || !src.includes(marker)) return src;
  return src.replace(marker, `${marker}f_auto,q_${quality ?? "auto"},w_${width},c_limit/`);
}
