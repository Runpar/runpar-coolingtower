"use client";

import { useEffect, useRef, type ReactNode } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * กรอบหน้าสินค้า: เผยส่วนต่าง ๆ ตอนเลื่อนถึง (.rv) และส่ง event cta_click ของปุ่มติดต่อ ([data-cta]) เข้า dataLayer
 * class "js" ใส่หลัง JS ทำงาน → ถ้า JS ไม่ทำงาน เนื้อหาแสดงครบตามปกติ
 */
export default function CatalogShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.classList.add("js");

    const reveal = (el: Element) => el.classList.add("in");
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      root.querySelectorAll(".rv:not(.in)").forEach((el) => (observer ? observer.observe(el) : reveal(el)));
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              reveal(entry.target);
              observer?.unobserve(entry.target);
            }
          }),
        { threshold: 0.08 },
      );
    }
    watch();
    // ตัวกรองสินค้าเพิ่ม/ลบกลุ่ม → ดูส่วนที่เพิ่งแสดงด้วย
    const mutations = new MutationObserver(watch);
    mutations.observe(root, { childList: true, subtree: true });

    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-cta]");
      if (!target) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "cta_click", cta: target.dataset.cta, product: target.dataset.product || "" });
    };
    root.addEventListener("click", onClick);

    return () => {
      observer?.disconnect();
      mutations.disconnect();
      root.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={ref} className="rp-cat">
      {children}
    </div>
  );
}
