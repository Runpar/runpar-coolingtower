export const locales = ["th", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "th";

/** label ที่ใช้กับตัวเลือกภาษา */
export const languageNames: Record<Locale, string> = {
  th: "ไทย",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** แปลงค่า locale จาก params เป็น Locale (ค่าที่ไม่รู้จักใช้ defaultLocale — layout ตรวจและ 404 ไว้แล้ว) */
export function asLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}
