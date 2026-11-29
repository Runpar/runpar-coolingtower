import { test } from "node:test";
import assert from "node:assert/strict";
import { mapEmbedUrl } from "../src/lib/contact-map.ts";

test("mapEmbedUrl turns a Google Maps ?q= link into an embeddable map URL", () => {
  assert.equal(
    mapEmbedUrl("https://www.google.com/maps?q=13.5978300,100.5981120", "th"),
    "https://www.google.com/maps?q=13.5978300%2C100.5981120&z=16&hl=th&output=embed",
  );
  assert.equal(
    mapEmbedUrl("https://www.google.com/maps?q=13.5,100.5", "en"),
    "https://www.google.com/maps?q=13.5%2C100.5&z=16&hl=en&output=embed",
  );
});

test("mapEmbedUrl returns null when the link has no location", () => {
  assert.equal(mapEmbedUrl("https://www.google.com/maps", "th"), null);
  assert.equal(mapEmbedUrl("not a url", "th"), null);
});
