import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { ReflexxThemeImage } from "@/components/reflexx-theme-image";
import { useI18n } from "@/lib/i18n";
import { getInitialLang } from "@/lib/locale-server";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: () => getInitialLang(),
  head: ({ loaderData }) => buildSeo("home", loaderData, "/"),
  component: Home,
});

function Home() {
  const { t } = useI18n();

  const featured = [
    {
      slug: "reflexx",
      index: "01",
      title: t("projects.p1.title"),
      summary: t("projects.p1.summary"),
      tags: ["Product", "Dashboard", "Mobile"],
      year: "2025",
      href: "/projects/reflexx" as const,
    },
  ];

  const approach = [
    { n: "I.", t: t("home.approach.1.t"), d: t("home.approach.1.d") },
    { n: "II.", t: t("home.approach.2.t"), d: t("home.approach.2.d") },
    { n: "III.", t: t("home.approach.3.t"), d: t("home.approach.3.d") },
    { n: "IV.", t: t("home.approach.4.t"), d: t("home.approach.4.d") },
  ];

  return (
    <>
      <section className="relative">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 pb-24 pt-16 md:px-10 md:pt-24 lg:grid-cols-12 lg:gap-16 lg:pt-32">
          <div className="lg:col-span-7 lg:pt-8">
            <div className="reveal-soft flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="eyebrow">{t("home.edition")}</p>
            </div>

            <h1 className="reveal display-serif mt-10 text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.98]">
              {t("home.title.a")} <span className="italic text-primary">{t("home.title.b")}</span>.
              <br />
              {t("home.title.c")} <span className="italic text-primary">{t("home.title.d")}</span>.
            </h1>

            <p
              className="reveal mt-8 max-w-xl text-base leading-relaxed text-foreground/70 md:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              {t("home.lede")}
            </p>

            <div
              className="reveal mt-10 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform duration-300 hover:-translate-y-0.5"
              >
                {t("home.cta.contact")}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="https://linkedin.com/in/philippe-le-goff-35a12319a"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-3 text-sm font-medium transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center px-3 py-3 text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
              >
                <span className="link-underline hover:link-underline-hover">
                  {t("home.cta.view")}
                </span>
              </Link>
            </div>

            <div
              className="reveal mt-20 grid grid-cols-3 gap-8 border-t border-border/60 pt-8"
              style={{ animationDelay: "360ms" }}
            >
              <div>
                <p className="eyebrow">{t("home.meta.name")}</p>
                <p className="mt-3 text-sm font-medium">Philippe Le Goff</p>
              </div>
              <div>
                <p className="eyebrow">{t("home.meta.role")}</p>
                <p className="mt-3 text-sm font-medium">{t("home.meta.roleVal")}</p>
              </div>
              <div>
                <p className="eyebrow">{t("home.meta.based")}</p>
                <p className="mt-3 text-sm font-medium">{t("home.meta.basedVal")}</p>
              </div>
            </div>
          </div>

          <div className="reveal-soft lg:col-span-5" style={{ animationDelay: "300ms" }}>
            <div className="relative mx-auto max-w-[360px] lg:mt-2">
              <div className="absolute -left-5 top-10 hidden h-[72%] w-px bg-primary/55 md:block" />
              <div className="absolute -right-6 bottom-16 hidden h-24 w-12 border-y border-r border-primary/35 md:block" />

              <figure className="relative overflow-hidden rounded-[30px] border border-border/70 bg-surface p-2 shadow-[0_24px_70px_-48px_var(--color-foreground)]">
                <div className="relative overflow-hidden rounded-[22px] bg-muted">
                  <img
                    src="/profile.png"
                    alt="Philippe Le Goff — portrait"
                    width={360}
                    height={450}
                    className="aspect-[4/5] w-full object-cover object-center grayscale-[0.2] sepia-[0.18] saturate-[0.72] contrast-[1.06] transition duration-[1200ms] ease-out hover:scale-[1.015] hover:grayscale-0 hover:saturate-100 dark:brightness-[0.88] dark:contrast-[1.08]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-primary/12 mix-blend-multiply dark:bg-primary/18 dark:mix-blend-screen" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-surface/10" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-background/45" />
                </div>
              </figure>

              <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">{t("home.portrait")}</span>
                <span className="font-mono">2026 — FR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="flex items-end justify-between gap-8 border-b border-border/60 pb-8">
          <div>
            <p className="eyebrow">{t("home.work.eyebrow")}</p>
            <h2 className="display-serif mt-5 text-4xl md:text-5xl">
              {t("home.work.title.a")}{" "}
              <span className="italic text-primary">{t("home.work.title.b")}</span>.
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden text-sm font-medium md:inline-flex md:items-center md:gap-2"
          >
            <span className="link-underline hover:link-underline-hover">{t("home.work.all")}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <ul className="mt-12 space-y-24 md:space-y-32">
          {featured.map((p, i) => (
            <li key={p.slug}>
              <Link to={p.href} className="group block">
                <div
                  className={`grid items-center gap-10 md:grid-cols-12 md:gap-14 ${i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
                >
                  <div className="md:col-span-7">
                    <div className="relative overflow-hidden rounded-2xl bg-surface">
                      <ReflexxThemeImage
                        alt={`${p.title} — preview`}
                        loading="lazy"
                        className="aspect-[3/2] w-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="font-mono">{p.index}</span>
                      <span className="h-px w-8 bg-border" />
                      <span className="font-mono">{p.year}</span>
                    </div>
                    <h3 className="display-serif mt-5 text-4xl leading-[1.05] md:text-5xl">
                      {p.title}
                    </h3>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/70">
                      {p.summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border px-3 py-1 text-xs text-foreground/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      <span className="link-underline group-hover:link-underline-hover">
                        {t("home.work.read")}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border/60 bg-surface/40">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow">{t("home.approach.eyebrow")}</p>
              <h2 className="display-serif mt-5 text-4xl md:text-5xl">
                {t("home.approach.title.a")}{" "}
                <span className="italic text-primary">{t("home.approach.title.b")}</span>.
              </h2>
            </div>
            <div className="grid gap-10 md:col-span-7 md:grid-cols-2">
              {approach.map((b) => (
                <div key={b.n}>
                  <p className="font-mono text-xs text-primary">{b.n}</p>
                  <h3 className="mt-3 text-base font-medium">{b.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">{t("home.cta.eyebrow")}</p>
            <h2 className="display-serif mt-5 text-5xl leading-[1.02] md:text-7xl">
              {t("home.cta.title.a")}{" "}
              <span className="italic text-primary">{t("home.cta.title.b")}</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              {t("home.cta.start")}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
