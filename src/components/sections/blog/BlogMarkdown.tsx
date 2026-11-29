import { Children, isValidElement, type ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CircleCheck } from "lucide-react";
import Image from "@/components/ui/CloudinaryImage";
import { headingId } from "@/lib/content-blocks";

/** หัวข้อในเนื้อหาเริ่มที่ h2 — h1 ของหน้าคือชื่อบทความ (# ในเนื้อหาจึงแสดงเป็น h2) */
const HEADING = {
  // แถบทองสั้นด้านซ้าย = ลักษณะของหัวข้อบทความ (ต่างจากหน้าบริการ)
  h2: "scroll-mt-24 mt-14 mb-5 border-l-4 border-light-gold pl-4 text-[26px] md:text-3xl font-bold leading-normal text-light-gold first:mt-0",
  h3: "mt-10 mb-4 text-xl md:text-2xl font-semibold leading-normal text-white",
  h4: "mt-8 mb-3 text-lg md:text-xl font-semibold leading-normal text-light-gold",
  h5: "mt-6 mb-3 text-lg font-semibold leading-normal text-gray-100",
  h6: "mt-6 mb-3 text-lg font-semibold leading-normal text-gray-100",
};

/** ข้อความล้วนของ children (ใช้สร้าง id ของหัวข้อ) */
function plainText(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) =>
      typeof child === "string" || typeof child === "number"
        ? String(child)
        : isValidElement<{ children?: ReactNode }>(child)
          ? plainText(child.props.children)
          : "",
    )
    .join("");
}

function components(priorityFirstImage: boolean): Components {
  // id ของ h2 ไม่ซ้ำภายในบทความ (ลิงก์ตรงไปหัวข้อ #…)
  const used = new Map<string, number>();
  // รูปแรกของเนื้อหาโหลดก่อน เมื่อหน้าไม่ได้แสดงรูปปกแยก (รูปนี้คือรูปหลักของหน้า)
  let priority = priorityFirstImage;
  const h2 = ({ children }: { children?: ReactNode }) => (
    <h2 id={headingId(plainText(children), used)} className={HEADING.h2}>
      {children}
    </h2>
  );
  return {
    h1: h2,
    h2,
    h3: ({ children }) => <h3 className={HEADING.h3}>{children}</h3>,
    h4: ({ children }) => <h4 className={HEADING.h4}>{children}</h4>,
    h5: ({ children }) => <h5 className={HEADING.h5}>{children}</h5>,
    h6: ({ children }) => <h6 className={HEADING.h6}>{children}</h6>,
    p: ({ children }) => <p className="mb-5 text-lg leading-[1.9] text-gray-200 break-words">{children}</p>,
    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
    a: ({ href = "", children }) => {
      const external = /^https?:\/\//.test(href) && !href.includes("runpar.co.th");
      return (
        <a
          href={href}
          className="break-all text-light-gold underline decoration-light-gold/40 underline-offset-4 hover:decoration-light-gold"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
    ul: ({ children }) => <ul className="mb-6 flex flex-col gap-3.5">{children}</ul>,
    ol: ({ children }) => (
      <ol className="mb-6 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-gray-200 marker:font-semibold marker:text-light-gold">
        {children}
      </ol>
    ),
    // รายการใน <ul> ใช้วงกลมทองเครื่องหมายถูก (เหมือน CheckList); ใน <ol> ซ่อนไอคอนและใช้เลขลำดับปกติ
    li: ({ children }) => (
      <li className="flex items-start gap-3 text-lg leading-relaxed break-words text-gray-100 [ol_&]:list-item">
        <CircleCheck aria-hidden="true" className="mt-1 size-6 shrink-0 fill-light-gold text-black [ol_&]:hidden" />
        <div className="min-w-0 flex-1 [ol_&]:inline">{children}</div>
      </li>
    ),
    table: ({ children }) => (
      <div className="mb-8 overflow-x-auto rounded-2xl border border-gold/40">
        <table className="w-full text-base">{children}</table>
      </div>
    ),
    thead: ({ children }) => <thead className="bg-gold/20">{children}</thead>,
    tr: ({ children }) => <tr className="border-t border-gold/20 first:border-t-0">{children}</tr>,
    th: ({ children }) => <th className="px-4 py-3 text-left font-semibold text-light-gold">{children}</th>,
    td: ({ children }) => <td className="px-4 py-3 align-top text-gray-200 break-words">{children}</td>,
    blockquote: ({ children }) => (
      <blockquote className="mb-8 rounded-r-2xl border-l-4 border-light-gold bg-gold/10 px-6 py-4 text-lg font-medium text-gray-100 [&_p]:mb-0 [&_p]:text-gray-100">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-10 border-gold/30" />,
    img: ({ src, alt }) => {
      if (typeof src !== "string" || !src) return null;
      const first = priority;
      priority = false;
      return (
        // รูปตามสัดส่วนจริง (ไม่ครอป ไม่มีกรอบ) — width/height เป็นค่าตั้งต้นให้ next/image เท่านั้น
        <Image
          src={src}
          alt={alt ?? ""}
          width={1200}
          height={1200}
          sizes="(max-width: 768px) 100vw, 720px"
          priority={first}
          className="mx-auto my-6 h-auto max-h-[640px] w-full rounded-2xl object-contain"
        />
      );
    },
  };
}

/** เนื้อหาบทความ (Markdown แบบ GFM จากหลังบ้าน) — ไม่แสดง HTML ดิบ (skipHtml) */
export default function BlogMarkdown({
  markdown,
  priorityFirstImage = false,
}: {
  markdown: string;
  /** รูปแรกโหลดก่อน (ใช้เมื่อหน้าไม่ได้แสดงรูปปกแยกด้านบน) */
  priorityFirstImage?: boolean;
}) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} skipHtml components={components(priorityFirstImage)}>
      {markdown}
    </Markdown>
  );
}
