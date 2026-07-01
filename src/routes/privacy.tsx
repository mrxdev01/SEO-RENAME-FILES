import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Privacy Policy — Rename SEO Files (100% In-Browser, No Upload)";
const DESC =
  "Privacy policy for renameseofiles.in. Your files never leave your device. No tracking, no accounts, no third-party uploads.";
const URL = "https://renameseofiles.in/privacy";

export const Route = createFileRoute("/privacy")({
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
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Privacy policy</h1>
      <p className="mt-4 text-lg text-muted-foreground">Last updated: June 21, 2026</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>Your files stay on your device</h2>
        <p>
          Rename SEO Files is a fully client-side tool. Every image, file, and keyword you provide
          is processed inside your browser using JavaScript and the File API. We never upload, store,
          read, or transmit your files to any server.
        </p>

        <h2>What we collect</h2>
        <p>
          The website itself is hosted on a CDN that logs standard request metadata (IP, user-agent,
          timestamp) for security and abuse prevention. We do not run third-party advertising
          trackers and do not set marketing cookies.
        </p>

        <h2>Contact</h2>
        <p>
          Questions? Reach us at <a href="mailto:ytpremium4344@gmail.com">ytpremium4344@gmail.com</a>.
        </p>
      </section>
    </main>
  );
}
