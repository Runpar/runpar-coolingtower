import { test } from "node:test";
import assert from "node:assert/strict";
import { textBlocks } from "../src/lib/text-blocks.ts";

test("textBlocks groups '- ' lines into lists and keeps other lines as paragraphs, in order", () => {
  assert.deepEqual(textBlocks("บทนำ\n- ข้อ 1\n- ข้อ 2\n\nสรุป"), [
    { type: "p", text: "บทนำ" },
    { type: "list", items: ["ข้อ 1", "ข้อ 2"] },
    { type: "p", text: "สรุป" },
  ]);
});

test("textBlocks accepts • bullets, trims indents and drops blank lines", () => {
  assert.deepEqual(textBlocks("     ย่อหน้า\n• ก\n   \n•ข"), [
    { type: "p", text: "ย่อหน้า" },
    { type: "list", items: ["ก", "ข"] },
  ]);
});

test("textBlocks keeps a dash inside a sentence as text and returns [] for empty input", () => {
  assert.deepEqual(textBlocks("Heat-Exchanger - Coil"), [{ type: "p", text: "Heat-Exchanger - Coil" }]);
  assert.deepEqual(textBlocks(""), []);
  assert.deepEqual(textBlocks(undefined), []);
});

test("textBlocks can treat every line as a list item", () => {
  assert.deepEqual(textBlocks("ก\n- ข", { allList: true }), [{ type: "list", items: ["ก", "ข"] }]);
});
