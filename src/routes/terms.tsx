import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "Terms of Service — Rename SEO Files";
const DESC =
  "Terms of service for renameseofiles.in. Acceptable use, intellectual property, disclaimers, and limitation of liability for our free in-browser file renamer.";
const URL = "https://renameseofiles.in/terms";

export const Route = createFileRoute("/terms")({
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
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">← Back to renamer</Link>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight">Terms of service</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: June 21, 2026</p>

      <section className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <h2>1. Acceptance of terms</h2>
        <p>
          By accessing or using renameseofiles.in (the "Service"), you agree to be bound by these
          Terms of Service. If you do not agree, please do not use the Service.
        </p>

        <h2>2. Description of service</h2>
        <p>
          Rename SEO Files is a free, browser-based tool that helps users rename images and files
          using SEO-friendly keywords. All processing happens locally in the user's browser.
        </p>

        <h2>3. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service for any unlawful, harmful, or fraudulent purpose.</li>
          <li>Attempt to reverse-engineer, decompile, or disrupt the Service.</li>
          <li>Use automated scripts to overload the website or its infrastructure.</li>
          <li>Use the Service to process files you do not have the legal right to process.</li>
        </ul>

        <h2>4. Intellectual property</h2>
        <p>
          The Service's design, code, text, and branding are owned by Rename SEO Files. The files
          you process remain entirely your property — we claim no rights over your content.
        </p>

        <h2>5. No warranty</h2>
        <p>
          The Service is provided "as is" without warranties of any kind, express or implied. We do
          not guarantee that the Service will be uninterrupted, error-free, or that generated
          filenames will improve search engine rankings.
        </p>

        <h2>6. Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, Rename SEO Files shall not be liable for any
          indirect, incidental, consequential, or punitive damages arising from your use of the
          Service, including loss of data or business interruption.
        </p>

        <h2>7. Third-party services and ads</h2>
        <p>
          We may display advertisements served by third parties such as Google AdSense. These
          third parties may use cookies and similar technologies — see our{" "}
          <Link to="/cookies">Cookie Policy</Link> for details.
        </p>

        <h2>8. Changes to these terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of the Service after changes
          constitutes acceptance of the new Terms.
        </p>

        <h2>9. Governing law</h2>
        <p>These Terms are governed by the laws of India.</p>

        <h2>10. Contact</h2>
        <p>
          Questions about these Terms? Email <a href="mailto:ytpremium4344@gmail.com">ytpremium4344@gmail.com</a>.
        </p>
      </section>
    </main>
  );
}
