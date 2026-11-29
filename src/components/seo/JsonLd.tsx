import { serializeJsonLd } from "@/lib/json-ld";

/**
 * ใส่ structured data (JSON-LD) ในหน้า — ใช้คู่กับ builder ใน src/lib/structured-data.ts
 * ข้อความถูก escape ด้วย serializeJsonLd กันข้อความจาก API ที่มี </script> ปิดแท็กก่อนเวลา
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
