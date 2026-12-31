import { site, pathFor, messages } from "@/config/site";
import { projects } from "@/config/projects";
import { Gallery } from "@/components/controls";
import { ArrowDown, ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { route, type Params } from "./route-info";
export const revalidate = 86400;
export default async function Page({ params }: { params: Params }) {
  const { lang, page } = await route(params),
    t = messages[lang];
  const email = <a href={"mailto:" + site.email}>{site.email}</a>;
  if (page) {
    const app = projects.find((p) => page === "privacy/" + p.id);
    return (
      <article className="legal">
        <a href={pathFor(lang)}>
          <ArrowLeft size={17} />
          {t.back}
        </a>
        <h1>
          {app && app.name + " · "}
          {page === "terms" ? t.terms : t.privacy}
        </h1>
        {app ? (
          <>
            <p>{t.policy}</p>
            <a href={app.privacyPolicyUrl?.[lang]}>
              {app.name} — {t.privacy}
              <ArrowUpRight />
            </a>
          </>
        ) : (
          <>
            {(page === "privacy" ? t.privacyText : t.termsText).map((p, i) => (
              <p key={p}>
                {p}
                {i === 2 && <> {email}.</>}
              </p>
            ))}
            {page === "privacy" &&
              projects.map(
                (p) =>
                  p.privacyPolicyUrl && (
                    <div key={p.id}>
                      <a
                        href={
                          p.id === "godefyx"
                            ? p.privacyPolicyUrl[lang]
                            : pathFor(
                                lang,
                                p.id === "explego"
                                  ? "privacy/explego"
                                  : "privacy/starnight",
                              )
                        }
                      >
                        {p.name}
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  ),
              )}
          </>
        )}
      </article>
    );
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: site.url.href,
            email: site.email,
            logo: new URL("/icon.svg", site.url).href,
            founder: {
              "@type": "Person",
              name: "Serhii Bulhakov",
              sameAs: site.linkedin,
            },
            description: t.studio,
          }),
        }}
      />
      <div className="hero">
        <div className="art" aria-hidden="true" />
        <h1>
          {t.hero[0]}
          <br />
          <span>{t.hero[1]}</span>
        </h1>
        <p>{t.description}</p>
        <a className="cta" href="#projects">
          {t.explore}
          <ArrowDown size={18} />
        </a>
      </div>
      <Gallery lang={lang} />
      <div className="details grid md:grid-cols-[1.5fr_1fr] gap-12">
        <section id="about">
          <h2>{t.about}</h2>
          <p>{t.studio}</p>
        </section>
        <section id="contact">
          <h2>{t.contact}</h2>
          <div className="flex items-center gap-3">
            <Mail size={18} />
            {email}
          </div>
          <a href={site.linkedin}>
            LinkedIn <ArrowUpRight size={18} />
          </a>
        </section>
      </div>
    </>
  );
}
