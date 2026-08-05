import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { t } = useI18n();
  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow">{t("footer.colophon")}</p>
            <p className="display-serif mt-6 max-w-md text-3xl leading-[1.1] md:text-4xl">
              {t("footer.available")}{" "}
              <span className="text-primary">{t("footer.availableEmphasis")}</span>.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              <span className="link-underline hover:link-underline-hover">
                {t("footer.startConversation")}
              </span>
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:grid-cols-3">
            <div>
              <p className="eyebrow">{t("footer.sitemap")}</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <Link to="/" className="text-foreground/70 transition-colors hover:text-primary">
                    {t("nav.index")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/projects"
                    className="text-foreground/70 transition-colors hover:text-primary"
                  >
                    {t("nav.projects")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-foreground/70 transition-colors hover:text-primary"
                  >
                    {t("nav.about")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-foreground/70 transition-colors hover:text-primary"
                  >
                    {t("nav.contact")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">{t("footer.elsewhere")}</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href="https://github.com/PhilLeGoff"
                    className="text-foreground/70 transition-colors hover:text-primary"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/philippe-le-goff-35a12319a"
                    className="text-foreground/70 transition-colors hover:text-primary"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:webbyphil65@gmail.com"
                    className="text-foreground/70 transition-colors hover:text-primary"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">{t("footer.studio")}</p>
              <ul className="mt-5 space-y-3 text-sm text-foreground/70">
                <li>{t("footer.location")}</li>
                <li>{t("footer.tz")}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>
            © {year} Philippe Le Goff. {t("footer.rights")}
          </p>
          <p className="font-mono">Full Stack JavaScript / TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
