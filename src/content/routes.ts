/** path ของหน้าคงที่ (ไม่รวม locale) */
export const STATIC_PATHS = ["", "/about", "/services", "/blog", "/contact"] as const;
export type StaticPath = (typeof STATIC_PATHS)[number];
