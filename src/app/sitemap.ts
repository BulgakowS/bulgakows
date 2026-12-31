import { site, pages, pathFor } from "@/config/site";
export default function sitemap() {
  return pages.flatMap((p) =>
    (["en", "uk"] as const).map((l) => ({
      url: new URL(pathFor(l, p), site.url).href,
    })),
  );
}
