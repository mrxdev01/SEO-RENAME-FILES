import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "SEO Image Filename Guide — Best Practices for Google Ranking 2026";
const DESC =
  "Modern, Google-safe SEO filename rules: hyphen-separated, lowercase, intent-rich, no keyword stuffing. The exact naming method our free bulk renamer applies.";
const URL = "https://renameseofiles.in/seo-guide";

export const Route = createFileRoute("/seo-guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "SEO image filename best practices, image SEO 2026, how to name images for Google, image filename for ranking, descriptive image filenames",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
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
              "@type": "Article",
              headline: TITLE,
              description: DESC,
              mainEntityOfPage: URL,
              author: { "@type": "Organization", name: "Rename SEO Files" },
              publisher: { "@type": "Organization", name: "Rename SEO Files" },
              datePublished: "2026-06-21",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
                { "@type": "ListItem", position: 2, name: "SEO Filename Guide", item: URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">SEO image filename guide</h1>
      <p className="mt-4 text-lg text-muted-foreground">{DESC}</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>Why filenames matter for image SEO</h2>
        <p>
          Google uses the filename as one of the strongest descriptive signals for an image — along
          with surrounding text and alt attributes. <code>IMG_8423.jpg</code> tells search engines
          nothing; <code>printed-cotton-shirt-for-men.jpg</code> tells them everything.
        </p>

        <h2>The 7 rules our renamer follows</h2>
        <ol>
          <li>Lowercase only — case-insensitive matching, no broken URLs.</li>
          <li>Hyphens between words, never underscores or spaces.</li>
          <li>Intent-aware order: product → material → style → audience → use-case.</li>
          <li>No keyword stuffing — connectors like "for" and "with" only survive when grammatical.</li>
          <li>No invented words. Only the keywords you provide are used.</li>
          <li>Dangling qualifiers ("full", "slim", "printed") trimmed if nothing anchors them.</li>
          <li>Short slugs — typically under 60 characters, well under Google's URL preference.</li>
        </ol>

        <h2>What we never do</h2>
        <ul>
          <li>No "best", "cheap", "buy", "online" filler unless you provided it.</li>
          <li>No guaranteed-ranking promises — only clean, descriptive filenames.</li>
          <li>No upload of your files — the entire renamer runs in your browser.</li>
        </ul>
      </section>

      <div className="mt-12">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Rename your images now →
        </Link>
      </div>
    </main>
  );
}
