import { test } from "node:test";
import assert from "node:assert/strict";
import { toSection } from "../src/lib/api/mappers.ts";

const raw = (extra) => ({
  sectionId: "id-1",
  pageSlug: "home",
  pageId: "p",
  type: "text",
  data: {},
  updatedAt: "",
  ...extra,
});

test("toSection keeps the sectionKey from the API", () => {
  assert.equal(toSection(raw({ sectionKey: "home.hero" }))?.sectionKey, "home.hero");
});

test("missing sectionKey becomes an empty string (section is not shown by key lookups)", () => {
  assert.equal(toSection(raw({}))?.sectionKey, "");
});

test("toSection rejects records without a sectionId", () => {
  assert.equal(toSection({ sectionKey: "home.hero" }), null);
});
