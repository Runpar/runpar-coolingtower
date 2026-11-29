import { test } from "node:test";
import assert from "node:assert/strict";
import { galleryItemAlt } from "../src/lib/text.ts";

test("galleryItemAlt uses the title in the page language", () => {
  const item = {
    title: { th: "โลโก้ กระทรวงพลังงาน", en: "Ministry of Energy logo" },
    imagePublicId: "eec-search-files/logo-x",
  };
  assert.equal(galleryItemAlt(item, "th"), "โลโก้ กระทรวงพลังงาน");
  assert.equal(galleryItemAlt(item, "en"), "Ministry of Energy logo");
});

test("galleryItemAlt falls back to the Thai title, then to the file name", () => {
  assert.equal(galleryItemAlt({ title: { th: "ล้าง Cooling Tower", en: "" } }, "en"), "ล้าง Cooling Tower");
  assert.equal(
    galleryItemAlt({ title: { th: "", en: "" }, imagePublicId: "eec-search-files/Logo-BLUE-SCOPE" }, "en"),
    "Logo BLUE SCOPE",
  );
  assert.equal(galleryItemAlt({}, "th"), "");
});
