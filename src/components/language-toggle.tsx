import { useI18n } from "@/lib/i18n";

export function LanguageToggle() {
  const { lang, toggle } = useI18n();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === "en" ? "Passer en français" : "Switch to English"}
      title={lang === "en" ? "Français" : "English"}
      className="inline-flex h-9 items-center justify-center rounded-full border border-border px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className={lang === "en" ? "text-primary" : ""}>EN</span>
      <span className="mx-1.5 text-foreground/30">/</span>
      <span className={lang === "fr" ? "text-primary" : ""}>FR</span>
    </button>
  );
}
