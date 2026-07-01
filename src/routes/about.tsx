import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "About Rename SEO Files — Free Bulk Image & File Renamer Tool";
const DESC =
  "About renameseofiles.in — a free, in-browser bulk image and file renamer built to help creators, sellers, and SEOs ship Google-friendly filenames in seconds.";
const URL = "https://renameseofiles.in/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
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
          "@type": "AboutPage",
          name: TITLE,
          description: DESC,
          url: URL,
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">About Rename SEO Files</h1>
      <p className="mt-4 text-lg text-muted-foreground">{DESC}</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>Our mission</h2>
        <p>
          Most images on the web ship with names like <code>IMG_8423.jpg</code> — invisible to
          Google and useless for ranking. We built Rename SEO Files to fix that in seconds, for
          everyone, for free, without sending a single file to a server.
        </p>

        <h2>Who it's for</h2>
        <ul>
          <li>E-commerce sellers preparing product photos for Shopify, Amazon, or WooCommerce.</li>
          <li>Bloggers and content writers cleaning up media libraries before publishing.</li>
          <li>SEO professionals auditing image-SEO across hundreds of pages.</li>
          <li>Photographers and designers delivering web-ready assets to clients.</li>
        </ul>

        <h2>How we're different</h2>
        <ul>
          <li><strong>100% in-browser:</strong> nothing is uploaded. Your files never leave your device.</li>
          <li><strong>Intent-aware:</strong> keywords are classified (product, audience, material, style, use-case) and combined naturally.</li>
          <li><strong>No spam:</strong> we never inject "best", "cheap", or "buy" — only the keywords you supply.</li>
          <li><strong>Free forever:</strong> no signup, no quota, no watermark.</li>
        </ul>

        <h2>Contact</h2>
        <p>
          Questions, feedback, or partnership ideas? Email <a href="mailto:ytpremium4344@gmail.com">ytpremium4344@gmail.com</a>
          {" "}or visit our <Link to="/contact">contact page</Link>.
        </p>
      </section>
    </main>
  );
}
