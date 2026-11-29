import type { ReactNode } from "react";

type GoldHeadingProps = {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** หัวข้อทองไล่สี (ทอง → เหลือง → ทอง) พร้อมเส้นทองสั้นใต้หัวข้อ */
export default function GoldHeading({ as: Tag = "h2", children, align = "center", className = "" }: GoldHeadingProps) {
  const center = align === "center";
  const size = Tag === "h1" ? "text-3xl md:text-4xl leading-normal" : "text-3xl md:text-4xl leading-relaxed";
  return (
    <div className={center ? "text-center" : "text-left"}>
      {/* สีไล่จาก bg-clip-text ระบายเฉพาะในกล่องของ heading — pt เผื่อวรรณยุกต์/สระบนภาษาไทยที่ลอยเหนือบรรทัด ไม่ให้หาย */}
      <Tag
        className={`${size} pt-[0.2em] pb-[0.05em] font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-400 to-gold ${className}`.trim()}
      >
        {children}
      </Tag>
      <span
        aria-hidden="true"
        className={`block h-1 w-24 rounded-full mt-3 ${
          center
            ? "mx-auto bg-gradient-to-r from-transparent via-gold to-transparent"
            : "bg-gradient-to-r from-gold to-transparent"
        }`}
      />
    </div>
  );
}
