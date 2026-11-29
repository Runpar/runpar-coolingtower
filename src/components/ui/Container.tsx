import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "nav" | "footer" | "section";
};

export default function Container({ children, className = "", as: Tag = "div" }: ContainerProps) {
  return <Tag className={`max-w-7xl mx-auto px-4 md:px-8 ${className}`.trim()}>{children}</Tag>;
}
