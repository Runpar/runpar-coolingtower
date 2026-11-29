import type { ReactNode } from "react";
import { CircleCheck } from "lucide-react";

/** รายการวงกลมทองพร้อมเครื่องหมายถูก (สไตล์เดียวกับหน้าแรก) */
export default function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-3.5 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-lg leading-relaxed text-gray-100">
          <CircleCheck aria-hidden="true" className="mt-1 size-6 shrink-0 fill-light-gold text-black" />
          <div className="min-w-0 flex-1">{item}</div>
        </li>
      ))}
    </ul>
  );
}
