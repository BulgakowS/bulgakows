"use client";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  BatteryCharging,
  Scissors,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { messages, pathFor, type Lang, type PageId } from "@/config/site";
import { projects } from "@/config/projects";

export function Nav({ lang, page }: { lang: Lang; page: PageId }) {
  const t = messages[lang],
    [open, set] = useState(false);
  useEffect(() => {
    if (lang === "uk")
      document.cookie = "lang=uk; path=/; max-age=31536000; SameSite=Lax";
  }, [lang]);
  return (
    <div
      className="flex items-center gap-5 md:gap-12"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <nav className={open ? "show" : ""}>
        {(["projects", "about", "contact"] as const).map((k) => (
          <a key={k} href={pathFor(lang) + "#" + k} onClick={() => set(false)}>
            {t[k]}
          </a>
        ))}
      </nav>
      <div className="languages" aria-label={t.language} role="group">
        {(["en", "uk"] as const).map((l) => (
          <a
            key={l}
            lang={l}
            hrefLang={l}
            aria-current={lang === l ? "true" : undefined}
            href={pathFor(l, page)}
            onClick={() => {
              document.cookie =
                "lang=" + l + "; path=/; max-age=31536000; SameSite=Lax";
            }}
          >
            {l === "uk" ? "UA" : "EN"}
          </a>
        ))}
      </div>
      <button
        className="md:hidden"
        aria-label={open ? t.close : t.menu}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </div>
  );
}

export function Gallery({ lang }: { lang: Lang }) {
  const t = messages[lang],
    [group, setGroup] = useState<"released" | "active">("released");
  const dialog = useRef<HTMLDialogElement>(null);
  const [item, setItem] = useState<(typeof projects)[number] | null>(null);
  useLayoutEffect(() => {
    if (item) dialog.current?.showModal();
  }, [item]);
  return (
    <MotionConfig reducedMotion="user">
      <section id="projects">
        <div className="flex flex-wrap gap-5 items-center justify-between mb-8">
          <h2>{t.projects}</h2>
          <div className="filters">
            {(["released", "active"] as const).map((k) => (
              <button
                key={k}
                aria-pressed={k === group}
                onClick={() => setGroup(k)}
              >
                {k === group && (
                  <motion.span
                    layoutId="selection"
                    transition={{ duration: 0.22 }}
                  />
                )}
                <i />
                {t[k]}
              </button>
            ))}
          </div>
        </div>
        <div
          className={
            "grid gap-5 " +
            (group === "released" ? "md:grid-cols-3" : "sm:grid-cols-2")
          }
        >
          {projects
            .filter((p) => p.status === group)
            .map((p) => {
              const Icon =
                p.id === "powerpilot"
                  ? BatteryCharging
                  : p.id === "sewmate"
                    ? Scissors
                    : ChartNoAxesColumnIncreasing;
              const info = (
                <>
                  {p.icon ? (
                    <Image
                      src={p.icon}
                      width={68}
                      height={68}
                      alt=""
                      className="appIcon"
                    />
                  ) : (
                    <Icon size={44} color="#b7a2ff" />
                  )}
                  <h3>{p.name}</h3>
                  <p>{p.description[lang]}</p>
                </>
              );
              return group === "active" ? (
                <article key={p.id} className="card active">
                  {info}
                  <small>{t.active}</small>
                </article>
              ) : (
                <button
                  key={p.id}
                  className="card released"
                  aria-haspopup="dialog"
                  onClick={() => setItem(p)}
                >
                  <Image
                    fill
                    sizes="(max-width:767px) 100vw, 410px"
                    src={"/projects/" + p.id + ".webp"}
                    alt=""
                    className="cover"
                    unoptimized
                  />
                  <span className="circle">
                    <ArrowUpRight size={20} />
                  </span>
                  {info}
                </button>
              );
            })}
        </div>
        {item && (
          <dialog
            key={item.id}
            onClose={() => setItem(null)}
            ref={dialog}
            aria-labelledby="app-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) dialog.current?.close();
            }}
          >
            <div className="flex gap-7 items-center flex-col sm:flex-row p-7">
              <button
                className="circle"
                aria-label={t.close}
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
              <Image
                loading="eager"
                src={item.screenshots[0]}
                width={185}
                height={400}
                alt={t.preview + " — " + item.name}
                className="rounded-2xl bg-zinc-900 h-[min(38vh,400px)] sm:h-[min(65vh,400px)] aspect-[185/400] w-auto shrink-0 object-contain"
              />
              <div>
                <h3 id="app-title">{item.name}</h3>
                <p>{item.description[lang]}</p>
                {[
                  [item.appStoreUrl, "App Store"],
                  [item.googlePlayUrl, "Google Play"],
                  [item.websiteUrl, t.website],
                  [item.githubUrl, "GitHub"],
                  [item.privacyPolicyUrl?.[lang], t.privacy],
                ].map(
                  ([url, label]) =>
                    url && (
                      <a key={url} href={url}>
                        {label}
                        <ArrowUpRight size={18} />
                      </a>
                    ),
                )}
              </div>
            </div>
          </dialog>
        )}
      </section>
    </MotionConfig>
  );
}
