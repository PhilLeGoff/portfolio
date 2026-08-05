import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "../lib/theme";
import { I18nProvider, useI18n } from "../lib/i18n";
import { getInitialLang } from "../lib/locale-server";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { portfolioFonts, portfolioFontVariables } from "../lib/portfolio-fonts";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-serif mt-6 text-6xl">Page not found.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you're looking for has moved or never existed.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          <span className="link-underline hover:link-underline-hover">Return home</span>
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display-serif mt-6 text-4xl">This page didn't load.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          You can retry, or head back to the index.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const themeInitScript = `(function(){try{var s=localStorage.getItem('plg-theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s==='dark'||s==='light'?s:(m?'dark':'light');if(t==='dark')document.documentElement.classList.add('dark');document.documentElement.style.colorScheme=t;}catch(e){}})();`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: () => getInitialLang(),
  head: () => {
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "author", content: "Philippe Le Goff" },
      ],
      links: [
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: portfolioFonts.googleFontsHref,
        },
      ],
      scripts: [{ children: themeInitScript }],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const initialLang = Route.useLoaderData();
  return (
    <html lang={initialLang} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body style={portfolioFontVariables}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const initialLang = Route.useLoaderData();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nProvider initialLang={initialLang}>
          <div className="flex min-h-screen flex-col">
            <SkipLink />
            <SiteHeader />
            <main id="main-content" tabIndex={-1} className="flex-1">
              <Outlet />
            </main>
            <SiteFooter />
          </div>
        </I18nProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main-content" className="skip-link">
      {t("a11y.skip")}
    </a>
  );
}
