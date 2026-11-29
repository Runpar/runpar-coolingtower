import { cache } from "react";
import { hubGet } from "@/lib/api/client";
import { mapList, toSection } from "@/lib/api/mappers";
import type { Section } from "@/lib/api/types";

/** ทุก section ของบริษัท — เรียกหลายครั้งใน request เดียวกัน (page + generateMetadata) จะยิง API ครั้งเดียว */
export const getSections = cache(async (): Promise<Section[]> => {
  const raw = await hubGet<unknown>("/api/company/sections", "sections", []);
  return mapList(raw, toSection);
});

async function sectionsByKey(): Promise<Map<string, Section>> {
  return new Map((await getSections()).filter((s) => s.sectionKey).map((section) => [section.sectionKey, section]));
}

/** section ตาม sectionKey เช่น "contact.main" */
export async function getSection(key: string): Promise<Section | undefined> {
  return (await sectionsByKey()).get(key);
}

/** section ตามรายการ key เรียงตามลำดับของ `keys` (key ซ้ำนับครั้งเดียว, key ที่ไม่มีใน API ถูกข้าม) */
export async function getSectionsByKeys(keys: readonly string[]): Promise<Section[]> {
  const byKey = await sectionsByKey();
  return [...new Set(keys)].map((key) => byKey.get(key)).filter((section): section is Section => section !== undefined);
}

/** section ตาม map ชื่อ → key เช่น HOME_SECTIONS ได้ { banner: Section | undefined, ... } */
export async function getSectionMap<K extends string>(
  keys: Readonly<Record<K, string>>,
): Promise<Record<K, Section | undefined>> {
  const byKey = await sectionsByKey();
  return Object.fromEntries(Object.entries<string>(keys).map(([name, key]) => [name, byKey.get(key)])) as Record<
    K,
    Section | undefined
  >;
}
