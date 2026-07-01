import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Cookie Policy — Rename SEO Files";
const DESC =
  "Cookie policy for renameseofiles.in. How we and third parties such as Google AdSense use cookies and similar technologies, and how to manage them.";
const URL = "https://renameseofiles.in/cookies";

export const Route = createFileRoute("/cookies")({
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
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Cookie policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: June 21, 2026</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>What are cookies?</h2>
        <p>
          Cookies are small text files stored on your device when you visit a website. They are
          widely used to make websites work, improve user experience, and provide analytics or
          advertising signals.
        </p>

        <h2>Cookies we use</h2>
        <p>
          Rename SEO Files itself does <strong>not</strong> set any first-party tracking cookies.
          The renamer runs entirely in your browser and does not require login or session storage.
        </p>

        <h2>Third-party cookies</h2>
        <p>We may use the following third-party services that set their own cookies:</p>
        <ul>
          <li>
            <strong>Google AdSense</strong> — to serve and personalise advertisements. Google may
            use the DoubleClick DART cookie to serve ads based on your visit to this site and
            other sites on the Internet.
          </li>
          <li>
            <strong>Google Analytics</strong> (if enabled) — to understand aggregate, anonymised
            traffic patterns.
          </li>
        </ul>

        <h2>Your choices</h2>
        <ul>
          <li>
            You can opt out of personalised Google advertising at{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
              Google Ads Settings
            </a>.
          </li>
          <li>
            You can opt out of third-party vendor cookies at{" "}
            <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
              aboutads.info
            </a>.
          </li>
          <li>
            You can block or delete cookies in your browser settings at any time. Doing so will
            not affect the core renamer functionality.
          </li>
        </ul>

        <h2>Consent</h2>
        <p>
          By continuing to use this website you consent to the use of cookies described above. For
          more information, see our <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </main>
  );
}
