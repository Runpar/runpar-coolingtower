import { test } from "node:test";
import assert from "node:assert/strict";
import { toBlog } from "../src/lib/api/mappers.ts";

const t = (th, en = "") => ({ th, en });
const raw = (extra) => ({ slug: "a", title: t("ชื่อ", "Title"), ...extra });

test("toBlog keeps the fields the website uses", () => {
  const blog = toBlog(
    raw({
      entryId: "e1",
      summary: t("สรุป"),
      markdown: t("## หัวข้อ", "## Heading"),
      cover: { th: { url: "https://x/th.webp", alt: "ปก" }, en: { url: "", alt: "" } },
      seo: { description: t("คำอธิบาย"), title: t("") },
      createdAt: "2025-11-13T00:00:00.000Z",
      updatedAt: "2025-11-14T00:00:00.000Z",
    }),
  );
  assert.equal(blog?.slug, "a");
  assert.deepEqual(blog?.markdown, t("## หัวข้อ", "## Heading"));
  assert.deepEqual(blog?.cover, { th: { url: "https://x/th.webp", alt: "ปก" }, en: null });
  assert.deepEqual(blog?.seo.description, t("คำอธิบาย"));
  assert.equal(blog?.updatedAt, "2025-11-14T00:00:00.000Z");
});

test("toBlog rejects entries without slug or title", () => {
  assert.equal(toBlog({ title: t("ชื่อ") }), null);
  assert.equal(toBlog({ slug: "a", title: t("", "") }), null);
});

test("missing updatedAt falls back to createdAt; missing cover/seo become empty", () => {
  const blog = toBlog(raw({ createdAt: "2026-05-22T00:00:00.000Z" }));
  assert.equal(blog?.updatedAt, "2026-05-22T00:00:00.000Z");
  assert.deepEqual(blog?.cover, { th: null, en: null });
  assert.deepEqual(blog?.seo, { title: t(""), description: t("") });
});
