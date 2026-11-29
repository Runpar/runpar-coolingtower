/**
 * แปลงข้อมูล JSON-LD เป็นข้อความสำหรับใส่ใน <script type="application/ld+json">
 * escape อักขระที่อาจปิดแท็ก script ก่อนเวลา (เช่น ข้อความจาก API ที่มี "</script>")
 * ผลลัพธ์ยังเป็น JSON ที่ถูกต้อง (JSON.parse ได้ค่าเดิม)
 */
const UNSAFE = /[<>&\u2028\u2029]/g;

export function serializeJsonLd(data: object | object[]): string {
  return JSON.stringify(data).replace(UNSAFE, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
