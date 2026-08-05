import type { Lang } from "./i18n";

type Page = "home" | "projects" | "reflexx" | "about" | "contact";

const copy: Record<Lang, Record<Page, { title: string; description: string }>> = {
  en: {
    home: {
      title: "Philippe Le Goff | Full Stack Developer Open to Opportunities",
      description:
        "Full Stack JavaScript and TypeScript developer near Lyon, currently looking for a Full Stack web and/or mobile role.",
    },
    projects: {
      title: "Projects — Philippe Le Goff",
      description:
        "Selected Full Stack web and mobile work by Philippe Le Goff, currently open to job opportunities.",
    },
    reflexx: {
      title: "Reflexx — Merchant loyalty platform · Philippe Le Goff",
      description:
        "A merchant dashboard and mobile companion for loyalty, rewards, campaigns, statistics, and customer engagement.",
    },
    about: {
      title: "About — Philippe Le Goff",
      description:
        "Meet Philippe Le Goff, a Full Stack JavaScript and TypeScript developer near Lyon looking for a web and/or mobile role.",
    },
    contact: {
      title: "Contact — Philippe Le Goff",
      description:
        "Contact Philippe Le Goff about Full Stack web and/or mobile JavaScript and TypeScript opportunities.",
    },
  },
  fr: {
    home: {
      title: "Philippe Le Goff | Développeur Full Stack en recherche d'un poste",
      description:
        "Développeur Full Stack JavaScript et TypeScript près de Lyon, à la recherche d'un poste web et/ou mobile.",
    },
    projects: {
      title: "Projets — Philippe Le Goff",
      description:
        "Une sélection de projets web et mobile Full Stack de Philippe Le Goff, actuellement en recherche d'un poste.",
    },
    reflexx: {
      title: "Reflexx — Plateforme de fidélité commerçant · Philippe Le Goff",
      description:
        "Un dashboard marchand et une application mobile pour la fidélité, les récompenses, les campagnes et l'engagement client.",
    },
    about: {
      title: "À propos — Philippe Le Goff",
      description:
        "Découvrez Philippe Le Goff, développeur Full Stack JavaScript et TypeScript près de Lyon, en recherche d'un poste web et/ou mobile.",
    },
    contact: {
      title: "Contact — Philippe Le Goff",
      description:
        "Contactez Philippe Le Goff au sujet d'un poste Full Stack web et/ou mobile en JavaScript et TypeScript.",
    },
  },
};

export const siteUrl = (() => {
  const raw = import.meta.env.VITE_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return undefined;
    return `${parsed.origin}${parsed.pathname.replace(/\/+$/, "")}`;
  } catch {
    return undefined;
  }
})();

export function absoluteSiteUrl(path: string) {
  return siteUrl ? new URL(path.replace(/^\//, ""), `${siteUrl}/`).toString() : undefined;
}

export function buildSeo(page: Page, lang: Lang, path: string) {
  const pageCopy = copy[lang][page];
  const canonical = absoluteSiteUrl(path);
  const shareImage = absoluteSiteUrl("/og-image.png");
  return {
    meta: [
      { title: pageCopy.title },
      { name: "description", content: pageCopy.description },
      { property: "og:title", content: pageCopy.title },
      { property: "og:description", content: pageCopy.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageCopy.title },
      { name: "twitter:description", content: pageCopy.description },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      ...(shareImage
        ? [
            { property: "og:image", content: shareImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: shareImage },
          ]
        : []),
    ],
    links: canonical ? [{ rel: "canonical", href: canonical }] : [],
  };
}
