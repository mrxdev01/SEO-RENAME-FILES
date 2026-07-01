import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { BLOG_POSTS } from "@/lib/blog-posts";

const BASE_URL = "https://renameseofiles.in";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const lastmod = new Date().toISOString().slice(0, 10);
        const urls = [
          { path: "/", changefreq: "weekly", priority: "1.0", lastmod },
          { path: "/image-seo-renamer", changefreq: "weekly", priority: "0.9", lastmod },
          { path: "/seo-filename-generator", changefreq: "weekly", priority: "0.9", lastmod },
          { path: "/rename-images-for-seo", changefreq: "weekly", priority: "0.9", lastmod },
          { path: "/bulk-file-renamer", changefreq: "weekly", priority: "0.9", lastmod },
          { path: "/free-seo-file-renamer", changefreq: "weekly", priority: "0.9", lastmod },
          { path: "/how-it-works", changefreq: "monthly", priority: "0.8", lastmod },
          { path: "/seo-guide", changefreq: "monthly", priority: "0.8", lastmod },
          { path: "/faq", changefreq: "monthly", priority: "0.7", lastmod },
          { path: "/about", changefreq: "monthly", priority: "0.6", lastmod },
          { path: "/contact", changefreq: "yearly", priority: "0.5", lastmod },
          { path: "/privacy", changefreq: "yearly", priority: "0.4", lastmod },
          { path: "/terms", changefreq: "yearly", priority: "0.4", lastmod },
          { path: "/disclaimer", changefreq: "yearly", priority: "0.4", lastmod },
          { path: "/cookies", changefreq: "yearly", priority: "0.4", lastmod },
          { path: "/refund", changefreq: "yearly", priority: "0.3", lastmod },
          { path: "/blog", changefreq: "weekly", priority: "0.8", lastmod },
          ...BLOG_POSTS.map((p) => ({
            path: `/blog/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
            lastmod: p.datePublished,
          })),
        ];
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls.map(
            (u) =>
              `  <url><loc>${BASE_URL}${u.path}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
          ),
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
