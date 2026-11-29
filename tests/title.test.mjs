import { test } from "node:test";
import assert from "node:assert/strict";
import { TITLE_MAX, titleWithSuffix, visibleLength } from "../src/lib/text.ts";

test("visibleLength ignores Thai vowel and tone marks that take no width", () => {
  assert.equal(visibleLength("ล้าง"), 3); // ล ้ า ง → ไม้โทไม่นับ
  assert.equal(visibleLength("บริษัท"), 4); // บ ร ษ ท → สระอิ, ไม้หันอากาศไม่นับ
  assert.equal(visibleLength("Cooling Tower"), 13);
});

test("titleWithSuffix appends the suffix when the result fits", () => {
  assert.equal(titleWithSuffix("ล้าง Cooling Tower ราคา", "Runpar"), "ล้าง Cooling Tower ราคา | Runpar");
});

test("titleWithSuffix drops the suffix when the result would be too long", () => {
  const long = "Cooling Tower Water Pipe Repair and Valve Replacement at a Radiation Facility";
  assert.ok(visibleLength(`${long} | Runpar`) > TITLE_MAX);
  assert.equal(titleWithSuffix(long, "Runpar"), long);
});
