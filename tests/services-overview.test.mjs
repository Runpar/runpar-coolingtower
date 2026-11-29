import { test } from "node:test";
import assert from "node:assert/strict";
import { serviceCover, serviceIcon } from "../src/lib/services.ts";
import { register } from "node:module";

// structured-data.ts imports with the "@/" alias; resolve it to src/ for this test only
register(
  "data:text/javascript," +
    encodeURIComponent(`
import { existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
const SRC = fileURLToPath(new URL("../src/", ${JSON.stringify(import.meta.url)}));
export function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    const base = SRC + specifier.slice(2);
    const file = [".ts", ".tsx", "/index.ts"].map((e) => base + e).find(existsSync);
    if (file) return next(pathToFileURL(file).href, context);
  }
  return next(specifier, context);
}`),
  import.meta.url,
);
process.env.NEXT_PUBLIC_SITE_URL = "https://www.runpar.co.th";
process.env.NEXT_PUBLIC_HUB_API_URL ??= "https://hub.example.test";
process.env.NEXT_PUBLIC_COMPANY_ID ??= "test";
const { itemListSchema } = await import("../src/lib/structured-data.ts");

test("serviceCover uses the first gallery image, then the main image, then the logo", () => {
  assert.equal(serviceCover({ gallery: [{ url: "g" }], image: { url: "i" } }), "g");
  assert.equal(serviceCover({ gallery: [], image: { url: "i" } }), "i");
  assert.equal(serviceCover({ gallery: [] }), "/image/runper-logo.png");
});

test("serviceIcon uses the main image, then the logo", () => {
  assert.equal(serviceIcon({ gallery: [{ url: "g" }], image: { url: "i" } }), "i");
  assert.equal(serviceIcon({ gallery: [{ url: "g" }] }), "/image/runper-logo.png");
});

test("itemListSchema lists services in order with absolute URLs", () => {
  const s = itemListSchema("th", [{ name: "A", path: "/services/a" }]);
  assert.equal(s["@type"], "ItemList");
  assert.equal(s.itemListElement[0].position, 1);
  assert.equal(s.itemListElement[0].url, "https://www.runpar.co.th/th/services/a");
});
