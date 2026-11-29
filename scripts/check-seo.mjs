#!/usr/bin/env node
// ตรวจ SEO จาก HTML จริงของเว็บที่รันอยู่ (next start) — ไม่ใช้ dependency ภายนอก
//
// ใช้งาน:
//   npm run check:seo -- <baseUrl> [--site https://www.runpar.co.th] [--only a,b]
//                        [--snapshot <dir>] [--compare <dir>]
//
// --site      URL โดเมนจริงที่ build ใส่ไว้ใน NEXT_PUBLIC_SITE_URL (ค่าเริ่มต้น https://www.runpar.co.th)
// --only      รันเฉพาะ check ที่ระบุ (คั่นด้วย ,)
// --snapshot  เก็บ markup ของ <body> ที่ normalize แล้วไว้เทียบภายหลัง
// --compare   เทียบ markup กับ snapshot ที่เก็บไว้ (exit 1 ถ้าต่าง)

import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { request as httpRequest } from "node:http";

// ---------- args ----------
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const base = (args.find((a) => !a.startsWith("--") && !isFlagValue(a)) || "http://localhost:3000").replace(/\/$/, "");
function isFlagValue(a) {
  const i = args.indexOf(a);
  return i > 0 && args[i - 1].startsWith("--");
}
const site = (flag("site") || "https://www.runpar.co.th").replace(/\/$/, "");
const only = flag("only")
  ?.split(",")
  .map((s) => s.trim());
const snapshotDir = flag("snapshot");
const compareDir = flag("compare");

// ---------- page list ----------
const LOCALES = ["th", "en"];
// บริการและบทความมาจากหลังบ้าน → อ่าน slug จาก sitemap ของเว็บที่ตรวจ
const sitemapXml = await fetch(`${base}/sitemap.xml`)
  .then((res) => res.text())
  .catch(() => "");
const sitemapSlugs = (section) => [
  ...new Set([...sitemapXml.matchAll(new RegExp(`/th/${section}/([a-z0-9-]+)<`, "g"))].map((m) => m[1])),
];
const SERVICE_SLUGS = sitemapSlugs("services");
const BLOG_SLUGS = sitemapSlugs("blog");

const PATHS = [
  "",
  "/about",
  "/services",
  "/blog",
  "/contact",
  ...SERVICE_SLUGS.map((s) => `/services/${s}`),
  ...BLOG_SLUGS.map((s) => `/blog/${s}`),
];
const PAGES = LOCALES.flatMap((locale) => PATHS.map((path) => ({ locale, path, url: `/${locale}${path}` })));

// ---------- html helpers ----------
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z_:-]+)\s*=\s*"([^"]*)"/g)) out[m[1].toLowerCase()] = decode(m[2]);
  return out;
}
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0]));
const meta = (html) => {
  const out = {};
  for (const a of tags(html, "meta")) {
    const k = a.property || a.name;
    if (k && !(k in out)) out[k] = a.content;
  }
  return out;
};
const titleOf = (html) => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
const bodyOf = (html) => html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? "";
const stripScripts = (s) => s.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "");
const textOf = (s) =>
  decode(stripScripts(s).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
const jsonLd = (html) =>
  [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
const ldTypes = (blocks) => {
  const types = new Set();
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (o && typeof o === "object") {
      [].concat(o["@type"] ?? []).forEach((t) => types.add(t));
      Object.values(o).forEach(walk);
    }
  };
  for (const b of blocks) {
    try {
      walk(JSON.parse(b));
    } catch {
      /* jsonld-valid รายงานแยก */
    }
  }
  return types;
};

// class ของ next/font มี hash ตาม path ไฟล์ — ตัด hash ออกเพื่อไม่ให้การย้ายไฟล์ถือเป็นหน้าตาเปลี่ยน
// styled-jsx ก็ใส่ class jsx-<hash> ที่เปลี่ยนตามเนื้อหาไฟล์
const unhash = (s) =>
  s
    .replace(/\b([a-z0-9_]+?)_[0-9a-f]{8}-module__[A-Za-z0-9_-]+?__/gi, "$1-module__")
    .replace(/\bjsx-[0-9a-f]{16}\b/g, "jsx-#");

function normalizeBody(html) {
  return stripScripts(bodyOf(html))
    .replace(/(\/_next\/[^"'\s?#]+)[?#][^"'\s]*/g, "$1")
    .replace(/\/_next\/static\/[^"'\s]+/g, "/_next/static/*")
    .replace(/\s(nonce|data-precedence)="[^"]*"/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .replace(/>\s*</g, ">\n<")
    .trim();
}

// ---------- fetch ----------
async function get(path, init = {}) {
  const res = await fetch(base + path, { redirect: "manual", ...init });
  const body = await res.text();
  return { status: res.status, headers: res.headers, body };
}

// ---------- run ----------
const results = new Map(); // check -> string[] (failures)
const ran = new Set();
const want = (c) => !only || only.includes(c);
function report(check, ok, detail) {
  if (!want(check)) return;
  ran.add(check);
  if (!results.has(check)) results.set(check, []);
  if (!ok) results.get(check).push(detail);
}

const pages = [];
for (const p of PAGES) {
  const r = await get(p.url, { redirect: "follow" });
  pages.push({ ...p, ...r });
}

const titles = new Map();
const descs = new Map();
for (const p of pages) {
  const label = p.url;
  if (p.status !== 200) {
    report("content", false, `${label}: status ${p.status}`);
    continue;
  }
  const html = p.body;
  const m = meta(html);
  const canonicalExpected = `${site}/${p.locale}${p.path}`;

  report(
    "lang",
    attrs(html.match(/<html\b[^>]*>/i)?.[0] ?? "").lang === p.locale,
    `${label}: lang=${attrs(html.match(/<html\b[^>]*>/i)?.[0] ?? "").lang}`,
  );

  const t = titleOf(html);
  titles.set(t, [...(titles.get(t) ?? []), label]);
  const d = m.description ?? "";
  if (!d) report("description-unique", false, `${label}: no description`);
  descs.set(d, [...(descs.get(d) ?? []), label]);

  const canonical = tags(html, "link").find((a) => a.rel === "canonical")?.href;
  report(
    "canonical",
    canonical === canonicalExpected,
    `${label}: canonical=${canonical} expected ${canonicalExpected}`,
  );

  const ogProblems = [];
  if (m["og:url"] !== canonicalExpected) ogProblems.push(`og:url=${m["og:url"]}`);
  const img = m["og:image"] ?? "";
  if (!(img.startsWith(site) || img.startsWith("https://res.cloudinary.com"))) ogProblems.push(`og:image=${img}`);
  const loc = p.locale === "th" ? "th_TH" : "en_US";
  if (m["og:locale"] !== loc) ogProblems.push(`og:locale=${m["og:locale"]}`);
  if (m["og:site_name"] !== "Runpar Co., Ltd.") ogProblems.push(`og:site_name=${m["og:site_name"]}`);
  if (!m["twitter:card"]) ogProblems.push("no twitter:card");
  report("og", ogProblems.length === 0, `${label}: ${ogProblems.join(", ")}`);

  const alts = tags(html, "link").filter((a) => a.rel === "alternate" && a.hreflang);
  const hl = Object.fromEntries(alts.map((a) => [a.hreflang, a.href]));
  const hlOk =
    hl.th === `${site}/th${p.path}` && hl.en === `${site}/en${p.path}` && hl["x-default"] === `${site}/th${p.path}`;
  report("hreflang", hlOk, `${label}: ${JSON.stringify(hl)}`);

  const blocks = jsonLd(html);
  for (const b of blocks) {
    let ok = true;
    try {
      JSON.parse(b);
    } catch {
      ok = false;
    }
    report("jsonld-valid", ok, `${label}: invalid JSON-LD ${b.slice(0, 80)}`);
  }
  if (!blocks.length) report("jsonld-valid", true);
  const types = ldTypes(blocks);
  const needTypes = ["LocalBusiness"];
  if (p.path.startsWith("/services/")) needTypes.push("Service");
  if (p.path.startsWith("/blog/")) needTypes.push("Article");
  if (p.path !== "") needTypes.push("BreadcrumbList");
  const missing = needTypes.filter((t2) => !types.has(t2));
  report("jsonld-types", missing.length === 0, `${label}: missing ${missing.join(", ")}`);

  const body = bodyOf(html);
  const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((x) => textOf(x[1]));
  report("h1", h1s.length === 1 && h1s[0].length > 0, `${label}: ${h1s.length} h1 ${JSON.stringify(h1s)}`);

  const levels = [...stripScripts(body).matchAll(/<h([1-6])\b/gi)].map((x) => Number(x[1]));
  const jumps = [];
  let prev = 0;
  levels.forEach((lv, i) => {
    if (lv > prev + 1) jumps.push(`#${i} h${prev}->h${lv}`);
    prev = lv;
  });
  report(
    "heading-order",
    jumps.length === 0,
    `${label}: ${jumps.slice(0, 6).join(" ")}${jumps.length > 6 ? ` (+${jumps.length - 6})` : ""}`,
  );

  const noAlt = [...stripScripts(body).matchAll(/<img\b[^>]*>/gi)].filter((x) => !/\salt=/.test(x[0]));
  report("img-alt", noAlt.length === 0, `${label}: ${noAlt.length} img without alt`);

  // <source> ใน <picture> ต้องมี width/height ไม่งั้นมือถือจองพื้นที่ผิดสัดส่วนแล้วหน้าเลื่อน (CLS)
  const noDims = [...body.matchAll(/<source\b[^>]*>/gi)].filter(
    (x) => /srcset=/i.test(x[0]) && !(/\swidth=/.test(x[0]) && /\sheight=/.test(x[0])),
  );
  report("picture-source-dims", noDims.length === 0, `${label}: ${noDims.length} <source> without width/height`);

  const hashLinks = (body.match(/href="#"/g) ?? []).length;
  report("no-hash-links", hashLinks === 0, `${label}: ${hashLinks} href="#"`);

  report("content", textOf(body).length >= 200, `${label}: body text ${textOf(body).length} chars`);
}
for (const [t, ls] of titles) report("title-unique", t && ls.length === 1, `title "${t}" on ${ls.join(", ")}`);
for (const [d, ls] of descs)
  if (d) report("description-unique", ls.length === 1, `description "${d.slice(0, 50)}…" on ${ls.join(", ")}`);

// site-level
if (want("redirect-article")) {
  // URL บทความเดิม /article → /blog แบบถาวร (slug เดิม)
  const cases = [
    ["/th/article", "/th/blog"],
    ...BLOG_SLUGS.slice(0, 1).map((s) => [`/en/article/${s}`, `/en/blog/${s}`]),
  ];
  for (const [from, to] of cases) {
    const r = await get(from);
    const loc = r.headers.get("location") ?? "";
    report("redirect-article", [301, 308].includes(r.status) && loc.endsWith(to), `${from} -> ${r.status} ${loc}`);
  }
}
if (want("redirect-root")) {
  const r = await get("/");
  const loc = r.headers.get("location") ?? "";
  report("redirect-root", [301, 308].includes(r.status) && /\/th\/?$/.test(loc), `/ -> ${r.status} ${loc}`);
}
if (want("status-404")) {
  for (const u of ["/xx", "/th/xx", "/th/blog/nope", "/th/services/nope"]) {
    const r = await get(u, { redirect: "follow" });
    report("status-404", r.status === 404, `${u} -> ${r.status}`);
  }
}
if (want("notfound-page")) {
  // หน้า 404 ต้องตอบ 404, ไม่ให้ index และมีทางกลับหน้าแรกทั้งสองภาษา
  for (const u of ["/xx", "/th/xx", "/en/blog/nope"]) {
    const r = await get(u, { redirect: "follow" });
    const ok = r.status === 404 && /noindex/i.test(r.body) && /href="\/th"/.test(r.body) && /href="\/en"/.test(r.body);
    report(
      "notfound-page",
      ok,
      `${u} -> ${r.status}, links th=${/href="\/th"/.test(r.body)} en=${/href="\/en"/.test(r.body)}`,
    );
  }
}
if (want("sitemap") || want("sitemap-urls-ok")) {
  const r = await get("/sitemap.xml");
  const locs = [...r.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => decode(x[1]).trim());
  if (want("sitemap")) {
    report("sitemap", r.status === 200 && locs.length > 0, `/sitemap.xml status ${r.status}, ${locs.length} urls`);
    for (const l of locs) report("sitemap", l.startsWith(site + "/"), `foreign loc ${l}`);
    for (const p of PAGES) report("sitemap", locs.includes(`${site}${p.url}`), `missing ${site}${p.url}`);
  }
  if (want("sitemap-urls-ok")) {
    report("sitemap-urls-ok", locs.length > 0, "sitemap empty");
    for (const l of locs) {
      if (!l.startsWith(site)) continue;
      const res = await get(l.slice(site.length) || "/", { redirect: "follow" });
      report("sitemap-urls-ok", res.status === 200, `${l} -> ${res.status}`);
    }
  }
}
if (want("robots")) {
  const r = await get("/robots.txt");
  report(
    "robots",
    r.body.includes(`Sitemap: ${site}/sitemap.xml`),
    `robots.txt: ${r.body.replace(/\s+/g, " ").slice(0, 120)}`,
  );
}
if (want("noindex-foreign-host")) {
  // fetch() ของ Node ไม่ยอมให้เปลี่ยน header Host จึงใช้ node:http แทน
  const foreignTag = await new Promise((resolve, reject) => {
    const req = httpRequest(`${base}/th`, { headers: { host: "runpar-coolingtower.vercel.app" } }, (res) => {
      res.resume();
      resolve(res.headers["x-robots-tag"] ?? null);
    });
    req.on("error", reject);
    req.end();
  });
  report("noindex-foreign-host", /noindex/i.test(String(foreignTag ?? "")), `foreign host x-robots-tag=${foreignTag}`);
  const local = await get("/th");
  report("noindex-foreign-host", !/noindex/i.test(local.headers.get("x-robots-tag") ?? ""), `local host has noindex`);
}

// snapshot / compare
let compareFailed = false;
if (snapshotDir || compareDir) {
  for (const p of pages) {
    if (p.status !== 200) continue;
    const file = `${p.locale}_${p.path.replace(/^\//, "").replace(/\//g, "_") || "home"}.html`;
    const norm = normalizeBody(p.body);
    if (snapshotDir) {
      mkdirSync(snapshotDir, { recursive: true });
      writeFileSync(join(snapshotDir, file), norm);
    }
    if (compareDir) {
      const f = join(compareDir, file);
      if (!existsSync(f)) {
        console.log(`COMPARE ${file}: no snapshot`);
        compareFailed = true;
        continue;
      }
      const a = unhash(readFileSync(f, "utf8")).split("\n");
      const b = unhash(norm).split("\n");
      const i = a.findIndex((line, k) => line !== b[k]);
      if (i >= 0 || a.length !== b.length) {
        const k = i >= 0 ? i : Math.min(a.length, b.length);
        compareFailed = true;
        console.log(
          `COMPARE ${file}: differs at line ${k + 1}\n  - ${(a[k] ?? "").slice(0, 200)}\n  + ${(b[k] ?? "").slice(0, 200)}`,
        );
      }
    }
  }
  if (snapshotDir) console.log(`snapshot written to ${snapshotDir}`);
  if (compareDir && !compareFailed) console.log("COMPARE: identical");
}

// summary
let failed = compareFailed;
const runChecks = snapshotDir || compareDir ? (only ? ran : new Set()) : ran;
for (const c of runChecks) {
  const fails = results.get(c) ?? [];
  if (fails.length) {
    failed = true;
    console.log(`FAIL ${c} (${fails.length})`);
    fails.slice(0, 8).forEach((f) => console.log(`   - ${f}`));
    if (fails.length > 8) console.log(`   … +${fails.length - 8}`);
  } else console.log(`PASS ${c}`);
}
process.exit(failed ? 1 : 0);
