import { test } from "node:test";
import assert from "node:assert/strict";
import { serializeJsonLd } from "../src/lib/json-ld.ts";

test("serializeJsonLd escapes characters that could close the script tag", () => {
  const out = serializeJsonLd({ name: 'x</script><script>alert(1)</script>"&\u2028' });
  assert.ok(!out.includes("<"), "no raw <");
  assert.ok(!out.includes(">"), "no raw >");
  assert.ok(!out.includes("&"), "no raw &");
  assert.ok(!out.includes("\u2028"), "no raw U+2028");
  assert.deepEqual(JSON.parse(out), { name: 'x</script><script>alert(1)</script>"&\u2028' });
});
