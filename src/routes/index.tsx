import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Download, Sparkles, Shuffle, ImageIcon, Zap, FileSpreadsheet, ShieldCheck, Menu, X } from "lucide-react";
import { toast } from "sonner";
import ogCover from "@/assets/og-cover.jpg.asset.json";
import brandLogo from "@/assets/brand-logo.png.asset.json";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { DropZone } from "@/components/renamer/DropZone";
import { KeywordInput } from "@/components/renamer/KeywordInput";
import { FileList, type RenamedFile } from "@/components/renamer/FileList";
import {
  buildCsv,
  generateBatch,
  parseKeywords,
  regenerateOne as regenerateName,
  type RenameResult,
} from "@/lib/seo-rename";
import { buildZip, downloadBlob } from "@/lib/zip";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "SEO File Renamer — Bulk Rename Images & Files with Keywords | Rename SEO Files",
      },
      {
        name: "description",
        content:
          "Rename SEO Files is a fast bulk SEO file renamer to rename images and files using your own keywords. Create clean, unique, Google-friendly filenames and download all renamed files as ZIP.",
      },
      {
        name: "keywords",
        content:
          "seo file renamer, image seo renamer, bulk seo file renamer, seo filename generator, rename images for seo, keyword file renamer, bulk file renamer online, google friendly filename generator",
      },
      { property: "og:title", content: "SEO File Renamer — Bulk Rename Images & Files with Keywords" },
      {
        property: "og:description",
        content:
          "Bulk rename images and files with your own SEO keywords. Clean, unique, Google-friendly filenames — 100% in-browser, free, no signup.",
      },
      { property: "og:url", content: "https://renameseofiles.in/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `https://renameseofiles.in${ogCover.url}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Rename SEO Files — Bulk SEO File Renamer" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SEO File Renamer — Bulk Image & File Renamer" },
      {
        name: "twitter:description",
        content:
          "Bulk rename images and files with your custom SEO keywords — free, instant, in-browser.",
      },
      { name: "twitter:image", content: `https://renameseofiles.in${ogCover.url}` },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
    ],
    links: [{ rel: "canonical", href: "https://renameseofiles.in/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              "@id": "https://renameseofiles.in/#software",
              name: "Rename SEO Files — Bulk SEO File Renamer",
              alternateName: [
                "SEO File Renamer",
                "Bulk Image SEO Renamer",
                "SEO Filename Generator",
                "Keyword File Renamer",
              ],
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Any (Web Browser)",
              url: "https://renameseofiles.in/",
              description:
                "Bulk SEO file renamer that renames images and any file type using your own keywords. Generates clean, unique, Google-friendly filenames in-browser.",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "128",
              },
              featureList: [
                "Bulk rename images and files",
                "Custom SEO keyword renaming",
                "Google-friendly filename generator",
                "Works with any file type",
                "100% in-browser, no upload",
                "SEO score, alt-text and CSV export",
                "Download renamed files as ZIP",
              ],
            },
            {
              "@type": "HowTo",
              name: "How to bulk rename images and files for SEO",
              description:
                "Rename images and files in bulk with your own SEO keywords in three steps.",
              step: [
                { "@type": "HowToStep", position: 1, name: "Upload files", text: "Drop your images or any file type into the upload area." },
                { "@type": "HowToStep", position: 2, name: "Add keywords", text: "Paste or type your SEO keywords, one per line." },
                { "@type": "HowToStep", position: 3, name: "Download ZIP", text: "Preview the SEO filenames and download all renamed files as a ZIP plus a CSV." },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://renameseofiles.in/" },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                { "@type": "Question", name: "What is an SEO file renamer?", acceptedAnswer: { "@type": "Answer", text: "An SEO file renamer is a tool that converts messy filenames like IMG_2031.jpg into clean, keyword-based filenames like blue-running-shoes-men.jpg so search engines and users can understand the file." } },
                { "@type": "Question", name: "Do SEO-friendly filenames help Google ranking?", acceptedAnswer: { "@type": "Answer", text: "Filenames are one of many on-page signals Google uses to understand images and files. They help, but ranking depends on content quality, backlinks, intent and site authority — no tool can guarantee first-page ranking." } },
                { "@type": "Question", name: "Can I rename images in bulk?", acceptedAnswer: { "@type": "Answer", text: "Yes. You can drop hundreds of images or files at once and rename them all with your own keywords in seconds." } },
                { "@type": "Question", name: "Does this tool use my own keywords?", acceptedAnswer: { "@type": "Answer", text: "Yes. Filenames are generated only from the keywords you provide. The tool never invents extra product keywords." } },
                { "@type": "Question", name: "Does this tool guarantee first-page ranking on Google?", acceptedAnswer: { "@type": "Answer", text: "No. Filenames are one helpful SEO signal, but rankings depend on competition, content, backlinks and user signals. We optimize filenames to the highest Google-safe quality, not rankings." } },
                { "@type": "Question", name: "What is the best format for SEO filenames?", acceptedAnswer: { "@type": "Answer", text: "Use lowercase letters, hyphens between words, no spaces or special characters, and include the primary keyword naturally — for example red-leather-handbag-women.jpg." } },
                { "@type": "Question", name: "Can I download renamed files as ZIP?", acceptedAnswer: { "@type": "Answer", text: "Yes. After renaming you can download all files as a single ZIP, or download any file individually." } },
                { "@type": "Question", name: "Can I export the filename mapping as CSV?", acceptedAnswer: { "@type": "Answer", text: "Yes. The CSV export includes original filename, new SEO filename, suggested alt text, title and caption for each file." } },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function toRenamed(file: File, r: RenameResult): RenamedFile {
  return { id: uid(), file, ...r };
}

const SAMPLE_KEYWORDS = [
  "blue running shoes men",
  "red leather handbag women",
  "wireless bluetooth headphones",
  "organic green tea loose leaf",
  "wooden office desk modern",
  "kids birthday party decoration",
].join("\n");

function Index() {
  const [items, setItems] = useState<RenamedFile[]>([]);
  const [keywordText, setKeywordText] = useState("");
  const [zipping, setZipping] = useState(false);
  const [progress, setProgress] = useState(0);

  const keywords = useMemo(() => parseKeywords(keywordText), [keywordText]);
  const totalBytes = items.reduce((a, it) => a + it.file.size, 0);
  const avgScore = items.length
    ? Math.round(items.reduce((a, i) => a + i.score, 0) / items.length)
    : 0;

  const loadSampleKeywords = () => {
    setKeywordText(SAMPLE_KEYWORDS);
    toast.success("Sample SEO keywords loaded");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const addFiles = (files: File[]) => {
    if (!keywords.length) {
      setItems((prev) => [
        ...prev,
        ...files.map((f) =>
          toRenamed(f, {
            originalName: f.name, newName: f.name, primary: "", intents: [],
            score: 0, altText: "", title: "", caption: "",
          }),
        ),
      ]);
      toast.message("Add keywords to generate SEO filenames");
      return;
    }
    // Rebuild the whole batch so numeric suffixes (01/02/03) stay coherent.
    setItems((prev) => {
      const allFiles = [...prev.map((p) => p.file), ...files];
      const results = generateBatch(allFiles, keywords);
      return allFiles.map((f, i) => ({
        id: prev[i]?.id ?? uid(),
        file: f,
        ...results[i],
      }));
    });
    if (files.length > 500) toast.warning("Large batches may use a lot of memory");
  };

  const regenerateAll = () => {
    if (!keywords.length) return toast.error("Add at least one keyword first");
    setItems((prev) => {
      const offset = 1 + Math.floor(Math.random() * 9999);
      const results = generateBatch(prev.map((p) => p.file), keywords, offset);
      return prev.map((p, i) => ({ ...p, ...results[i] }));
    });
    toast.success("Regenerated all filenames");
  };

  const regenerateRow = (id: string) => {
    if (!keywords.length) return toast.error("Add keywords first");
    setItems((prev) => {
      const target = prev.find((p) => p.id === id);
      if (!target) return prev;
      const others = prev.filter((p) => p.id !== id);
      const result = regenerateName(
        target.file.name,
        keywords,
        others,
        Date.now(),
        target.newName,
      );
      return prev.map((p) => (p.id === id ? { ...p, ...result } : p));
    });
  };

  const removeOne = (id: string) =>
    setItems((prev) => prev.filter((p) => p.id !== id));

  const clearAll = () => {
    setItems([]);
    setProgress(0);
  };

  const downloadZip = async () => {
    if (!items.length) return toast.error("Add some files first");
    if (!keywords.length) return toast.error("Add keywords first");
    setZipping(true);
    setProgress(0);
    try {
      const blob = await buildZip(
        items.map((it) => ({ name: it.newName, file: it.file })),
        (pct) => setProgress(pct),
      );
      downloadBlob(blob, `seo-images-${Date.now()}.zip`);
      toast.success(`Downloaded ${items.length} images`);
    } catch (e) {
      console.error(e);
      toast.error("Failed to build ZIP");
    } finally {
      setZipping(false);
    }
  };

  const downloadCsv = () => {
    if (!items.length) return toast.error("Nothing to export");
    if (!keywords.length) return toast.error("Add keywords first");
    const csv = buildCsv(items);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    downloadBlob(blob, `seo-metadata-${Date.now()}.csv`);
    toast.success("CSV exported");
  };

  const downloadSingle = (id: string) => {
    const it = items.find((p) => p.id === id);
    if (!it) return;
    downloadBlob(it.file, it.newName);
  };

  const canDownload = items.length > 0 && keywords.length > 0 && !zipping;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6">
        <Hero onLoadSample={loadSampleKeywords} />


        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <section className="space-y-4">
            <DropZone onFiles={addFiles} />
            {items.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <Badge variant="secondary">
                    <ImageIcon className="mr-1 size-3" /> {items.length} files
                  </Badge>
                  <Badge variant="outline">{(totalBytes / 1024 / 1024).toFixed(1)} MB</Badge>
                  {avgScore > 0 && (
                    <Badge variant="outline" className="font-mono">
                      <ShieldCheck className="mr-1 size-3" /> avg SEO {avgScore}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={regenerateAll}>
                    <Shuffle className="mr-1.5 size-4" /> Regenerate
                  </Button>
                  <Button variant="ghost" size="sm" onClick={clearAll}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </section>

          <aside className="rounded-2xl border bg-card p-5">
            <KeywordInput
              value={keywordText}
              onChange={setKeywordText}
              count={keywords.length}
            />
          </aside>
        </div>

        {items.length > 0 && (
          <section className="mt-8 space-y-4">
            <FileList items={items} onRegenerate={regenerateRow} onRemove={removeOne} onDownload={downloadSingle} />

            <div className="sticky bottom-4 z-10 rounded-2xl border bg-card/95 p-4 shadow-lg backdrop-blur">
              {zipping && (
                <div className="mb-3 space-y-1.5">
                  <Progress value={progress} />
                  <p className="text-xs text-muted-foreground">
                    Packing ZIP… {Math.round(progress)}%
                  </p>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  {items.length} files · {keywords.length} keywords · intent-aware, anti-stuffing
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={downloadCsv} disabled={!canDownload}>
                    <FileSpreadsheet className="mr-2 size-4" />
                    Export CSV
                  </Button>
                  <Button
                    size="lg"
                    disabled={!canDownload}
                    onClick={downloadZip}
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Download className="mr-2 size-4" />
                    {zipping ? "Building ZIP…" : "Download ZIP"}
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {items.length === 0 && <FeatureGrid onLoadSample={loadSampleKeywords} />}
      </main>
      <SiteFooter />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b bg-card/60 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" aria-label="BulkSEO File Renamer — home" onClick={() => setOpen(false)}>
          <img
            src={brandLogo.url}
            alt="BulkSEO File Renamer logo"
            width={320}
            height={160}
            className="h-16 w-auto object-contain sm:h-20"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          <Link to="/how-it-works" className="hover:text-foreground">How it works</Link>
          <Link to="/seo-guide" className="hover:text-foreground">SEO guide</Link>
          <Link to="/faq" className="hover:text-foreground">FAQ</Link>
        </nav>
        <div className="flex items-center gap-2">
          <div
            className="hidden items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent sm:flex sm:text-sm"
            aria-label="Privacy: files stay on your device"
          >
            <ShieldCheck className="size-4" aria-hidden />
            <span>100% in-browser</span>
            <span className="hidden text-accent/60 sm:inline">·</span>
            <span className="hidden sm:inline">No upload</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex size-10 items-center justify-center rounded-md border bg-card text-foreground md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="w-full border-t pt-3 text-sm text-muted-foreground md:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-1">
              <li><Link to="/how-it-works" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>How it works</Link></li>
              <li><Link to="/seo-guide" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>SEO guide</Link></li>
              <li><Link to="/faq" className="block rounded-md px-3 py-2 hover:bg-card hover:text-foreground" onClick={() => setOpen(false)}>FAQ</Link></li>
              <li className="mt-2 flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent sm:hidden">
                <ShieldCheck className="size-4" aria-hidden />
                <span>100% in-browser · No upload</span>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Tool</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground">Renamer</Link></li>
              <li><Link to="/image-seo-renamer" className="hover:text-foreground">Image SEO Renamer</Link></li>
              <li><Link to="/seo-filename-generator" className="hover:text-foreground">SEO Filename Generator</Link></li>
              <li><Link to="/bulk-file-renamer" className="hover:text-foreground">Bulk File Renamer</Link></li>
              <li><Link to="/free-seo-file-renamer" className="hover:text-foreground">Free SEO File Renamer</Link></li>
              <li><Link to="/rename-images-for-seo" className="hover:text-foreground">Rename Images for SEO</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/privacy" className="hover:text-foreground">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms of service</Link></li>
              <li><Link to="/disclaimer" className="hover:text-foreground">Disclaimer</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">More</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/cookies" className="hover:text-foreground">Cookie policy</Link></li>
              <li><Link to="/refund" className="hover:text-foreground">Refund policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground">
          <p>© {year} Rename SEO Files · renameseofiles.in</p>
          <p>100% in-browser · No upload · Free forever</p>
        </div>
      </div>
    </footer>
  );
}

function Hero({ onLoadSample }: { onLoadSample: () => void }) {
  return (
    <section className="text-center">
      <Badge variant="secondary" className="mb-4">
        <Zap className="mr-1 size-3" /> Free · Unlimited · In-browser
      </Badge>
      <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Bulk{" "}
        <span className="bg-gradient-to-r from-accent to-emerald-500 bg-clip-text text-transparent">
          SEO File Renamer
        </span>{" "}
        for Images &amp; Files
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
        Rename images and files in bulk using your own SEO keywords. Generate clean,
        unique, Google-friendly filenames — then download everything as a ZIP and CSV.
        100% in-browser, no signup, no upload.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={onLoadSample} variant="outline" size="sm">
          <Sparkles className="mr-1.5 size-4" /> Try with sample keywords
        </Button>
        <Link to="/how-it-works" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          See how it works →
        </Link>
      </div>
      <ul className="mx-auto mt-5 flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <li>✓ No signup</li>
        <li>✓ No upload</li>
        <li>✓ Unlimited files</li>
        <li>✓ SEO score + alt-text CSV</li>
      </ul>
    </section>
  );
}

function FeatureGrid({ onLoadSample }: { onLoadSample: () => void }) {
  const features = [
    { title: "Custom keyword renamer", body: "Paste keywords or upload a .txt — every filename is built only from words you provide." },
    { title: "Automatic bulk renaming", body: "Drop hundreds of images or files at once. Each gets a unique, SEO-friendly filename in milliseconds." },
    { title: "Google-safe & anti-stuffing", body: "Intent detection, word-frequency guard, semantic dedupe — clean, natural, long-term SEO." },
    { title: "100% in-browser & free", body: "No upload, no signup, no watermark. Your files never leave your device." },
  ];
  const badVsGood = [
    { bad: "IMG_2031.jpg", good: "blue-running-shoes-men.jpg" },
    { bad: "DSC00045.png", good: "red-leather-handbag-women.png" },
    { bad: "Screenshot 2024-08-12 at 14.05.png", good: "wireless-bluetooth-headphones-black.png" },
    { bad: "final_v2 (copy).pdf", good: "organic-green-tea-buying-guide.pdf" },
  ];
  const audiences = [
    { title: "Ecommerce stores", body: "Rename product photos by SKU + keyword so Google Images surfaces them in shopping queries." },
    { title: "Bloggers & creators", body: "Turn screenshot dumps into topic-rich filenames that match your article keyword." },
    { title: "Photographers", body: "Convert camera serials (DSC_, IMG_) into descriptive, portfolio-ready filenames." },
    { title: "SEO agencies", body: "Deliver renamed image batches + alt-text CSV per client — auditable and Google-safe." },
  ];
  const practices = [
    "Use lowercase letters only — Linux/CDN servers are case-sensitive.",
    "Separate words with hyphens (-), never spaces or underscores.",
    "Put the primary keyword first, modifiers after (color, size, audience).",
    "Keep filenames under ~60 characters — short, readable, scannable.",
    "Avoid keyword stuffing — repeat the same keyword 1× per filename, max.",
    "Pair the SEO filename with descriptive alt text (the CSV export covers this).",
  ];
  const faqs = [
    { q: "What is an SEO file renamer?", a: "An SEO file renamer is a tool that converts messy filenames like IMG_2031.jpg into clean, keyword-based filenames such as blue-running-shoes-men.jpg, so both search engines and users can understand the file." },
    { q: "Do SEO-friendly filenames help Google ranking?", a: "Filenames are one of several on-page signals Google uses to understand images and files. They help discovery in Google Images and shopping results, but overall ranking also depends on content quality, backlinks, intent and site authority." },
    { q: "Can I rename images in bulk?", a: "Yes. Drop hundreds of images or files at once, add your keywords, and the tool renames every file in seconds with unique, SEO-friendly names." },
    { q: "Does this tool use my own keywords?", a: "Yes. Filenames are built only from the keywords you provide — the tool never invents extra product keywords or injects affiliate terms." },
    { q: "Does this tool guarantee first-page ranking on Google?", a: "No. Filenames are one helpful SEO signal, but no tool can guarantee rankings. Google ranking depends on competition, content, backlinks and user signals. We optimise filenames to the highest Google-safe quality, not rankings." },
    { q: "What is the best format for SEO filenames?", a: "Use lowercase letters, hyphens between words, no spaces or special characters, keep it under ~60 characters, and place the primary keyword naturally — e.g. red-leather-handbag-women.jpg." },
    { q: "Can I download renamed files as ZIP?", a: "Yes. After renaming you can download all files as a single ZIP, or download any file individually from the preview list." },
    { q: "Can I export the filename mapping as CSV?", a: "Yes. The CSV export includes the original filename, new SEO filename, suggested alt text, title and caption — perfect for clients and CMS uploads." },
  ];

  return (
    <>
      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((it) => (
          <div key={it.title} className="rounded-xl border bg-card p-5">
            <h3 className="text-sm font-semibold">{it.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{it.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-20" id="demo">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Good vs bad SEO filenames
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
          Real examples of what changes when you run a batch through the renamer.
        </p>
        <div className="mx-auto mt-8 grid max-w-3xl gap-3">
          {badVsGood.map((row) => (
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
        <div className="mt-6 text-center">
          <Button onClick={onLoadSample} variant="outline">
            <Sparkles className="mr-1.5 size-4" /> Try with sample keywords
          </Button>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Who uses this SEO file renamer
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-xl border bg-card p-5">
              <h3 className="text-sm font-semibold">{a.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          SEO filename best practices
        </h2>
        <ul className="mx-auto mt-8 grid max-w-3xl gap-3">
          {practices.map((p) => (
            <li key={p} className="flex items-start gap-2 rounded-xl border bg-card p-4 text-sm">
              <span className="mt-0.5 text-accent">✓</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted-foreground">
          SEO filenames are one ranking signal among many. They improve discoverability in Google Images and file search, but rankings ultimately depend on content quality, backlinks and search intent.
        </p>
        <div className="mt-6 text-center">
          <Link to="/seo-guide" className="text-sm text-accent underline-offset-4 hover:underline">
            Read the full SEO filename guide →
          </Link>
        </div>
      </section>

      <section className="mt-20" id="faq">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mx-auto mt-8 grid max-w-3xl gap-4">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border bg-card p-5 open:shadow-sm">
              <summary className="cursor-pointer list-none text-sm font-semibold">{f.q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
