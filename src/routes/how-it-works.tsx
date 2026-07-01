import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "How the SEO Image & File Renamer Works — Step-by-Step Guide";
const DESC =
  "Learn how to bulk rename images and files with custom SEO keywords in 3 steps. Intent-aware, Google-safe filenames generated 100% in your browser.";
const URL = "https://renameseofiles.in/how-it-works";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "how to rename images for SEO, bulk image rename tutorial, keyword image renamer steps, SEO file naming guide",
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
              "@type": "HowTo",
              name: "How to bulk rename images and files for SEO",
              description: DESC,
              step: [
                { "@type": "HowToStep", position: 1, name: "Drop your files", text: "Drag and drop a batch of images or files into the uploader. Everything stays in your browser." },
                { "@type": "HowToStep", position: 2, name: "Add SEO keywords", text: "Paste keywords or upload a .txt file. Only your keywords are used — nothing is invented." },
                { "@type": "HowToStep", position: 3, name: "Download renamed batch", text: "Get clean, intent-aware, Google-safe filenames as a ZIP plus an alt-text CSV." },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
                { "@type": "ListItem", position: 2, name: "How it works", item: URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">How the SEO Renamer works</h1>
      <p className="mt-4 text-lg text-muted-foreground">{DESC}</p>

      <ol className="mt-10 space-y-8">
        <li>
          <h2 className="text-2xl font-semibold">1. Drop your files</h2>
          <p className="mt-2 text-muted-foreground">
            Drag and drop any number of images or files. Processing runs locally in your browser —
            nothing is ever uploaded to a server.
          </p>
        </li>
        <li>
          <h2 className="text-2xl font-semibold">2. Add your SEO keywords</h2>
          <p className="mt-2 text-muted-foreground">
            Paste keywords into the textarea or upload a <code>.txt</code> file (one keyword per line).
            The tool detects intent — product, audience, material, style, use-case — and combines them
            naturally. No spammy filler like "best", "cheap", or "buy" is ever added.
          </p>
        </li>
        <li>
          <h2 className="text-2xl font-semibold">3. Download as ZIP + CSV</h2>
          <p className="mt-2 text-muted-foreground">
            Get every file renamed with a unique, Google-safe slug, plus an alt-text CSV ready to
            paste into your CMS or e-commerce platform.
          </p>
        </li>
      </ol>

      <div className="mt-12">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Try the free renamer →
        </Link>
      </div>
    </main>
  );
}
