import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  as?: "p" | "span";
  className?: string;
};

export default function Eyebrow({ children, as: Tag = "p", className = "" }: EyebrowProps) {
  return (
    <Tag
      className={`text-sm leading-normal tracking-[0.02em] [:lang(en)_&]:text-[13px] [:lang(en)_&]:tracking-[0.22em] [:lang(en)_&]:uppercase text-lux-gold ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
