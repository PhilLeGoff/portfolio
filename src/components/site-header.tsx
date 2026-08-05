import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { LanguageToggle } from "./language-toggle";
import { useI18n } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);
  const { t } = useI18n();

  const nav = [
    { to: "/", label: t("nav.index") },
    { to: "/projects", label: t("nav.projects") },
    { to: "/about", label: t("nav.about") },
    { to: "/contact", label: t("nav.contact") },
  ] as const;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasOpenRef.current) menuButtonRef.current?.focus();
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const navElement = mobileNavRef.current;
    navElement?.querySelector<HTMLElement>("a[href]")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !navElement) return;
      const focusable = [
        menuButtonRef.current,
        ...Array.from(navElement.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")),
      ].filter((item): item is HTMLElement => Boolean(item));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-primary transition-transform duration-500 group-hover:scale-125" />
          <span className="text-sm font-medium tracking-tight">Philippe Le Goff</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className="relative px-3 py-2 text-sm text-foreground/70 transition-colors duration-300 hover:text-foreground"
              >
                <span className={active ? "text-primary" : undefined}>{item.label}</span>
                {active && <span className="absolute inset-x-3 -bottom-px h-px bg-primary" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden text-sm text-foreground/70 transition-colors duration-300 hover:text-primary md:inline-block md:mr-2"
          >
            {t("nav.getInTouch")}
          </Link>
          <LanguageToggle />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors duration-300 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label={t("nav.closeMenu")}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-x-0 bottom-0 top-16 cursor-default bg-foreground/10 backdrop-blur-[2px] md:hidden"
          />
          <nav
            ref={mobileNavRef}
            id="mobile-navigation"
            aria-label={t("nav.mobileNavigation")}
            className="fixed inset-x-0 top-16 border-b border-border bg-background px-6 py-7 shadow-[0_24px_48px_-32px_oklch(0_0_0/0.45)] animate-in fade-in slide-in-from-top-2 duration-300 motion-reduce:animate-none md:hidden"
          >
            <ul className="mx-auto max-w-[1400px] divide-y divide-border/60 border-y border-border/60">
              {nav.map((item) => {
                const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between py-4"
                    >
                      <span
                        className={`display-serif text-[1.75rem] leading-none transition-colors group-hover:text-primary ${
                          active ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        aria-hidden
                        className={`text-lg transition-transform duration-300 group-hover:translate-x-1 ${
                          active ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
