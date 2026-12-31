import en from "@/messages/en.json";
import uk from "@/messages/uk.json";
export type Lang = "en" | "uk";
export const messages: Record<Lang, typeof en> = { en, uk };
export const site = {
  name: "Bulhakov Labs",
  email: "dev.bulhakov@gmail.com",
  linkedin: "https://www.linkedin.com/in/bulgakows/",
  url: new URL(
    process.env.SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://localhost:3000"),
  ),
};
if (process.env.VERCEL_ENV === "production" && site.url.protocol !== "https:")
  throw Error("Set HTTPS SITE_URL");
export const pages = [
  "",
  "privacy",
  "terms",
  "privacy/starnight",
  "privacy/explego",
] as const;
export type PageId = (typeof pages)[number];
export function pathFor(lang: Lang, page: PageId = "") {
  return (lang === "uk" ? "/uk" : "") + (page ? "/" + page : "") || "/";
}
