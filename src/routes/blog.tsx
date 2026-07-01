import { createFileRoute, Link } from "@tanstack/react-router";
import { BLOG_POSTS } from "@/lib/blog-posts";
import brandLogo from "@/assets/brand-logo.png.asset.json";
import blogOg from "@/assets/blog-og-cover.jpg";

const TITLE = "SEO File Renaming Blog — Filename & Image SEO Guides";
const DESC =
  "Practical guides on SEO file renaming, image SEO, WordPress and Shopify image workflows, and bulk renaming techniques that actually move rankings.";
const URL = "https://renameseofiles.in/blog";
const OG = `https://renameseofiles.in${blogOg}`;

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              url: URL,
              name: "Rename SEO Files Blog",
              description: DESC,
              publisher: { "@type": "Organization", name: "Rename SEO Files", url: "https://renameseofiles.in/" },
              blogPost: BLOG_POSTS.map((p) => ({
                "@type": "BlogPosting",
                headline: p.title,
                description: p.description,
                url: `https://renameseofiles.in/blog/${p.slug}`,
                datePublished: p.datePublished,
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
                { "@type": "ListItem", position: 2, name: "Blog", item: URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/60 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2" aria-label="Home">
            <img src={brandLogo.url} alt="Rename SEO Files logo" width={200} height={100} className="h-12 w-auto object-contain" loading="eager" />
          </Link>
          <Link to="/" className="text-sm font-medium text-accent">Free tool →</Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">SEO file renaming blog</h1>
        <p className="mt-4 text-lg text-muted-foreground">{DESC}</p>

        <ul className="mt-12 space-y-8">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="border-b pb-8 last:border-b-0">
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">{post.tag}</span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-muted-foreground">{post.description}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(post.datePublished).toLocaleDateString("en-IN", { dateStyle: "long" })} · {post.readingMinutes} min read
              </p>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t bg-card/40">
        <div className="mx-auto max-w-3xl px-4 py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rename SEO Files
        </div>
      </footer>
    </div>
  );
}
