import { test } from "node:test";
import assert from "node:assert/strict";
import { coverInMarkdown, formatBlogDate, relatedBlogs, showUpdated } from "../src/lib/blog-list.ts";

test("formatBlogDate formats Thai and English dates and returns empty for invalid input", () => {
  assert.equal(formatBlogDate("2026-11-20T03:00:00Z", "en"), "November 20, 2026");
  assert.match(formatBlogDate("2026-11-20T03:00:00Z", "th"), /20 พฤศจิกายน 2569/);
  assert.equal(formatBlogDate("nope", "th"), "");
});

test("relatedBlogs excludes the current article and keeps API order", () => {
  const all = ["a", "b", "c", "d", "e", "f"].map((slug) => ({ slug }));
  assert.deepEqual(
    relatedBlogs(all, "b").map((b) => b.slug),
    ["a", "c", "d", "e"],
  );
  assert.deepEqual(relatedBlogs([{ slug: "a" }], "a"), []);
});

test("showUpdated only when modified on a later calendar day", () => {
  assert.equal(showUpdated("2026-11-20T03:00:00Z", "2026-11-20T09:00:00Z"), false);
  assert.equal(showUpdated("2026-11-20T03:00:00Z", "2026-11-25T09:00:00Z"), true);
  assert.equal(showUpdated("2026-11-20T03:00:00Z", "nope"), false);
});

test("coverInMarkdown matches the cover image by file name, ignoring the Cloudinary version and transforms", () => {
  const md =
    "intro\n\n![poster](https://res.cloudinary.com/x/image/upload/v1795193258/eec-search-files/poster_ab12cd.webp)\n";
  assert.equal(
    coverInMarkdown(md, "https://res.cloudinary.com/x/image/upload/v1700000000/eec-search-files/poster_ab12cd.webp"),
    true,
  );
  assert.equal(
    coverInMarkdown(md, "https://res.cloudinary.com/x/image/upload/c_limit,w_800/eec-search-files/poster_ab12cd.webp"),
    true,
  );
  assert.equal(
    coverInMarkdown(md, "https://res.cloudinary.com/x/image/upload/v1/eec-search-files/other_zz99yy.webp"),
    false,
  );
  assert.equal(coverInMarkdown("no images", "https://a/b.webp"), false);
});

test("coverInMarkdown compares URL-encoded and plain Thai file names as the same file", () => {
  const md = "![x](https://res.cloudinary.com/x/image/upload/v2/eec-search-files/%E0%B8%A3%E0%B8%B9%E0%B8%9B.png)";
  assert.equal(coverInMarkdown(md, "https://res.cloudinary.com/x/image/upload/v1/eec-search-files/รูป.png"), true);
});
