import { NextResponse, type NextRequest } from "next/server";
import { env } from "@/lib/env";

const CANONICAL_HOST = new URL(env.siteUrl).host;
const LOCAL_HOST = /^(localhost|127\.0\.0\.1)(:\d+)?$/;

/**
 * กันโดเมนอื่น (เช่น runpar-coolingtower.vercel.app หรือ preview) ถูก Google index ซ้ำกับโดเมนจริง
 * ใส่ X-Robots-Tag: noindex เมื่อ host ไม่ใช่โดเมนใน NEXT_PUBLIC_SITE_URL
 * (ควรตั้ง redirect บน Vercel ด้วย — ดู README)
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const response = NextResponse.next();
  if (host !== CANONICAL_HOST && !LOCAL_HOST.test(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|image/|favicon.ico).*)"],
};
