import type { CSSProperties } from "react";

export const portfolioFonts = {
  sans: `"Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`,
  serif: `"Instrument Serif", ui-serif, Georgia, serif`,
  mono: `"Geist Mono", ui-monospace, "SF Mono", monospace`,
  googleFontsHref:
    "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
} as const;

export const portfolioFontVariables = {
  "--portfolio-font-sans": portfolioFonts.sans,
  "--portfolio-font-serif": portfolioFonts.serif,
  "--portfolio-font-mono": portfolioFonts.mono,
} as CSSProperties;
