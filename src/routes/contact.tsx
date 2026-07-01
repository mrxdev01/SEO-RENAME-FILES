import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Contact Us — Rename SEO Files Support & Feedback";
const DESC =
  "Get in touch with the Rename SEO Files team. Send questions, feedback, partnership requests, or report a bug. We reply within 48 hours.";
const URL = "https://renameseofiles.in/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: TITLE,
          url: URL,
          mainEntity: {
            "@type": "Organization",
            name: "Rename SEO Files",
            email: "ytpremium4344@gmail.com",
            url: "https://renameseofiles.in/",
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Contact us</h1>
      <p className="mt-4 text-lg text-muted-foreground">{DESC}</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>Email</h2>
        <p>
          <a href="mailto:ytpremium4344@gmail.com">ytpremium4344@gmail.com</a> — general questions,
          feedback, partnerships, press.
        </p>

        <h2>Bug reports</h2>
        <p>
          Found a filename that doesn't read well? Email us with the keywords you used and the
          generated name. We use real reports to improve the intent-detection rules.
        </p>

        <h2>Response time</h2>
        <p>We aim to reply within 48 hours, Monday to Friday.</p>

        <h2>Business address</h2>
        <p>Rename SEO Files · India</p>
      </section>
    </main>
  );
}
