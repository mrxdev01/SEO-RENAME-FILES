import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Refund Policy — Rename SEO Files (Free Tool)";
const DESC =
  "Refund and returns policy for renameseofiles.in. Our renamer is 100% free with no purchases, so no refunds apply. Read the full policy.";
const URL = "https://renameseofiles.in/refund";

export const Route = createFileRoute("/refund")({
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
  component: RefundPage,
});

function RefundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Refund &amp; returns policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: June 21, 2026</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>Free service</h2>
        <p>
          Rename SEO Files is a 100% free, browser-based tool. We do not sell products, charge
          subscriptions, or accept payments of any kind. Because there are no transactions, there
          are no refunds, exchanges, or returns.
        </p>

        <h2>Future paid features</h2>
        <p>
          If we ever introduce optional paid features, this page will be updated with the
          applicable refund terms <em>before</em> any purchase is possible. Until then, nothing on
          renameseofiles.in requires payment.
        </p>

        <h2>Donations</h2>
        <p>
          Any voluntary donations or contributions made to support the project (if and when
          offered) are non-refundable, as they are gifts and not payment for goods or services.
        </p>

        <h2>Third-party purchases</h2>
        <p>
          If you purchase something from an advertiser or affiliate partner through links on this
          site, the refund terms of <em>that</em> merchant apply. We are not a party to those
          transactions and cannot issue refunds on their behalf.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email <a href="mailto:ytpremium4344@gmail.com">ytpremium4344@gmail.com</a>.
          See also our <Link to="/terms">Terms</Link> and <Link to="/disclaimer">Disclaimer</Link>.
        </p>
      </section>
    </main>
  );
}
