import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ReflexxThemeImage } from "@/components/reflexx-theme-image";
import teamuppWebsite from "@/assets/teamupp-website.webp";
import { useI18n } from "@/lib/i18n";
import { getInitialLang } from "@/lib/locale-server";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/projects/")({
  loader: () => getInitialLang(),
  head: ({ loaderData }) => buildSeo("projects", loaderData, "/projects"),
  component: Projects,
});

function Projects() {
  const { t } = useI18n();
  const projects = [
    {
      slug: "reflexx",
      index: "01",
      title: t("projects.p1.title"),
      summary: t("projects.p1.summary"),
      role: t("projects.p1.role"),
      tags: ["Flutter", "Angular", "Node.js"],
      year: "2025",
      href: "/projects/reflexx" as const,
    },
  ];

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">{t("projects.eyebrow")}</p>
          </div>
          <div className="md:col-span-9">
            <h1 className="display-serif text-[clamp(2.5rem,6vw,5rem)] leading-[1] reveal">
              {t("projects.title.a")}{" "}
              <span className="italic text-primary">{t("projects.title.b")}</span>.
            </h1>
            <p
              className="reveal mt-8 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              {t("projects.lede")}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60">
        <ul className="mx-auto max-w-[1400px] divide-y divide-border/60 px-6 md:px-10">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                to={p.href}
                className="group grid gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-16"
              >
                <div className="md:col-span-1">
                  <p className="font-mono text-xs text-muted-foreground">{p.index}</p>
                </div>
                <div className="md:col-span-4">
                  <div className="relative overflow-hidden rounded-xl bg-surface">
                    <ReflexxThemeImage
                      alt={`${p.title} preview`}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-contain"
                    />
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-mono">{p.year}</span>
                    <span className="h-px w-6 bg-border" />
                    <span>{p.role}</span>
                  </div>
                  <h2 className="display-serif mt-4 text-3xl md:text-4xl">{p.title}</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/70 md:text-base">
                    {p.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs text-foreground/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-start justify-end md:col-span-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                    <span className="link-underline group-hover:link-underline-hover">
                      {t("projects.open")}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}

          <li>
            <article className="grid gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-16">
              <div className="md:col-span-1">
                <p className="font-mono text-xs text-muted-foreground">02</p>
              </div>
              <div className="md:col-span-4">
                <div className="overflow-hidden rounded-xl bg-surface">
                  <img
                    src={teamuppWebsite}
                    alt="TEAMUPP official website showing its employee challenge mobile application"
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-mono">{t("projects.p2.year")}</span>
                  <span className="h-px w-6 bg-border" />
                  <span>{t("projects.p2.role")}</span>
                </div>
                <h2 className="display-serif mt-4 text-3xl md:text-4xl">TEAMUPP</h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/70 md:text-base">
                  {t("projects.p2.summary")}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["React.js", "React Native", "Node.js"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-start justify-end md:col-span-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {t("projects.p2.overview")}
                </span>
              </div>
            </article>
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">{t("projects.engagement")}</p>
            <h2 className="display-serif mt-5 text-4xl md:text-5xl">
              {t("projects.engagement.title.a")}{" "}
              <span className="italic text-primary">{t("projects.engagement.title.b")}</span>.
            </h2>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full border border-border-strong px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              {t("home.cta.start")}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
