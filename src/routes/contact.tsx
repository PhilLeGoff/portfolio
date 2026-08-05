import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Github, Linkedin, MapPin } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { getInitialLang } from "@/lib/locale-server";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  loader: () => getInitialLang(),
  head: ({ loaderData }) => buildSeo("contact", loaderData, "/contact"),
  component: Contact,
});

function Contact() {
  const { t } = useI18n();
  const formspreeId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim();
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const submissionInFlightRef = useRef(false);

  useEffect(() => {
    if (formStatus === "success") successHeadingRef.current?.focus();
  }, [formStatus]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formspreeId || submissionInFlightRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set(
      "_subject",
      `Portfolio opportunity | ${String(data.get("company") || data.get("name"))}`,
    );
    submissionInFlightRef.current = true;
    setFormStatus("submitting");

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error(`Formspree returned ${response.status}`);
      form.reset();
      setFormStatus("success");
    } catch (error) {
      console.error(error);
      setFormStatus("error");
    } finally {
      submissionInFlightRef.current = false;
    }
  }

  const channels = [
    {
      icon: Mail,
      label: "webbyphil65@gmail.com",
      href: "mailto:webbyphil65@gmail.com",
      k: t("contact.ch.email"),
    },
    {
      icon: Github,
      label: "github.com/PhilLeGoff",
      href: "https://github.com/PhilLeGoff",
      k: t("contact.ch.gh"),
    },
    {
      icon: Linkedin,
      label: "linkedin.com/in/philippe-le-goff-35a12319a",
      href: "https://linkedin.com/in/philippe-le-goff-35a12319a",
      k: t("contact.ch.li"),
    },
    { icon: MapPin, label: t("contact.ch.studioVal"), href: undefined, k: t("contact.ch.studio") },
  ];

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow">{t("contact.eyebrow")}</p>
          </div>
          <div className="md:col-span-9">
            <h1 className="display-serif text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] reveal">
              {t("contact.title.a")}{" "}
              <span className="italic text-primary">{t("contact.title.b")}</span>.
            </h1>
            <p
              className="reveal mt-8 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              {t("contact.lede")}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-20 md:grid-cols-12 md:gap-20 md:px-10 md:py-28">
          <div className="md:col-span-7">
            <p className="eyebrow">{t("contact.brief")}</p>
            <h2 className="display-serif mt-5 text-3xl md:text-4xl">{t("contact.briefTitle")}</h2>

            {!formspreeId ? (
              <div className="mt-10 max-w-xl rounded-2xl border border-border bg-surface/60 p-6 md:p-8">
                <p className="text-base leading-relaxed text-foreground/80">
                  {t("contact.fallback")}
                </p>
                <a
                  href="mailto:webbyphil65@gmail.com"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                >
                  <Mail className="h-4 w-4" />
                  {t("contact.fallbackCta")}
                </a>
              </div>
            ) : formStatus === "success" ? (
              <div
                className="mt-10 max-w-xl rounded-2xl border border-primary/35 bg-accent/50 p-6 md:p-8"
                role="status"
                aria-live="polite"
              >
                <h3 ref={successHeadingRef} tabIndex={-1} className="display-serif text-3xl">
                  {t("contact.successTitle")}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  {t("contact.successText")}
                </p>
                <button
                  type="button"
                  onClick={() => setFormStatus("idle")}
                  className="mt-6 rounded-full border border-border-strong px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                >
                  {t("contact.sendAnother")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={formStatus === "submitting"}>
                <div className="pointer-events-none absolute -left-[9999px]" aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input name="_gotcha" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <div className="mt-12 space-y-10">
                  <Field
                    label={t("contact.f.name")}
                    name="name"
                    placeholder={t("contact.f.namePh")}
                  />
                  <Field
                    label={t("contact.f.email")}
                    name="email"
                    type="email"
                    placeholder={t("contact.f.emailPh")}
                  />
                  <Field
                    label={t("contact.f.company")}
                    name="company"
                    placeholder={t("contact.f.companyPh")}
                    required={false}
                  />
                  <FieldArea
                    label={t("contact.f.msg")}
                    name="message"
                    placeholder={t("contact.f.msgPh")}
                  />
                </div>

                {formStatus === "error" && (
                  <p className="mt-6 text-sm text-destructive" role="alert">
                    {t("contact.error")}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="group mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
                >
                  {formStatus === "submitting" ? t("contact.sending") : t("contact.send")}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>

          <aside className="md:col-span-5">
            <p className="eyebrow">{t("contact.direct")}</p>
            <ul className="mt-8 divide-y divide-border/60 border-y border-border/60">
              {channels.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <div className="flex items-center justify-between py-5">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors group-hover:border-primary group-hover:text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {c.k}
                        </p>
                        <p className="mt-1 text-sm">{c.label}</p>
                      </div>
                    </div>
                    {c.href && (
                      <ArrowUpRight className="h-4 w-4 text-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    )}
                  </div>
                );
                return (
                  <li key={c.k}>
                    {c.href ? (
                      <a href={c.href} className="group block">
                        {inner}
                      </a>
                    ) : (
                      <div className="group">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 rounded-2xl border border-border bg-surface/60 p-6">
              <p className="eyebrow">{t("contact.currently")}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {t("contact.currentlyText.a")}{" "}
                <span className="text-primary">{t("contact.currentlyText.b")}</span>
                {t("contact.currentlyText.c")}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-4 block w-full border-0 border-b border-border bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background transition-colors"
      />
    </label>
  );
}

function FieldArea({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="eyebrow">{label}</span>
      <textarea
        name={name}
        required
        rows={5}
        placeholder={placeholder}
        className="mt-4 block w-full resize-none border-0 border-b border-border bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background transition-colors"
      />
    </label>
  );
}
