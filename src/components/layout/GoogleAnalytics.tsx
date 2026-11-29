"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { site } from "@/lib/site";
import { CONSENT_CHANGE_EVENT, hasAnalyticsConsent } from "@/lib/consent";

/**
 * Google Analytics — โหลดเฉพาะเมื่อผู้ใช้ยินยอมคุกกี้เพื่อการวิเคราะห์ (PDPA)
 * ยินยอมระหว่างใช้งาน → โหลดทันทีผ่าน event จาก CookieConsent
 */
export default function GoogleAnalytics() {
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    const update = () => setConsent(hasAnalyticsConsent());
    update();
    window.addEventListener(CONSENT_CHANGE_EVENT, update);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, update);
  }, []);

  if (!consent) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${site.gaId}');`}
      </Script>
    </>
  );
}
