import type { ReactNode } from "react";
import Image from "@/components/ui/CloudinaryImage";
import CheckList from "@/components/ui/CheckList";
import type { BlockImage, ContentBlock, Localized } from "@/lib/api";
import { blockImageAlt, headingText } from "@/lib/content-blocks";
import type { Locale } from "@/lib/i18n";

/** คลาสของหัวข้อแต่ละระดับ (h1 ในบล็อกแสดงเป็น h2 เพราะ h1 ของหน้าคือชื่อบริการ) */
const HEADING_CLASS: Record<2 | 3 | 4 | 5 | 6, string> = {
  2: "scroll-mt-24 text-[28px] md:text-3xl font-bold leading-snug text-light-gold mt-14 mb-5 first:mt-0",
  3: "text-xl md:text-2xl font-semibold leading-snug text-gray-100 mt-9 mb-3",
  4: "text-lg md:text-xl font-semibold text-gray-100 mt-7 mb-3",
  5: "text-lg font-semibold text-gray-200 mt-6 mb-2",
  6: "text-base md:text-lg font-semibold text-gray-200 mt-5 mb-2",
};

const PARAGRAPH = "text-[17px] leading-[1.85] text-gray-300 whitespace-pre-line mb-4";

/** สิ่งที่ทุกบล็อกในหน้าเดียวกันใช้ร่วมกัน */
export interface BlockContext {
  locale: Locale;
  /** ชื่อบริการ — alt สุดท้ายของรูปที่ไม่มี alt/คำบรรยาย/หัวข้อ */
  title: Localized;
  /** id ของ h2 จาก outlineHeadings() (ลิงก์ตรงไปหัวข้อ #…) */
  headingIds: Map<ContentBlock, string>;
}

function text(value: Localized, locale: Locale): string {
  return value[locale] || "";
}

/**
 * รูปตามสัดส่วนจริง (ไม่ครอป) — รูปหน้างานมีทั้งแนวตั้งและแนวนอน และหลังบ้านไม่ได้เก็บขนาดรูป
 * width/height เป็นค่าตั้งต้นให้ next/image เท่านั้น ความสูงจริงตามรูป (h-auto) และจำกัดไม่ให้สูงเกินจอ
 */
function NaturalImage({ src, alt, sizes, priority }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={1200}
      sizes={sizes}
      priority={priority}
      className="h-auto max-h-[640px] w-full rounded-2xl object-contain"
    />
  );
}

function BlockImages({ images, ctx, heading }: { images: BlockImage[]; ctx: BlockContext; heading?: Localized }) {
  if (images.length === 0) return null;
  const single = images.length === 1;
  return (
    <div className={`my-6 grid items-start gap-4 ${single ? "mx-auto max-w-xl" : "sm:grid-cols-2"}`}>
      {images.map((img, i) => (
        <NaturalImage
          key={img.url + i}
          src={img.url}
          alt={blockImageAlt({ alt: img.alt, heading, title: ctx.title }, ctx.locale)}
          sizes={single ? "(max-width: 640px) 100vw, 576px" : "(max-width: 640px) 100vw, 400px"}
        />
      ))}
    </div>
  );
}

/** รายการเลขลำดับในวงกลมทอง (บล็อก list แบบมีลำดับ) */
function NumberList({ items }: { items: ReactNode[] }) {
  return (
    <ol className="mb-4 flex flex-col gap-3.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-lg leading-relaxed text-gray-100">
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-light-gold text-base font-bold text-black"
          >
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">{item}</div>
        </li>
      ))}
    </ol>
  );
}

function Block({
  block,
  ctx,
  heading,
  priority,
}: {
  block: ContentBlock;
  ctx: BlockContext;
  /** หัวข้อล่าสุดก่อนบล็อกนี้ (ใช้เป็น alt ของรูป) */
  heading?: Localized;
  priority?: boolean;
}) {
  const { locale } = ctx;
  const nested = (
    <>
      <BlockImages images={block.images} ctx={ctx} heading={heading} />
      {block.contentBlocks.length > 0 && <ContentBlocks blocks={block.contentBlocks} ctx={ctx} heading={heading} />}
    </>
  );

  switch (block.type) {
    case "heading": {
      const content = headingText(block.text, locale);
      if (!content) return nested;
      const level = Math.max(2, block.level) as 2 | 3 | 4 | 5 | 6;
      const Tag = `h${level}` as const;
      return (
        <>
          <Tag id={level === 2 ? ctx.headingIds.get(block) : undefined} className={HEADING_CLASS[level]}>
            {content}
          </Tag>
          {nested}
        </>
      );
    }
    case "paragraph": {
      const content = text(block.text, locale);
      return (
        <>
          {content && <p className={PARAGRAPH}>{content}</p>}
          {nested}
        </>
      );
    }
    case "image": {
      const caption = text(block.caption, locale);
      return (
        <figure className="mx-auto my-8 max-w-xl">
          <NaturalImage
            src={block.image.url}
            alt={blockImageAlt({ alt: block.image.alt, caption: block.caption, heading, title: ctx.title }, locale)}
            sizes="(max-width: 640px) 100vw, 576px"
            priority={priority}
          />
          {caption && <figcaption className="mt-3 text-base text-gray-400">{caption}</figcaption>}
          {nested}
        </figure>
      );
    }
    case "list": {
      const items = block.items.map((item) => (
        <>
          {text(item.text, locale)}
          <BlockImages images={item.images} ctx={ctx} heading={heading} />
        </>
      ));
      return (
        <>
          {block.ordered ? <NumberList items={items} /> : <CheckList items={items} />}
          {nested}
        </>
      );
    }
    case "bullets": {
      const title = text(block.title, locale);
      const description = text(block.description, locale);
      const items = block.items.map((item) => {
        const itemTitle = text(item.title, locale);
        const itemDescription = text(item.description, locale);
        return (
          <>
            {/* ชื่อ + คำอธิบาย: ชื่อตัวหนาสีทองนำหน้า · มีแต่ชื่อ: แสดงเป็นบรรทัดรายการธรรมดา */}
            {itemTitle && itemDescription ? (
              <>
                <strong className="font-semibold text-light-gold">{itemTitle}</strong>{" "}
                <span className="whitespace-pre-line">{itemDescription}</span>
              </>
            ) : (
              <span className="whitespace-pre-line">{itemTitle || itemDescription}</span>
            )}
            <BlockImages images={item.images} ctx={ctx} heading={heading} />
            {item.contentBlocks.length > 0 && <ContentBlocks blocks={item.contentBlocks} ctx={ctx} heading={heading} />}
          </>
        );
      });
      return (
        <div className="my-6">
          {title && <p className="mb-3 text-xl font-semibold text-light-gold">{title}</p>}
          {description && <p className={PARAGRAPH}>{description}</p>}
          <CheckList items={items} />
          {nested}
        </div>
      );
    }
    case "group": {
      const title = text(block.title, locale);
      const description = text(block.description, locale);
      return (
        <div className="my-8 border-l-[3px] border-light-gold pl-5">
          {title && <p className="mb-3 text-xl font-semibold text-light-gold">{title}</p>}
          {description && <p className={PARAGRAPH}>{description}</p>}
          <ContentBlocks blocks={block.children} ctx={ctx} heading={heading} />
          {nested}
        </div>
      );
    }
  }
}

/** แสดง contentBlocks จากหลังบ้าน (server component) */
export default function ContentBlocks({
  blocks,
  ctx,
  heading,
  topLevel = false,
}: {
  blocks: ContentBlock[];
  ctx: BlockContext;
  /** หัวข้อล่าสุดก่อนรายการนี้ (จากบล็อกแม่) */
  heading?: Localized;
  /** เนื้อหาหลักของหน้า: บล็อกแรกที่เป็นรูป (รูปหัวหน้า/โปสเตอร์) โหลดก่อน (priority) */
  topLevel?: boolean;
}) {
  // หัวข้อล่าสุดก่อนแต่ละบล็อก (รวมตัวบล็อกหัวข้อเอง) — ใช้เป็น alt สำรองของรูป
  const headingBefore: (Localized | undefined)[] = [];
  let current = heading;
  for (const block of blocks) {
    if (block.type === "heading" && headingText(block.text, ctx.locale)) current = block.text;
    headingBefore.push(current);
  }
  return (
    <>
      {blocks.map((block, i) => (
        <Block
          key={block.id || i}
          block={block}
          ctx={ctx}
          heading={headingBefore[i]}
          priority={topLevel && i === 0 && block.type === "image"}
        />
      ))}
    </>
  );
}
