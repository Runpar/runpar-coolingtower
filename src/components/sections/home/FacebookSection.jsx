import Script from "next/script";
import { Facebook } from "lucide-react";
import { site } from "@/lib/site";

export default function FacebookSection() {
  return (
    <section className="ิbg-black" aria-label="Facebook Section">
      {/* โหลด Facebook SDK หลังหน้าเว็บโหลดเสร็จ ไม่ให้แย่งโหลดกับเนื้อหาหลัก */}
      <Script
        id="facebook-jssdk"
        src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v17.0"
        strategy="lazyOnload"
      />
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-8">
          <Facebook className="text-blue-400 w-14 h-14 mb-3 mx-auto" aria-hidden="true" />
          <p className="text-3xl font-bold text-white">ติดตามเราบน Facebook</p>
          <p className="text-gray-300 mt-2">อัปเดตข่าวสารล่าสุด โปรโมชั่น และกิจกรรมต่างๆ จากเราได้ที่เพจ Facebook</p>
        </header>

        {/* Facebook Page Embed */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 border border-gray-700">
          <div className="overflow-hidden flex justify-center">
            <div
              className="fb-page"
              data-href={`https://www.facebook.com/${site.facebookPageId}`}
              data-tabs="timeline"
              data-width="500"
              data-height="600"
              data-small-header="false"
              data-adapt-container-width="true"
              data-hide-cover="false"
              data-show-facepile="true"
              role="region"
              aria-label="Facebook Page Timeline"
              style={{ maxWidth: "100%" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
