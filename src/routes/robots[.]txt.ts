import { createFileRoute } from "@tanstack/react-router";
import { absoluteSiteUrl, siteUrl } from "@/lib/seo";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = [
          "User-agent: *",
          "Allow: /",
          ...(siteUrl ? [`Sitemap: ${absoluteSiteUrl("/sitemap.xml")}`] : []),
          "",
        ].join("\n");
        return new Response(body, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
