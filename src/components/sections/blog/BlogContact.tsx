import { Globe, Mail, MapPin, Phone } from "lucide-react";
import type { CompanyInfo } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { companyContactDetails, phoneText, telHref } from "@/lib/company-contact";

const ICON = "mt-1 size-5 shrink-0 text-light-gold";
const LINK = "font-medium text-light-gold hover:underline";

/** กล่องติดต่อท้ายบทความ — จากข้อมูลบริษัทในหลังบ้าน (ช่องที่ว่างใช้ค่าใน src/lib/site.ts) */
export default function BlogContact({ info, locale }: { info: CompanyInfo | null; locale: Locale }) {
  const { name, address, phones, email, website } = companyContactDetails(info);
  const th = locale === "th";
  return (
    <div className="mt-12 space-y-4 rounded-2xl border border-gold/40 bg-gradient-to-br from-gray-900/70 to-gray-800/50 p-6 text-base md:text-lg">
      <div className="flex items-start gap-3">
        <MapPin aria-hidden="true" className={ICON} />
        <p className="leading-relaxed text-gray-200">
          {th ? `${name.th} (${name.en}) ${address.th}` : `${name.en} ${address.en}`}
        </p>
      </div>
      <div className="flex items-start gap-3">
        <Phone aria-hidden="true" className={ICON} />
        <div className="flex flex-col gap-1">
          {phones.map((phone) => (
            <a key={phone.number} href={telHref(phone.number)} className={LINK}>
              {phoneText(phone, locale)}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-start gap-3">
        <Mail aria-hidden="true" className={ICON} />
        <p className="min-w-0 flex-1">
          <span className="mr-2 text-gray-400">{th ? "อีเมล" : "Email"}:</span>
          <a href={`mailto:${email}`} className={`break-all ${LINK}`}>
            {email}
          </a>
        </p>
      </div>
      <div className="flex items-start gap-3">
        <Globe aria-hidden="true" className={ICON} />
        <p className="min-w-0 flex-1">
          <span className="mr-2 text-gray-400">{th ? "เว็บไซต์" : "Website"}:</span>
          <a href={`https://${website}`} className={`break-all ${LINK}`}>
            {website}
          </a>
        </p>
      </div>
    </div>
  );
}
