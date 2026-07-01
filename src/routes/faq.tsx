import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "FAQ — Free Bulk Image & File Renamer Questions Answered";
const DESC =
  "Answers about the free SEO bulk image renamer: privacy, file limits, supported formats, keyword rules, alt-text CSV, and Google ranking expectations.";
const URL = "https://renameseofiles.in/faq";

const QA = [
  { q: "Is the bulk image renamer really free and unlimited?", a: "Yes. No signup, no quota, no watermark. Rename as many images and files as your browser can handle." },
  { q: "Are my files uploaded to a server?", a: "No. Every file is processed locally in your browser. Nothing is sent to us or any third party." },
  { q: "What file formats are supported?", a: "Any file type — JPG, PNG, WebP, AVIF, PDF, DOCX, MP4, etc. Renaming is format-agnostic." },
  { q: "What keyword formats can I paste?", a: "Comma-separated, newline-separated, or a .txt file. One keyword or phrase per line works best." },
  { q: "Will this guarantee Google ranking?", a: "No tool can guarantee rankings. Good filenames help search engines understand images — they are one signal among many." },
  { q: "Do you add words like 'best' or 'buy' to my filenames?", a: "Never. We only use the keywords you provide. No spammy filler is ever invented." },
  { q: "Can I download an alt-text CSV?", a: "Yes. Every batch generates a CSV with file → suggested alt text mapping, ready for your CMS." },
];

export const Route = createFileRoute("/faq")({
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
          "@graph": [
            {
              "@type": "FAQPage",
              mainEntity: QA.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
                { "@type": "ListItem", position: 2, name: "FAQ", item: URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Frequently asked questions</h1>
      <p className="mt-4 text-lg text-muted-foreground">{DESC}</p>

      <dl className="mt-10 space-y-8">
        {QA.map((item) => (
          <div key={item.q}>
            <dt className="text-xl font-semibold">{item.q}</dt>
            <dd className="mt-2 text-muted-foreground">{item.a}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
