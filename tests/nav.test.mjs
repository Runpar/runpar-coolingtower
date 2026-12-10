import { test } from "node:test";
import assert from "node:assert/strict";
import { isActivePath, navItems, switchLocalePath } from "../src/lib/nav.ts";

test("navItems returns the fixed order and maps services to children", () => {
  const items = navItems([{ slug: "a", title: { th: "ล้าง", en: "" } }]);
  assert.deepEqual(
    items.map((i) => i.key),
    ["home", "services", "products", "blog", "about", "contact"],
  );
  assert.deepEqual(items[1].children, [{ label: { th: "ล้าง", en: "ล้าง" }, path: "/services/a" }]);
});

test("switchLocalePath swaps the locale and keeps the rest", () => {
  assert.equal(switchLocalePath("/th", "en"), "/en");
  assert.equal(switchLocalePath("/th/blog/x", "en"), "/en/blog/x");
  assert.equal(switchLocalePath("/en/services?x=1#y", "th"), "/th/services?x=1#y");
  assert.equal(switchLocalePath("/", "en"), "/en");
});

test("isActivePath matches home exactly and others by prefix segment", () => {
  assert.equal(isActivePath("/th", ""), true);
  assert.equal(isActivePath("/th/blog", ""), false);
  assert.equal(isActivePath("/th/blog/x", "/blog"), true);
  assert.equal(isActivePath("/th/blogger", "/blog"), false);
  assert.equal(isActivePath("/en/services", "/services"), true);
});
