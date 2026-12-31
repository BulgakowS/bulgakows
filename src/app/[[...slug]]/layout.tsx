import { notFound } from "next/navigation";
import {
  pages,
  site,
  pathFor,
  messages,
  type PageId,
  type Lang,
} from "@/config/site";
import { projects } from "@/config/projects";
import { Nav } from "@/components/controls";
import Image from "next/image";
import mark from "../icon.svg";
import "@fontsource-variable/inter";
import "../globals.css";
import { route, type Params } from "./route-info";
export const dynamicParams = false;
export function generateStaticParams() {
  return (["en", "uk"] as Lang[]).flatMap((l) =>
    pages.map((p) => ({ slug: pathFor(l, p).split("/").filter(Boolean) })),
  );
}
export async function generateMetadata({ params }: { params: Params }) {
  const { lang, page } = await route(params),
    t = messages[lang];
  const app = projects.find((p) => page === "privacy/" + p.id);
  const heading = page === "terms" ? t.terms : page ? t.privacy : t.home;
  const title = [app?.name, heading, site.name].filter(Boolean).join(" · ");
  const description = app
    ? t.policy
    : page === "terms"
      ? t.termsText[0]
      : page
        ? t.privacyText[0]
        : t.description;
  const url = pathFor(lang, page);
  return {
    metadataBase: site.url,
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: pathFor("en", page),
        uk: pathFor("uk", page),
        "x-default": pathFor("en", page),
      },
    },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: lang === "uk" ? "uk_UA" : "en_US",
      type: "website",
      images: ["/social-" + lang + ".png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social-" + lang + ".png"],
    },
  };
}
export default async function Layout({
  params,
  children,
}: {
  params: Params;
  children: React.ReactNode;
}) {
  const { lang, page } = await route(params);
  if (!pages.includes(page as PageId)) notFound();
  const t = messages[lang];
  const brand = (
    <a className="brand" href={pathFor(lang)}>
      <Image src={mark} alt="" width={34} height={34} />
      {site.name}
    </a>
  );
  return (
    <html lang={lang}>
      <body>
        <header>
          <div className="wrap flex items-center justify-between">
            {brand}
            <Nav lang={lang} page={page} />
          </div>
        </header>
        <main className="wrap">{children}</main>
        <footer className="wrap flex flex-wrap gap-6 items-center">
          {brand}
          <a href={"mailto:" + site.email}>{site.email}</a>
          <a href={pathFor(lang, "privacy")}>{t.privacy}</a>
          <a href={pathFor(lang, "terms")}>{t.terms}</a>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </footer>
      </body>
    </html>
  );
}
