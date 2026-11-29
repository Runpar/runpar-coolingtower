import { cache } from "react";
import { env } from "@/lib/env";
import { hubGet } from "@/lib/api/client";
import { mapList, toBlog } from "@/lib/api/mappers";
import type { Blog } from "@/lib/api/types";

/** API คืนได้หน้าละไม่เกิน 50 รายการ */
const PAGE_SIZE = 50;
/** กันวนไม่จบถ้า API ตอบผิดรูปแบบ (50 × 20 = 1,000 บทความ) */
const MAX_PAGES = 20;

interface BlogListResponse {
  data?: unknown;
  pagination?: { pages?: number };
}

/** บทความทั้งหมดจากแท็บ "Blog" ในหลังบ้าน เรียงใหม่ → เก่า (ลำดับจาก API) */
export const getBlogs = cache(async (): Promise<Blog[]> => {
  const blogs: Blog[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await hubGet<BlogListResponse>(
      "/api/company/blogs",
      "blogs",
      {},
      { companyId: env.companyId, page: String(page), limit: String(PAGE_SIZE) },
    );
    blogs.push(...mapList(res.data, toBlog));
    if (page >= (res.pagination?.pages ?? 1)) break;
  }
  return blogs;
});

export async function getBlog(slug: string): Promise<Blog | undefined> {
  return (await getBlogs()).find((blog) => blog.slug === slug);
}
