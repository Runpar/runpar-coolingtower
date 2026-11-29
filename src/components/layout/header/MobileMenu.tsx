"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import type { NavItem } from "@/lib/nav";
import { localizedPath } from "@/lib/seo";
import NavLink from "./NavLink";
import LanguageSwitch from "./LanguageSwitch";

const TEXT = {
  th: { open: "เปิดเมนู", close: "ปิดเมนู", call: "โทร" },
  en: { open: "Open menu", close: "Close menu", call: "Call" },
};

type MobileMenuProps = {
  locale: Locale;
  items: NavItem[];
  contact: NavItem;
  phone: string;
  phoneHref: string;
};

/** เมนูมือถือ (< lg): แผงเต็มจอ render ไว้ตลอดแล้วซ่อนด้วย CSS เพื่อให้ลิงก์อยู่ใน HTML */
export default function MobileMenu({ locale, items, contact, phone, phoneHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const t = TEXT[locale];
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // เปลี่ยนหน้าแล้วปิดแผง (ปรับ state ระหว่าง render ตามแนวทางของ React)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // เปิด: ล็อกการเลื่อน, ยกชั้นแถบเมนูเหนือปุ่มแชท/คุกกี้ (ผ่าน data-mobile-menu), ย้ายโฟกัสเข้าแผง, กัก Tab ไว้ในแผง
  // ปิด: คืนโฟกัสให้ปุ่ม ☰
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) openButtonRef.current?.focus();
      wasOpenRef.current = false;
      return;
    }
    wasOpenRef.current = true;
    const root = document.documentElement;
    root.dataset.mobileMenu = "open";
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const visible = Array.from(focusable ?? []).filter((el) => el.offsetParent !== null);
      const first = visible[0];
      const last = visible[visible.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (!panelRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    // ขยายถึง lg แล้วแผงมือถือถูกซ่อน → ปิดและปลดล็อกการเลื่อน
    const media = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onBreakpoint);
      document.body.style.overflow = previous;
      delete root.dataset.mobileMenu;
    };
  }, [open]);

  const close = () => setOpen(false);
  const itemClass = "flex min-h-14 flex-1 items-center py-3 text-lg text-lux-soft hover:text-lux-text";
  const activeClass = "!text-lux-gold";

  return (
    <div className="lg:hidden">
      <button
        ref={openButtonRef}
        type="button"
        aria-label={t.open}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        data-mobile-menu-open
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-lux-text hover:text-lux-gold"
      >
        <Menu size={24} aria-hidden="true" />
      </button>

      <div
        ref={panelRef}
        id="mobile-menu-panel"
        data-mobile-menu-panel
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? (locale === "th" ? "เมนู" : "Menu") : undefined}
        className={`${open ? "flex" : "hidden"} fixed inset-0 z-10 flex-col bg-black`}
      >
        <div className="flex h-14 shrink-0 items-center justify-end border-b border-lux-line px-4">
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={t.close}
            data-mobile-menu-close
            onClick={close}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-lux-text hover:text-lux-gold"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4" aria-label={locale === "th" ? "เมนูมือถือ" : "Mobile menu"}>
          <ul>
            {items.map((item) => (
              <li key={item.key} className="border-b border-lux-line">
                <div className="flex items-center">
                  <NavLink
                    href={localizedPath(locale, item.path)}
                    match={item.path}
                    onClick={close}
                    className={itemClass}
                    activeClassName={activeClass}
                  >
                    {item.label[locale]}
                  </NavLink>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 flex-col gap-3 border-t border-lux-line px-4 py-4">
          <Button href={phoneHref} variant="solid" onClick={close}>
            {t.call} {phone}
          </Button>
          <Button href={localizedPath(locale, contact.path)} variant="line" onClick={close}>
            {contact.label[locale]}
          </Button>
          <LanguageSwitch locale={locale} className="justify-center" />
        </div>
      </div>
    </div>
  );
}
