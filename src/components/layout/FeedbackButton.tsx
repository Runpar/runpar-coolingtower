"use client";

import { useState, useEffect, useRef, useId } from "react";
import type { FormEvent } from "react";
import Script from "next/script";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";

type TurnstileApi = {
  render: (el: HTMLElement, options: { sitekey: string; callback: (token: string) => void }) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = "0x4AAAAAACAHwz9rJipBjoGb";

const TEXTS = {
  th: {
    button: "ข้อเสนอแนะ",
    title: "เราให้ความสำคัญกับความคิดเห็นของคุณ!",
    ratingDesc: ["ไม่พึงพอใจ", "พึงพอใจอย่างยิ่ง"],
    reason: "โปรดระบุเหตุผลในการให้คะแนนของคุณ",
    improvement: "อะไรคือสิ่งสำคัญที่สุดที่เราสามารถทำได้เพื่อปรับปรุงการเยี่ยมชมเว็บไซต์ของคุณ",
    submit: "ส่ง",
    close: "ปิด",
    thanks: "ขอบคุณสำหรับข้อเสนอแนะของคุณ!",
    privacy: "คำตอบของคุณจะถูกนำไปใช้โดยปฏิบัติตาม ",
    privacyHighlight: "นโยบายความเป็นส่วนตัว",
    privacyEnd: " ของเรา",
  },
  en: {
    button: "Feedback",
    title: "We value your opinion!",
    ratingDesc: ["Not satisfied", "Extremely satisfied"],
    reason: "Please specify the reason for your rating",
    improvement: "What is the most important thing we can do to improve your website experience",
    submit: "Submit",
    close: "Close",
    thanks: "Thank you for your feedback!",
    privacy: "Your responses will be used in accordance with our ",
    privacyHighlight: "Privacy Policy",
    privacyEnd: ".",
  },
};

const RATING_LABELS: Record<Locale, string[]> = {
  th: ["ไม่พอใจ", "ปรับปรุง", "พอใช้", "ดี", "ดีมาก"],
  en: ["Very Poor", "Poor", "Average", "Good", "Excellent"],
};

const FIELD =
  "block w-full resize-none border border-lux-line bg-black px-3 py-2.5 text-base text-lux-text transition-colors duration-200 focus:border-lux-gold focus:outline-none";
const LABEL = "mb-2 block text-base font-medium text-lux-text";
const FOCUSABLE = 'button, textarea, input, a[href], [tabindex]:not([tabindex="-1"])';

export default function FeedbackButton({ locale = "th" }: { locale?: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [reason, setReason] = useState("");
  const [improvement, setImprovement] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const tabRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const titleId = useId();
  const reasonId = useId();
  const improvementId = useId();

  const t = TEXTS[locale];

  useEffect(() => {
    if (isOpen && window.turnstile && turnstileRef.current) {
      window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => setTurnstileToken(token),
      });
    }
  }, [isOpen]);

  // Esc closes, Tab stays inside the dialog
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Focus into the dialog on open, back to the tab on close
  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.focus();
    } else if (wasOpen.current) {
      tabRef.current?.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating,
          reason,
          improvement,
          locale,
          token: turnstileToken,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setIsOpen(false);
          setRating(null);
          setReason("");
          setImprovement("");
        }, 2000);
      } else {
        alert("เกิดข้อผิดพลาดในการส่งอีเมล");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("ไม่สามารถส่งอีเมลได้");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setRating(null);
      setReason("");
      setImprovement("");
    }, 300);
  };

  return (
    <>
      {/* Turnstile Script */}
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="lazyOnload"
        onLoad={() => {
          if (turnstileRef.current && window.turnstile) {
            window.turnstile.render(turnstileRef.current, {
              sitekey: TURNSTILE_SITE_KEY,
              callback: (token) => setTurnstileToken(token),
            });
          }
        }}
      />

      <button
        ref={tabRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="fixed right-0 top-[30%] z-40 min-w-11 border border-r-0 border-lux-line bg-black px-3 py-4 text-sm font-medium tracking-wider text-lux-text transition-colors duration-200 [text-orientation:mixed] [writing-mode:vertical-rl] hover:border-lux-gold hover:text-lux-gold focus-visible:outline-2 focus-visible:outline-lux-gold"
      >
        {t.button}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/70 p-4"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="max-h-full w-full max-w-[480px] overflow-y-auto border border-lux-line bg-lux-panel p-5 text-lux-text focus:outline-none sm:p-8"
          >
            {submitted ? (
              <div className="py-5 text-center">
                <div className="mx-auto mb-5 flex size-14 items-center justify-center border border-lux-gold text-lux-gold">
                  <Check size={28} aria-hidden="true" />
                </div>
                <p id={titleId} role="status" className="mb-6 text-lg font-semibold text-lux-text">
                  {t.thanks}
                </p>
                <Button variant="line" onClick={handleClose}>
                  {t.close}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 id={titleId} className="mb-6 text-center text-xl font-semibold text-lux-text">
                  {t.title}
                </h2>

                <div className="my-6">
                  <div role="group" aria-label={t.title} className="mb-3 grid grid-cols-6 gap-1 sm:grid-cols-11">
                    {Array.from({ length: 11 }, (_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setRating(i)}
                        aria-pressed={rating === i}
                        className={`min-h-11 border text-[15px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-lux-gold ${
                          rating === i
                            ? "border-lux-gold text-lux-gold"
                            : "border-lux-line text-lux-text hover:border-lux-gold"
                        }`}
                      >
                        {i}
                      </button>
                    ))}
                  </div>

                  <div className="mb-2 flex justify-between gap-2 text-sm text-lux-soft">
                    <span>{t.ratingDesc[0]}</span>
                    <span className="text-right">{t.ratingDesc[1]}</span>
                  </div>

                  <div className="mt-3 flex justify-between text-sm text-lux-muted">
                    {RATING_LABELS[locale].map((label) => (
                      <span key={label} className="w-1/5 text-center font-medium">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="my-5">
                  <label htmlFor={reasonId} className={LABEL}>
                    {t.reason}
                  </label>
                  <textarea
                    id={reasonId}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={3}
                    className={FIELD}
                    required
                  />
                </div>

                <div className="my-5">
                  <label htmlFor={improvementId} className={LABEL}>
                    {t.improvement}
                  </label>
                  <textarea
                    id={improvementId}
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    rows={3}
                    className={FIELD}
                  />
                </div>

                <p className="my-5 text-center text-sm leading-normal text-lux-muted">
                  {t.privacy}
                  <span className="font-medium text-lux-gold">{t.privacyHighlight}</span>
                  {t.privacyEnd}
                </p>

                {/* Turnstile Widget */}
                <div className="my-4 flex justify-center">
                  <div ref={turnstileRef}></div>
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <Button variant="text" onClick={handleClose}>
                    {t.close}
                  </Button>
                  <Button variant="solid" type="submit">
                    {t.submit}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
