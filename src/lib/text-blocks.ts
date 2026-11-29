/** ข้อความหลายบรรทัดจากหลังบ้าน → ย่อหน้า/รายการ (ไม่ทิ้งบรรทัดใด เรียงตามเดิม) */
export type TextBlock = { type: "p"; text: string } | { type: "list"; items: string[] };

const BULLET = /^[-•]\s*/;

/**
 * บรรทัดที่ขึ้นต้นด้วย "- " หรือ "•" ติดกันรวมเป็นรายการเดียว บรรทัดอื่นเป็นย่อหน้า, ตัดช่องว่างหัวท้าย, ข้ามบรรทัดว่าง
 * allList: ถือทุกบรรทัดเป็นรายการ (ส่วนที่หลังบ้านพิมพ์ทีละข้อโดยไม่มี "-")
 */
export function textBlocks(text: string | undefined, { allList = false } = {}): TextBlock[] {
  const out: TextBlock[] = [];
  for (const raw of (text ?? "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const isItem = allList || /^[-•](\s|$)/.test(line) || /^•/.test(line);
    if (isItem) {
      const item = line.replace(BULLET, "").trim();
      if (!item) continue;
      const last = out[out.length - 1];
      if (last?.type === "list") last.items.push(item);
      else out.push({ type: "list", items: [item] });
    } else {
      out.push({ type: "p", text: line });
    }
  }
  return out;
}
