/** props ของ page/layout ใต้ src/app/[locale] */
export type LocaleParams = { params: Promise<{ locale: string }> };
export type LocaleSlugParams = { params: Promise<{ locale: string; slug: string }> };
