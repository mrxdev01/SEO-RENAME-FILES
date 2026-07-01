import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import brandLogo from "@/assets/brand-logo.png.asset.json";

export interface BlogPostProps {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  readingMinutes: number;
  children: ReactNode;
}

export function BlogPost(p: BlogPostProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/60 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2" aria-label="Home">
            <img
              src={brandLogo.url}
              alt="Rename SEO Files logo"
              width={200}
              height={100}
              className="h-12 w-auto object-contain"
              loading="eager"
            />
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link to="/blog" className="text-muted-foreground hover:text-foreground">Blog</Link>
            <Link to="/" className="font-medium text-accent">Free tool →</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/blog" className="hover:text-foreground">Blog</Link>
        </nav>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{p.description}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          Published {new Date(p.datePublished).toLocaleDateString("en-IN", { dateStyle: "long" })}
          {" · "}
          {p.readingMinutes} min read
        </p>

        <article className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-a:text-accent">
          {p.children}
        </article>

        <div className="mt-16 rounded-xl border bg-card p-6 text-center">
          <h2 className="text-xl font-semibold">Rename your files in 30 seconds</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Drop a folder, paste your keywords, download a ZIP. 100% free, no signup.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Open the free renamer →
          </Link>
        </div>
      </main>

      <footer className="border-t bg-card/40">
        <div className="mx-auto max-w-3xl px-4 py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rename SEO Files ·{" "}
          <Link to="/about" className="hover:text-foreground">About</Link> ·{" "}
          <Link to="/privacy" className="hover:text-foreground">Privacy</Link> ·{" "}
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </div>
      </footer>
    </div>
  );
}

export function buildBlogJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  breadcrumbName: string;
  faqs?: { q: string; a: string }[];
}) {
  const graph: unknown[] = [
    {
      "@type": "Article",
      headline: opts.title,
      description: opts.description,
      mainEntityOfPage: opts.url,
      url: opts.url,
      datePublished: opts.datePublished,
      dateModified: opts.datePublished,
      author: { "@type": "Organization", name: "Rename SEO Files", url: "https://renameseofiles.in/" },
      publisher: {
        "@type": "Organization",
        name: "Rename SEO Files",
        url: "https://renameseofiles.in/",
        logo: { "@type": "ImageObject", url: "https://renameseofiles.in/favicon.ico" },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://renameseofiles.in/blog" },
        { "@type": "ListItem", position: 3, name: opts.breadcrumbName, item: opts.url },
      ],
    },
  ];
  if (opts.faqs && opts.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: opts.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
