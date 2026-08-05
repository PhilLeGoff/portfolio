import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import aboutVisual from "@/assets/about-workspace.webp";
import { useI18n } from "@/lib/i18n";
import { getInitialLang } from "@/lib/locale-server";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  loader: () => getInitialLang(),
  head: ({ loaderData }) => buildSeo("about", loaderData, "/about"),
  component: About,
});

function About() {
  const { t } = useI18n();
  const timeline = [
    { year: t("about.tl.1.year"), t: t("about.tl.1.t"), d: t("about.tl.1.d") },
    { year: t("about.tl.2.year"), t: t("about.tl.2.t"), d: t("about.tl.2.d") },
    { year: t("about.tl.3.year"), t: t("about.tl.3.t"), d: t("about.tl.3.d") },
  ];
  const stack = [
    { group: t("about.stack.languages"), items: ["TypeScript", "JavaScript", "Python"] },
    {
      group: t("about.stack.frameworks"),
      items: ["React.js", "React Native", "Angular", "Flutter"],
    },
    {
      group: t("about.stack.backend"),
      items: ["Node.js", "Express.js", "PostgreSQL", "SQL / NoSQL"],
    },
    { group: t("about.stack.testing"), items: ["Vitest", "Playwright"] },
    {
      group: t("about.stack.delivery"),
      items: ["Git", "GitHub Actions", "Docker", "Linux"],
    },
    { group: t("about.stack.practice"), items: t("about.stack.practice.items").split(", ") },
  ];

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">{t("about.eyebrow")}</p>
          </div>
          <div className="md:col-span-9">
            <h1 className="display-serif text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1] reveal">
              {t("about.title.a")} <span className="italic text-primary">{t("about.title.b")}</span>
              .
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <div className="space-y-6 text-base leading-relaxed text-foreground/80 md:text-lg">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
            </div>
          </div>

          <aside className="md:col-span-5 md:row-span-3">
            <div className="sticky top-24">
              <div className="overflow-hidden rounded-2xl bg-surface">
                <img
                  src={aboutVisual}
                  alt="Full Stack developer workspace with laptop, mobile interface, and wireframe sketches"
                  width={1122}
                  height={1402}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="eyebrow">{t("about.based")}</p>
                  <p className="mt-2 text-foreground/80">{t("about.basedVal")}</p>
                </div>
                <div>
                  <p className="eyebrow">{t("about.languages")}</p>
                  <p className="mt-2 text-foreground/80">{t("about.languagesVal")}</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="rounded-2xl border border-border/60 bg-surface/40 p-6 md:col-span-7 md:p-8">
            <p className="eyebrow">{t("about.currentFocus")}</p>
            <p className="mt-5 text-base leading-relaxed text-foreground/80 md:text-lg">
              {t("about.p3")}
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:col-span-7">
            {stack.map((s) => (
              <div key={s.group}>
                <p className="eyebrow">{s.group}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">{t("about.timeline")}</p>
            <h2 className="display-serif mt-5 text-4xl leading-[1.05] md:text-5xl">
              {t("about.timeline.title.a")}{" "}
              <span className="italic text-primary">{t("about.timeline.title.b")}</span>.
            </h2>
          </div>
          <ol className="md:col-span-8">
            {timeline.map((item, i) => (
              <li
                key={item.year}
                className={`grid gap-6 py-8 sm:grid-cols-12 ${i !== timeline.length - 1 ? "border-b border-border/60" : ""}`}
              >
                <div className="sm:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {item.year}
                  </p>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-lg font-medium">{item.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-end md:px-10 md:py-24">
          <h2 className="display-serif text-4xl leading-[1.05] md:text-6xl">
            {t("about.cta.a")} <span className="italic text-primary">{t("about.cta.b")}</span>.
          </h2>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            {t("about.cta.btn")}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
