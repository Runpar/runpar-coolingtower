/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useRef, useState } from "react";
import { Cookie } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import { clearAnalyticsIds } from "@/lib/analytics-ids";
import { CONSENT_CHANGE_EVENT, CONSENT_STORAGE_KEY, readConsent, type ConsentPreferences } from "@/lib/consent";

type Preferences = ConsentPreferences;
type PreferenceKey = keyof Preferences;

const KEYS: PreferenceKey[] = ["necessary", "functional", "analytics", "marketing"];

const FOCUSABLE = 'button, [href], input, [tabindex]:not([tabindex="-1"])';

export default function CookieConsent({ locale }: { locale: Locale }) {
  const [showBar, setShowBar] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  });
  const barRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const focusAfterCloseRef = useRef(false);

  /**
   * บันทึกการยินยอม แล้วแจ้ง GoogleAnalytics (โหลดสคริปต์ทันทีเมื่อยินยอม)
   * ไม่ยินยอมคุกกี้วิเคราะห์ → ลบรหัสผู้เข้าชม/รอบการเข้าชมที่เคยเก็บไว้
   * สถิติการเปิดหน้าส่งโดย PageViewTracker ครั้งเดียวต่อหน้า — ที่นี่ไม่ส่งซ้ำ
   */
  const saveConsent = (prefs: Preferences) => {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ preferences: prefs, timestamp: new Date().toISOString() }),
    );
    document.cookie = `cookieConsent=${JSON.stringify(prefs)}; max-age=31536000; path=/`;
    if (!prefs.analytics) clearAnalyticsIds(localStorage);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  };

  const messages = {
    th: {
      cookieConsent: "การยินยอมคุกกี้",
      barText: "เว็บไซต์นี้ใช้คุกกี้เพื่อให้ทำงานได้ดีและปรับปรุงประสบการณ์การใช้งานของคุณ",
      settings: "ตั้งค่า",
      necessaryOnly: "เฉพาะที่จำเป็น",
      reopen: "คุกกี้",
      reopenLabel: "ตั้งค่าคุกกี้",
      close: "ปิด",
      description:
        "เว็บไซต์ของเราใช้คุกกี้เพื่อให้ทำงานได้อย่างมีประสิทธิภาพ คุกกี้ช่วยจัดเก็บการตั้งค่า ปรับปรุงประสบการณ์การใช้งาน และนำเสนอเนื้อหาหรือโฆษณาที่ตรงกับความสนใจของคุณ",
      descriptionFull:
        "คุกกี้ที่จำเป็นจะถูกใช้งานเสมอเพื่อให้ระบบทำงานปกติ และไม่เก็บข้อมูลส่วนตัว คุกกี้เพื่อการวิเคราะห์หรือการตลาดจะถูกใช้งานก็ต่อเมื่อคุณยินยอม",
      necessary: "คุกกี้ที่จำเป็น",
      necessaryDesc: "คุกกี้เหล่านี้มีความจำเป็นต่อการทำงานของเว็บไซต์และไม่สามารถปิดได้ในระบบของเรา",
      functional: "คุกกี้เพื่อการใช้งาน",
      functionalDesc: "คุกกี้เหล่านี้ช่วยให้เว็บไซต์ปรับแต่งและทำงานได้ดีขึ้น",
      analytics: "คุกกี้เพื่อการวิเคราะห์",
      analyticsDesc: "คุกกี้เหล่านี้ช่วยให้เราเข้าใจการใช้งานเว็บไซต์ของคุณ",
      marketing: "คุกกี้เพื่อการตลาด",
      marketingDesc: "คุกกี้เหล่านี้อาจถูกตั้งค่าโดยพันธมิตรโฆษณาของเราเพื่อแสดงโฆษณาที่เกี่ยวข้อง",
      acceptNecessary: "ยอมรับเฉพาะคุกกี้จำเป็น",
      acceptAll: "ยอมรับทั้งหมด",
      savePreferences: "บันทึกการตั้งค่า",
      alwaysActive: "เปิดใช้งานเสมอ",
    },
    en: {
      cookieConsent: "Cookie Consent",
      barText: "This site uses cookies to work well and improve your experience.",
      settings: "Settings",
      necessaryOnly: "Necessary only",
      reopen: "Cookies",
      reopenLabel: "Cookie settings",
      close: "Close",
      description:
        "Our website uses cookies to work efficiently. Cookies help store settings, improve your experience, and deliver content or ads relevant to your interests.",
      descriptionFull:
        "Necessary cookies are always enabled to ensure proper functionality and do not store personal information. Analytics or marketing cookies will only be used with your consent.",
      necessary: "Necessary Cookies",
      necessaryDesc: "These cookies are essential for the website to function and cannot be disabled.",
      functional: "Functional Cookies",
      functionalDesc: "These cookies enable enhanced functionality and personalization.",
      analytics: "Analytics Cookies",
      analyticsDesc: "These cookies help us understand how visitors use our website.",
      marketing: "Marketing Cookies",
      marketingDesc: "These cookies may be set by our advertising partners to show relevant ads.",
      acceptNecessary: "Accept necessary cookies",
      acceptAll: "Accept all",
      savePreferences: "Save Preferences",
      alwaysActive: "Always Active",
    },
  };

  const msg = messages[locale];

  // ✅ โหลดครั้งแรก
  useEffect(() => {
    setMounted(true);
    const savedPrefs = readConsent();
    if (savedPrefs) {
      setPreferences(savedPrefs);
      setMinimized(true);
    } else {
      setTimeout(() => setShowBar(true), 500);
    }
  }, []);

  const acceptNecessary = () => {
    const prefs = { necessary: true, functional: false, analytics: false, marketing: false };
    setPreferences(prefs);
    saveConsent(prefs);
    closeAll();
  };

  const acceptAll = () => {
    const prefs = { necessary: true, functional: true, analytics: true, marketing: true };
    setPreferences(prefs);
    saveConsent(prefs);
    closeAll();
  };

  const savePreferencesHandler = () => {
    saveConsent(preferences);
    closeAll();
  };

  const togglePreference = (key: PreferenceKey) => {
    if (key === "necessary") return;
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const closeAll = () => {
    focusAfterCloseRef.current = showSettings;
    setShowBar(false);
    setShowSettings(false);
    setMinimized(true);
  };

  const openSettings = () => {
    setShowSettings(true);
  };

  const closeSettings = () => {
    focusAfterCloseRef.current = true;
    setShowSettings(false);
  };

  // ✅ หลังปิดหน้าต่างตั้งค่า (render เสร็จแล้ว) → โฟกัสไปที่ปุ่มที่มองเห็น: ปุ่มคุกกี้มุมซ้ายล่าง หรือปุ่ม "ตั้งค่า" บนแถบ
  useEffect(() => {
    if (showSettings || !focusAfterCloseRef.current) return;
    focusAfterCloseRef.current = false;
    const target = showBar
      ? barRef.current?.querySelector<HTMLElement>("[data-cookie-settings]")
      : document.querySelector<HTMLElement>("[data-cookie-reopen]");
    target?.focus();
  }, [showSettings, showBar, minimized]);

  // ✅ แถบเปิดอยู่ → บอก CSS (เลื่อนปุ่มแชทขึ้น) พร้อมวัดความสูงแถบ
  useEffect(() => {
    if (!showBar) return;
    const root = document.documentElement;
    const bar = barRef.current;
    root.dataset.cookieBar = "open";
    const sync = () => {
      if (bar) root.style.setProperty("--cookie-bar-h", `${bar.offsetHeight}px`);
    };
    sync();
    const observer = bar && typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    if (bar) observer?.observe(bar);
    return () => {
      observer?.disconnect();
      delete root.dataset.cookieBar;
      root.style.removeProperty("--cookie-bar-h");
    };
  }, [showBar]);

  // ✅ หน้าต่างตั้งค่า: โฟกัสเข้า, Esc ปิด, Tab วนอยู่ในหน้าต่าง
  useEffect(() => {
    if (!showSettings) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSettings();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showSettings]);

  if (!mounted) return null;

  return (
    <>
      {showBar && (
        <div
          ref={barRef}
          role="region"
          aria-label={msg.cookieConsent}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-lux-line bg-lux-panel"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-4">
            <p className="text-base leading-snug text-lux-soft">{msg.barText}</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 lg:shrink-0">
              <Button variant="text" onClick={openSettings} aria-haspopup="dialog" data-cookie-settings>
                {msg.settings}
              </Button>
              <Button variant="line" onClick={acceptNecessary}>
                {msg.necessaryOnly}
              </Button>
              <Button variant="solid" onClick={acceptAll}>
                {msg.acceptAll}
              </Button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div
          className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSettings();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-dialog-title"
            className="flex max-h-[90vh] w-full flex-col border border-lux-line bg-lux-panel sm:max-w-2xl"
          >
            <div className="border-b border-lux-line p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <h2 id="cookie-dialog-title" className="text-xl font-semibold text-lux-text">
                  {msg.cookieConsent}
                </h2>
                <button
                  type="button"
                  onClick={closeSettings}
                  className="-mr-2 -mt-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-lux-muted transition-colors duration-200 hover:text-lux-text"
                  aria-label={msg.close}
                >
                  <span aria-hidden="true" className="text-2xl leading-none">
                    ×
                  </span>
                </button>
              </div>
              <p className="mt-2 text-base leading-relaxed text-lux-soft">{msg.description}</p>
              <p className="mt-2 text-base leading-relaxed text-lux-muted">{msg.descriptionFull}</p>
            </div>

            <ul className="flex-1 overflow-y-auto px-5 sm:px-6">
              {KEYS.map((key) => (
                <li key={key} className="border-b border-lux-line py-4 last:border-b-0">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-base font-semibold text-lux-text">{msg[key]}</h3>
                    {key === "necessary" ? (
                      <span className="text-sm text-lux-gold">{msg.alwaysActive}</span>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={preferences[key]}
                        aria-label={msg[key]}
                        onClick={() => togglePreference(key)}
                        className="-my-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center"
                      >
                        <span
                          className={`relative block h-6 w-11 border transition-colors duration-200 ${
                            preferences[key] ? "border-lux-gold bg-lux-gold" : "border-lux-line bg-transparent"
                          }`}
                        >
                          <span
                            className={`absolute left-0.5 top-0.5 block h-4.5 w-4.5 transition-transform duration-200 ${
                              preferences[key] ? "translate-x-5 bg-black" : "bg-lux-muted"
                            }`}
                          />
                        </span>
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-base leading-relaxed text-lux-muted">{msg[`${key}Desc` as const]}</p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2 border-t border-lux-line p-5 sm:flex-row sm:justify-end sm:gap-3 sm:p-6">
              <Button variant="text" onClick={savePreferencesHandler}>
                {msg.savePreferences}
              </Button>
              <Button variant="line" onClick={acceptNecessary}>
                {msg.acceptNecessary}
              </Button>
              <Button variant="solid" onClick={acceptAll}>
                {msg.acceptAll}
              </Button>
            </div>
          </div>
        </div>
      )}

      {minimized && !showBar && !showSettings && (
        <button
          type="button"
          onClick={openSettings}
          aria-label={msg.reopenLabel}
          data-cookie-reopen
          className="fixed bottom-4 left-4 z-40 inline-flex min-h-11 cursor-pointer items-center gap-2 border border-lux-line bg-black px-3 text-sm text-lux-soft transition-colors duration-200 hover:border-lux-gold hover:text-lux-gold sm:bottom-6 sm:left-6"
        >
          <Cookie className="h-4 w-4" aria-hidden="true" />
          {msg.reopen}
        </button>
      )}
    </>
  );
}
