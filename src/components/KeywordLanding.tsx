import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, Zap, Menu, X } from "lucide-react";
import brandLogo from "@/assets/brand-logo.png.asset.json";

export interface KeywordLandingProps {
  h1: string;
  intro: string;
  primaryKeyword: string;
  benefits: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  examples: { bad: string; good: string }[];
  faqs: { q: string; a: string }[];
  relatedLinks: { to: string; label: string }[];
}

export function KeywordLanding(p: KeywordLandingProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/60 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2" aria-label="SEO Renamer — home" onClick={() => setOpen(false)}>
            <img
              src={brandLogo.url}
              alt="SEO Renamer logo"
              width={320}
              height={160}
              className="h-16 w-auto object-contain sm:h-20"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="hidden rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent sm:inline-flex sm:text-sm"
            >
              Open the free tool →
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="kw-mobile-nav"
              className="inline-flex size-10 items-center justify-center rounded-md border bg-card text-foreground sm:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
          {open && (
            <nav id="kw-mobile-nav" className="w-full border-t pt-3 text-sm text-muted-foreground sm:hidden" aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                <li><Link to="/" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>Open the free tool</Link></li>
                <li><Link to="/how-it-works" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>How it works</Link></li>
                <li><Link to="/seo-guide" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>SEO guide</Link></li>
                <li><Link to="/faq" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>FAQ</Link></li>
              </ul>
            </nav>
          )}
        </div>
      </header>


      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{p.primaryKeyword}</span>
        </nav>

        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">{p.h1}</h1>
        <p className="mt-5 text-pretty text-lg text-muted-foreground">{p.intro}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90"
          >
            <Zap className="mr-1.5 size-4" /> Try the free tool
          </Link>
          <Link
            to="/how-it-works"
            className="inline-flex items-center justify-center rounded-md border px-5 py-2.5 text-sm font-medium hover:bg-card"
          >
            How it works
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight">Why use a {p.primaryKeyword}?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {p.benefits.map((b) => (
              <div key={b.title} className="rounded-xl border bg-card p-5">
                <h3 className="text-sm font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight">How it works</h2>
          <ol className="mt-6 space-y-5">
            {p.steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border bg-card p-5">
                <h3 className="text-base font-semibold">
                  <span className="mr-2 text-accent">{i + 1}.</span>
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight">Good vs bad filename examples</h2>
          <div className="mt-6 grid gap-3">
            {p.examples.map((row) => (
              <div key={row.bad} className="grid gap-2 rounded-xl border bg-card p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-destructive">Bad</p>
                  <code className="mt-1 block break-all font-mono text-sm text-muted-foreground line-through">{row.bad}</code>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">Good</p>
                  <code className="mt-1 block break-all font-mono text-sm">{row.good}</code>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 grid gap-3">
            {p.faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border bg-card p-5 open:shadow-sm">
                <summary className="cursor-pointer list-none text-sm font-semibold">{f.q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border bg-card p-6 text-center">
          <ShieldCheck className="mx-auto size-6 text-accent" />
          <h2 className="mt-3 text-xl font-bold">Rename your files now — free</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            100% in-browser. No signup. No upload. Your files stay on your device.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90"
          >
            Open the renamer →
          </Link>
        </section>

        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Related tools</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {p.relatedLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-accent underline-offset-4 hover:underline">
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mt-16 border-t bg-card/40">
        <div className="mx-auto max-w-5xl px-4 py-8 text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} Rename SEO Files · renameseofiles.in · 100% in-browser
        </div>
      </footer>
    </div>
  );
}

export function buildFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  trail: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: t.url,
    })),
  };
}

export function buildToolJsonLd(opts: {
  name: string;
  url: string;
  description: string;
  breadcrumbName: string;
  faqs: { q: string; a: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: opts.name,
        url: opts.url,
        description: opts.description,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any (web browser)",
        browserRequirements: "Requires JavaScript. Modern browser.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        publisher: { "@type": "Organization", name: "Rename SEO Files", url: "https://renameseofiles.in/" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
          { "@type": "ListItem", position: 2, name: opts.breadcrumbName, item: opts.url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

