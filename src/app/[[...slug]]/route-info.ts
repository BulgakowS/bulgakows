import type { PageId, Lang } from "@/config/site";
export type Params = Promise<{ slug?: string[] }>;
export async function route(params: Params) {
  const { slug = [] } = await params;
  const lang: Lang = slug[0] === "uk" ? "uk" : "en";
  return { lang, page: slug.slice(lang === "uk" ? 1 : 0).join("/") as PageId };
}
