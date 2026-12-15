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
<Script id="google-tag-manager" strategy="afterInteractive">
  {`
    (function(w,d,s,l,i){w[l]=w[l]||[];
    w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});
    var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
    j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;
    f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-T2MR47F3');
  `}
</Script>
      
    </>
  );
}
