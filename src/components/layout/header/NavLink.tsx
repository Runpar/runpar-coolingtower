"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActivePath } from "@/lib/nav";

type NavLinkProps = {
  href: string;
  /** path ไม่รวม locale ใช้เทียบกับหน้าปัจจุบัน เช่น "" (หน้าแรก), "/blog" */
  match: string;
  className?: string;
  activeClassName?: string;
  onClick?: () => void;
  children: ReactNode;
};

/** ลิงก์เมนู: หน้าปัจจุบันมี aria-current="page" และเส้นทองใต้ตัวอักษร */
export default function NavLink({
  href,
  match,
  className = "",
  activeClassName = "",
  onClick,
  children,
}: NavLinkProps) {
  const active = isActivePath(usePathname(), match);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? activeClassName : ""}`.trim()}
    >
      {children}
    </Link>
  );
}
