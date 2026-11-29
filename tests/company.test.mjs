import { test } from "node:test";
import assert from "node:assert/strict";
import { lineIdFromUrl, toCompanyInfo } from "../src/lib/api/mappers.ts";

const raw = {
  companyName: { th: "บริษัท รันภา จำกัด", en: "Runpar Co., Ltd." },
  location: { address: { th: "ที่อยู่", en: "Address" }, lat: "", long: "", zip: "10270" },
  contact: [
    {
      name: { th: "คุณพัฒนะ", en: "Mr. Pattana" },
      position: { th: "กรรมการ", en: "MD" },
      phone: "082-263-9141",
      email: "a@b.co",
    },
  ],
  socialMedia: {
    line: [{ label: "คุณพัฒนะ", url: "https://line.me/ti/p/~pattana-w" }],
    facebook: [{ label: "Runpar", url: "https://www.facebook.com/share/x/" }],
    whatsapp: [],
  },
  updatedAt: "2025-11-12T06:03:49.469Z",
};

test("toCompanyInfo maps name, address, contacts and social links", () => {
  const info = toCompanyInfo(raw);
  assert.equal(info?.name.en, "Runpar Co., Ltd.");
  assert.equal(info?.address.th, "ที่อยู่");
  assert.equal(info?.contacts[0]?.phone, "082-263-9141");
  assert.equal(info?.social.line[0]?.url, "https://line.me/ti/p/~pattana-w");
  assert.deepEqual(info?.social.whatsapp, []);
});

test("empty lat/long become null, numeric strings become numbers", () => {
  assert.equal(toCompanyInfo(raw)?.geo, null);
  assert.deepEqual(toCompanyInfo({ ...raw, location: { ...raw.location, lat: "13.5", long: "100.6" } })?.geo, {
    lat: 13.5,
    lng: 100.6,
  });
});

test("toCompanyInfo returns null for non-object input", () => {
  assert.equal(toCompanyInfo(null), null);
});

test("lineIdFromUrl extracts the LINE id after ~", () => {
  assert.equal(lineIdFromUrl("https://line.me/ti/p/~pattana-w"), "pattana-w");
  assert.equal(lineIdFromUrl("https://line.me/R/ti/p/~abc.def"), "abc.def");
  assert.equal(lineIdFromUrl("https://example.com"), "");
});
