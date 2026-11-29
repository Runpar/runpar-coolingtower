import { test } from "node:test";
import assert from "node:assert/strict";
import { toContentBlocks, toService } from "../src/lib/api/mappers.ts";

const t = (th, en = "") => ({ th, en });

test("toService maps contentBlocks and defaults to an empty list", () => {
  assert.deepEqual(toService({ slug: "a", title: t("A") })?.contentBlocks, []);
  const service = toService({
    slug: "b",
    title: t("B"),
    contentBlocks: [{ id: "h", type: "heading", level: 3, text: t("หัวข้อ", "Heading") }],
  });
  assert.deepEqual(service?.contentBlocks, [
    { id: "h", type: "heading", level: 3, text: t("หัวข้อ", "Heading"), images: [], contentBlocks: [] },
  ]);
});

test("unknown block types and images without url are dropped", () => {
  const blocks = toContentBlocks([
    { id: "x", type: "video" },
    { id: "i", type: "image", image: { url: "" }, caption: t("") },
    { id: "p", type: "paragraph", text: t("ย่อหน้า"), images: [{ url: "" }, { url: "https://x/y.webp", alt: "รูป" }] },
  ]);
  assert.equal(blocks.length, 1);
  assert.deepEqual(blocks[0].images, [{ url: "https://x/y.webp", alt: "รูป" }]);
});

test("invalid heading level falls back to h2", () => {
  const [block] = toContentBlocks([{ id: "h", type: "heading", level: 9, text: t("ก") }]);
  assert.equal(block.type === "heading" && block.level, 2);
});

test("bullets, list and group keep their items and nested blocks", () => {
  const [bullets, list, group] = toContentBlocks([
    {
      id: "b",
      type: "bullets",
      items: [
        {
          id: "b1",
          title: t("ข้อ"),
          description: t("รายละเอียด"),
          contentBlocks: [{ id: "n", type: "paragraph", text: t("ซ้อน") }],
        },
      ],
    },
    { id: "l", type: "list", ordered: true, items: [{ id: "l1", text: t("หนึ่ง") }] },
    { id: "g", type: "group", title: t("กลุ่ม"), children: [{ id: "c", type: "paragraph", text: t("ลูก") }] },
  ]);
  assert.equal(bullets.type === "bullets" && bullets.items[0].contentBlocks[0].type, "paragraph");
  assert.equal(list.type === "list" && list.ordered, true);
  assert.equal(group.type === "group" && group.children.length, 1);
});

test("contentBlockImageUrls collects images from every place in the tree", async () => {
  const { contentBlockImageUrls } = await import("../src/lib/content-blocks.ts");
  const blocks = toContentBlocks([
    { id: "p", type: "paragraph", text: t("ก"), images: [{ url: "https://x/1.webp" }] },
    { id: "i", type: "image", image: { url: "https://x/2.webp" }, caption: t("") },
    {
      id: "l",
      type: "list",
      ordered: false,
      items: [{ id: "l1", text: t("ข"), images: [{ url: "https://x/3.webp" }] }],
    },
    {
      id: "b",
      type: "bullets",
      items: [
        {
          id: "b1",
          title: t("ค"),
          images: [{ url: "https://x/4.webp" }],
          contentBlocks: [{ id: "n", type: "paragraph", text: t("ง"), images: [{ url: "https://x/5.webp" }] }],
        },
      ],
    },
    {
      id: "g",
      type: "group",
      title: t("จ"),
      children: [{ id: "c", type: "paragraph", text: t("ฉ"), images: [{ url: "https://x/6.webp" }] }],
    },
  ]);
  assert.deepEqual(
    contentBlockImageUrls(blocks).sort(),
    [1, 2, 3, 4, 5, 6].map((n) => `https://x/${n}.webp`),
  );
});

const { outlineHeadings, headingId, blockImageAlt } = await import("../src/lib/content-blocks.ts");
const headingOutline = (blocks, locale) => outlineHeadings(blocks, locale).map(({ id, text }) => ({ id, text }));
const heading = (level, th, en = th) => ({
  id: `h-${th}`,
  type: "heading",
  level,
  text: t(th, en),
  images: [],
  contentBlocks: [],
});
const p = (th) => ({ id: `p-${th}`, type: "paragraph", text: t(th), images: [], contentBlocks: [] });

test("headingOutline lists top-level h2 with stable unique ids", () => {
  const o = headingOutline([heading(2, "ขั้นตอน"), p("x"), heading(3, "ย่อย"), heading(2, "ขั้นตอน")], "th");
  assert.deepEqual(o, [
    { id: "ขั้นตอน", text: "ขั้นตอน" },
    { id: "ขั้นตอน-2", text: "ขั้นตอน" },
  ]);
});

test("headingOutline falls back to Thai text on EN pages and skips empty headings", () => {
  assert.deepEqual(headingOutline([heading(2, "หัวข้อ", ""), heading(2, "", "")], "en"), [{ id: "หัวข้อ", text: "หัวข้อ" }]);
});

test("headingOutline is empty when there is no h2", () => {
  assert.deepEqual(headingOutline([p("x"), heading(3, "ย่อย")], "th"), []);
});

test("headingOutline counts block h1 as h2 and finds headings nested in groups", () => {
  const group = toContentBlocks([
    {
      id: "g",
      type: "group",
      title: t(""),
      children: [{ id: "n", type: "heading", level: 2, text: t("ใน", "Inner") }],
    },
  ])[0];
  assert.deepEqual(headingOutline([heading(1, "บนสุด", "Top"), group], "en"), [
    { id: "top", text: "Top" },
    { id: "inner", text: "Inner" },
  ]);
});

test("headingId keeps Thai letters, turns spaces and punctuation into single dashes", () => {
  assert.equal(headingId("ขั้นตอนที่ 1: ตรวจเช็ค (Inspection)", new Map()), "ขั้นตอนที่-1-ตรวจเช็ค-inspection");
});

test("headingId numbers repeats and never returns an empty id", () => {
  const used = new Map();
  assert.equal(headingId("A B", used), "a-b");
  assert.equal(headingId("a-b", used), "a-b-2");
  assert.equal(headingId("!!!", used), "section");
});

test("blockImageAlt on th uses alt, then caption, heading and service title", () => {
  const title = t("ล้าง Cooling Tower", "Cooling Tower Cleaning");
  assert.equal(blockImageAlt({ alt: "รูปหน้างาน", title }, "th"), "รูปหน้างาน");
  assert.equal(blockImageAlt({ alt: "", caption: t("คำบรรยาย"), title }, "th"), "คำบรรยาย");
  assert.equal(blockImageAlt({ alt: " ", heading: t("หัวข้อ", "Heading"), title }, "th"), "หัวข้อ");
  assert.equal(blockImageAlt({ alt: "", title }, "th"), "ล้าง Cooling Tower");
});

test("blockImageAlt on en never uses Thai text", () => {
  const title = t("ล้าง Cooling Tower", "Cooling Tower Cleaning");
  assert.equal(blockImageAlt({ alt: "Pump room", title }, "en"), "Pump room");
  assert.equal(blockImageAlt({ alt: "รูปหน้างาน", caption: t("คำบรรยาย", "Caption"), title }, "en"), "Caption");
  assert.equal(
    blockImageAlt({ alt: "รูปหน้างาน", caption: t("คำบรรยาย", "คำบรรยาย"), heading: t("หัวข้อ", "Heading"), title }, "en"),
    "Heading",
  );
  assert.equal(blockImageAlt({ alt: "รูป", heading: t("หัวข้อ", ""), title }, "en"), "Cooling Tower Cleaning");
});
