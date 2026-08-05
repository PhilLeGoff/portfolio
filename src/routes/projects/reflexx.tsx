import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import reflexxDashboardLight from "@/assets/reflexx-dashboard-device-light.webp";
import reflexxDashboardDark from "@/assets/reflexx-dashboard-device-dark.webp";
import reflexxMobileLight from "@/assets/reflexx-mobile-device-light.webp";
import reflexxMobileDark from "@/assets/reflexx-mobile-device-dark.webp";
import { useI18n } from "@/lib/i18n";
import { getInitialLang } from "@/lib/locale-server";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/projects/reflexx")({
  loader: () => getInitialLang(),
  head: ({ loaderData }) => buildSeo("reflexx", loaderData, "/projects/reflexx"),
  component: ReflexxCase,
});

function ReflexxCase() {
  const { t } = useI18n();
  const meta = [
    { l: t("rf.meta.year"), v: "2025" },
    { l: t("rf.meta.role"), v: t("rf.meta.roleVal") },
    { l: t("rf.meta.surfaces"), v: "Web · iOS · Android" },
    { l: t("rf.meta.stack"), v: "TypeScript · React · React Native · Node" },
  ];
  const blocks = [
    { n: t("rf.challenge"), t: t("rf.challenge.t"), d: t("rf.challenge.d") },
    { n: t("rf.solution"), t: t("rf.solution.t"), d: t("rf.solution.d") },
    { n: t("rf.outcome"), t: t("rf.outcome.t"), d: t("rf.outcome.d") },
  ];

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-6 pb-12 pt-14 md:px-10 md:pt-24">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          <span aria-hidden>←</span>
          <span className="font-mono uppercase tracking-[0.18em]">{t("rf.allProjects")}</span>
        </Link>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">{t("rf.eyebrow")}</p>
          </div>
          <div className="md:col-span-9">
            <h1 className="display-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] reveal">
              <span className="italic text-primary">{t("rf.title.a")}</span>
              {t("rf.title.b")}
            </h1>
            <p
              className="reveal mt-8 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              {t("rf.lede")}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-6 border-y border-border/60 py-8 sm:grid-cols-2 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.l}>
              <p className="eyebrow">{m.l}</p>
              <p className="mt-3 text-sm font-medium">{m.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pt-12 md:px-10 md:pt-20">
        <div>
          <ThemeShowcase
            lightSrc={reflexxDashboardLight}
            darkSrc={reflexxDashboardDark}
            alt="Reflexx merchant dashboard overview showing loyalty, campaign, and engagement data"
            loading="eager"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
        <p className="mt-4 text-xs text-muted-foreground font-mono">{t("rf.fig1")}</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">{t("rf.overview")}</p>
          </div>
          <div className="md:col-span-8">
            <p className="display-serif text-3xl leading-[1.15] md:text-4xl">
              {t("rf.overview.lede")}
            </p>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs text-primary">{t("rf.role.title")}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">{t("rf.role.d")}</p>
              </div>
              <div>
                <p className="font-mono text-xs text-primary">{t("rf.tech.title")}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-foreground/70">
                  <li>TypeScript, React, Next.js</li>
                  <li>React Native (iOS & Android)</li>
                  <li>Node.js, PostgreSQL, Redis</li>
                  <li>Stripe, Resend, OpenAI</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="eyebrow">{t("rf.companion.eyebrow")}</p>
              <h2 className="display-serif mt-5 text-4xl leading-[1.05] md:text-5xl">
                {t("rf.companion.title.a")}{" "}
                <span className="italic text-primary">{t("rf.companion.title.b")}</span>
                {t("rf.companion.title.c")}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/70">
                {t("rf.companion.d")}
              </p>
            </div>
            <div className="md:col-span-7">
              <div>
                <ThemeShowcase
                  lightSrc={reflexxMobileLight}
                  darkSrc={reflexxMobileDark}
                  alt="Reflexx mobile loyalty companion showing the customer rewards experience"
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <p className="mt-4 text-xs text-muted-foreground font-mono">{t("rf.fig2")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-16 md:grid-cols-3 md:gap-12">
          {blocks.map((b) => (
            <div key={b.n} className="border-t border-border-strong pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{b.n}</p>
              <h3 className="display-serif mt-5 text-2xl leading-[1.15] md:text-3xl">{b.t}</h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <Link to="/projects" className="group block">
          <p className="eyebrow">{t("rf.next")}</p>
          <div className="mt-4 flex items-end justify-between gap-6">
            <h2 className="display-serif text-4xl leading-[1.05] md:text-6xl">
              {t("rf.next.title.a")}{" "}
              <span className="italic text-primary">{t("rf.next.title.b")}</span>.
            </h2>
            <ArrowUpRight className="h-7 w-7 shrink-0 text-primary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </Link>
      </section>
    </>
  );
}

function ThemeShowcase({
  lightSrc,
  darkSrc,
  alt,
  loading,
  className,
}: {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  loading: "eager" | "lazy";
  className: string;
}) {
  return (
    <>
      <img
        src={lightSrc}
        alt={alt}
        width={1536}
        height={1024}
        loading={loading}
        className={`${className} dark:hidden`}
      />
      <img
        src={darkSrc}
        alt={alt}
        width={1536}
        height={1024}
        loading={loading}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
