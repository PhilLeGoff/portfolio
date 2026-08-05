import { createFileRoute } from "@tanstack/react-router";
import { absoluteSiteUrl, siteUrl } from "@/lib/seo";

const paths = ["/", "/projects", "/projects/reflexx", "/about", "/contact"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        if (!siteUrl) return new Response("Not found", { status: 404 });
        const urls = paths
          .map((path) => `  <url><loc>${absoluteSiteUrl(path)}</loc></url>`)
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
