"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy, Globe, Mail, MessageCircle, Phone, X } from "lucide-react";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import { site } from "@/lib/site";
import { contactPhones, lineHref, phoneText, telHref } from "@/lib/company-contact";
import type { Locale } from "@/lib/i18n";

const TEXT = {
  th: {
    title: "ติดต่อ Runpar",
    open: "เปิดช่องทางติดต่อ",
    close: "ปิดช่องทางติดต่อ",
    chat: "แชท",
    call: "โทร",
    email: "อีเมล",
    visit: "เปิดเว็บ",
    copy: "คัดลอก",
    copied: "คัดลอกแล้ว",
    phone: "โทรศัพท์",
  },
  en: {
    title: "Contact Runpar",
    open: "Open contact options",
    close: "Close contact options",
    chat: "Chat",
    call: "Call",
    email: "Email",
    visit: "Visit",
    copy: "Copy",
    copied: "Copied",
    phone: "Phone",
  },
} as const;

const ROW = "flex items-center justify-between gap-3 border-t border-lux-line first:border-t-0";
const ACTION = "inline-flex min-h-11 items-center px-3 text-base font-semibold text-lux-gold hover:text-lux-text";
const COPY_BTN = "inline-flex size-11 shrink-0 items-center justify-center text-lux-muted hover:text-lux-gold";

export default function Chat({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
      setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(null), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = (text: string, key: string) => {
    void navigator.clipboard?.writeText(text);
    setCopied(key);
  };

  const copyButton = (value: string, id: string) => (
    <button type="button" onClick={() => copy(value, id)} className={COPY_BTN} aria-label={`${t.copy} ${value}`}>
      {copied === id ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
    </button>
  );

  return (
    <div ref={rootRef} className="chat-fab fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="max-h-[calc(100dvh-var(--cookie-bar-h,0px)-10rem)] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto border border-lux-line bg-lux-panel"
        >
          <div className="border-b border-lux-line px-4 py-3">
            <Eyebrow>{t.title}</Eyebrow>
          </div>
          <div className="px-4 text-base text-lux-text">
            {site.line && (
              <div className={ROW}>
                <span className="flex min-w-0 items-center gap-2">
                  <Image src="/image/icons/LINE_logo.png" alt="" width={20} height={20} className="rounded" />
                  <span className="break-all">{site.line}</span>
                </span>
                <span className="flex shrink-0 items-center">
                  <a href={lineHref(site.line)} target="_blank" rel="noopener noreferrer" className={ACTION}>
                    {t.chat}
                  </a>
                  {copyButton(site.line, "line")}
                </span>
              </div>
            )}
            {contactPhones().map((phone, i) => (
              <div key={phone.number} className={ROW}>
                <span className="flex min-w-0 items-center gap-2">
                  <Phone className="size-4 shrink-0 text-lux-soft" aria-hidden="true" />
                  <span>{phoneText(phone, locale)}</span>
                </span>
                <span className="flex shrink-0 items-center">
                  <a href={telHref(phone.number)} className={ACTION}>
                    {t.call}
                  </a>
                  {copyButton(phone.number, `phone${i}`)}
                </span>
              </div>
            ))}
            <div className={ROW}>
              <span className="flex min-w-0 items-center gap-2">
                <Mail className="size-4 shrink-0 text-lux-soft" aria-hidden="true" />
                <span className="break-all">{site.email}</span>
              </span>
              <span className="flex shrink-0 items-center">
                <a href={`mailto:${site.email}`} className={ACTION}>
                  {t.email}
                </a>
                {copyButton(site.email, "email")}
              </span>
            </div>
            <div className={ROW}>
              <span className="flex min-w-0 items-center gap-2">
                <Globe className="size-4 shrink-0 text-lux-soft" aria-hidden="true" />
                <span className="break-all">{site.website.replace(/^https?:\/\//, "")}</span>
              </span>
              <span className="flex shrink-0 items-center">
                <a href={`https://${site.website}`} target="_blank" rel="noopener noreferrer" className={ACTION}>
                  {t.visit}
                </a>
                {copyButton(site.website, "web")}
              </span>
            </div>
          </div>
          <p className="sr-only" role="status">
            {copied ? t.copied : ""}
          </p>
        </div>
      )}
      <button
        ref={toggleRef}
        type="button"
        data-chat-toggle
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t.close : t.open}
        className="flex size-14 items-center justify-center rounded-full border border-lux-gold bg-black text-lux-gold transition-colors hover:bg-lux-gold/15"
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageCircle className="size-6" aria-hidden="true" />}
      </button>
    </div>
  );
}
