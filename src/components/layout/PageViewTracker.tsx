"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/api/analytics";
import { sessionId, visitorId } from "@/lib/analytics-ids";
import { hasAnalyticsConsent } from "@/lib/consent";

/** รอให้ <title> ของหน้าใหม่ถูกตั้งก่อนอ่าน (App Router เปลี่ยน title หลังเปลี่ยน path เล็กน้อย) */
const TITLE_DELAY_MS = 400;

const newId = () => crypto.randomUUID();

/** ส่งสถิติการเปิดหน้าไป dashboard หลังบ้าน ครั้งเดียวต่อการเปิดแต่ละหน้า (ไม่แสดงผลอะไร) */
export default function PageViewTracker() {
  const pathname = usePathname();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    // กันส่งซ้ำ path เดิม (เช่น effect รันสองรอบใน dev)
    if (lastTracked.current === pathname) return;
    lastTracked.current = pathname;

    const timer = window.setTimeout(() => {
      const consent = hasAnalyticsConsent();
      let ids: { visitorId?: string; sessionId?: string } = {};
      if (consent) {
        try {
          ids = { visitorId: visitorId(localStorage, newId), sessionId: sessionId(localStorage, Date.now(), newId) };
        } catch {
          // localStorage ใช้ไม่ได้ → ส่งแบบไม่มีรหัส (หลังบ้านสร้างให้)
        }
      }
      void trackPageView({
        path: window.location.pathname,
        fullUrl: window.location.href,
        pageTitle: document.title,
        referrer: document.referrer || "direct",
        screen: { width: window.innerWidth, height: window.innerHeight },
        hasConsent: consent,
        ...ids,
      });
    }, TITLE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
