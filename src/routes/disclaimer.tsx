import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Disclaimer — Rename SEO Files";
const DESC =
  "Disclaimer for renameseofiles.in. Information about accuracy, third-party links, advertising, and the limits of SEO guidance provided by our free renamer.";
const URL = "https://renameseofiles.in/disclaimer";

export const Route = createFileRoute("/disclaimer")({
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
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Disclaimer</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: June 21, 2026</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>General information</h2>
        <p>
          The information and tools on renameseofiles.in are provided for general informational
          purposes only. While we strive for accuracy, we make no representations or warranties of
          any kind, express or implied, about the completeness, accuracy, reliability, or
          suitability of the information or the generated filenames.
        </p>

        <h2>No SEO guarantee</h2>
        <p>
          Rename SEO Files generates descriptive, search-friendly filenames following modern best
          practices. We do <strong>not</strong> guarantee improved Google rankings, increased
          traffic, or any specific SEO outcome. Search engine results depend on hundreds of
          factors outside the scope of filenames alone.
        </p>

        <h2>External links</h2>
        <p>
          Our website may contain links to external sites that are not operated by us. We have no
          control over the content and practices of these sites and cannot accept responsibility
          for their respective privacy policies.
        </p>

        <h2>Advertising disclosure</h2>
        <p>
          This website displays advertisements served by third-party ad networks including Google
          AdSense. We do not endorse any advertised product or service, and we are not responsible
          for the content of ads or the practices of advertisers.
        </p>

        <h2>Affiliate disclosure</h2>
        <p>
          Some outbound links on this site may be affiliate links. If you click and purchase, we
          may earn a small commission at no extra cost to you. This never influences the editorial
          guidance on the site.
        </p>

        <h2>Use at your own risk</h2>
        <p>
          You use this Service at your own risk. We are not liable for any loss or damage,
          including data loss, arising from the use of this website or the filenames it generates.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this disclaimer? Email <a href="mailto:ytpremium4344@gmail.com">ytpremium4344@gmail.com</a>.
          See also our <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </main>
  );
}
