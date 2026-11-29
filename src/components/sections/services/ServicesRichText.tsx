import type { ReactNode } from "react";
import CheckList from "@/components/ui/CheckList";

const BULLET = /^[-•*]\s+/;

/**
 * ข้อความจากหลังบ้าน: บรรทัดขึ้นต้น "- " เป็นรายการ (CheckList) บรรทัดอื่นเป็นย่อหน้า
 * ไม่ตัดข้อความทิ้ง — ทุกบรรทัดถูกแสดง
 */
/** className ของย่อหน้า (ขนาด/สี) — ถ้าส่งมา ใช้แทนสีเริ่มต้น text-gray-300 ไม่ต่อท้ายจนสีชนกัน */
export default function ServicesRichText({ text, className = "text-gray-300" }: { text?: string; className?: string }) {
  if (!text) return null;
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      blocks.push(
        <p key={`p${blocks.length}`} className={`text-lg leading-relaxed mb-4 ${className}`.trim()}>
          {para.map((line, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>,
      );
    }
    para = [];
  };
  const flushList = () => {
    if (list.length) blocks.push(<CheckList key={`l${blocks.length}`} items={list} />);
    list = [];
  };

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (BULLET.test(line)) {
      flushPara();
      list.push(line.replace(BULLET, ""));
    } else if (!line) {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return <>{blocks}</>;
}
