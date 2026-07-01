import { createFileRoute } from "@tanstack/react-router";
import { KeywordLanding, buildToolJsonLd } from "@/components/KeywordLanding";
import ogCover from "@/assets/og-cover.jpg.asset.json";

const TITLE = "Bulk File Renamer Online — Free, No Upload, Any File Type | Rename SEO Files";
const DESC = "Free bulk file renamer online. Rename hundreds of files at once with your own keywords — images, PDFs, videos, docs, anything. 100% in-browser, no signup.";
const URL = "https://renameseofiles.in/bulk-file-renamer";
const OG = `https://renameseofiles.in${ogCover.url}`;

const faqs = [
  { q: "Is this bulk file renamer really online and free?", a: "Yes. It works in any modern browser, requires no signup or download, and is unlimited and free forever." },
  { q: "How many files can I rename at once?", a: "Hundreds at a time. The tool caps individual files at 100MB and total batches at 2000 files to keep the browser responsive." },
  { q: "Which file types are supported?", a: "Any file type — images, PDFs, videos, audio, ZIPs, Office docs, code files. Renaming works on the filename, not the file contents." },
  { q: "Are my files uploaded to your servers?", a: "No. All processing happens in your browser. Files never leave your device." },
  { q: "Can I download all renamed files as a ZIP?", a: "Yes. Or download any individual file directly from the preview list." },
];

export const Route = createFileRoute("/bulk-file-renamer")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "bulk file renamer online, bulk rename files online, batch file renamer, free bulk renamer, online file renaming tool" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildToolJsonLd({ name: "Bulk File Renamer Online", url: URL, description: DESC, breadcrumbName: "Bulk File Renamer", faqs })) }],
  }),
  component: Page,
});

function Page() {
  return (
    <KeywordLanding
      h1="Bulk File Renamer Online — Free, Any File Type"
      primaryKeyword="bulk file renamer online"
      intro="Rename hundreds of files in one go — images, PDFs, videos, audio, docs, anything — using your own SEO keywords. No installs, no upload, no signup."
      benefits={[
        { title: "Works on any file type", body: "Images, PDFs, MP4s, ZIPs, spreadsheets — if it has a filename, this tool can rename it." },
        { title: "True bulk speed", body: "Hundreds of files renamed in seconds. Browser-native — no server bottleneck." },
        { title: "Private by design", body: "Files are processed locally. Nothing is uploaded, logged, or stored." },
        { title: "ZIP + single-file download", body: "Grab the entire batch as a ZIP, or download files individually with their new SEO names." },
      ]}
      steps={[
        { title: "Drop your files", body: "Drag a whole folder in, or pick files manually." },
        { title: "Add naming keywords", body: "Type or paste keywords — every filename is built from your keywords only." },
        { title: "Download all renamed", body: "ZIP everything, or download individual files. Mapping CSV included." },
      ]}
      examples={[
        { bad: "invoice_final_v3 (1).pdf", good: "acme-2025-q1-invoice.pdf" },
        { bad: "Video_20240612_142233.mp4", good: "product-demo-wireless-headphones.mp4" },
        { bad: "Untitled.docx", good: "ecommerce-content-strategy-2025.docx" },
      ]}
      faqs={faqs}
      relatedLinks={[
        { to: "/free-seo-file-renamer", label: "Free SEO File Renamer" },
        { to: "/seo-filename-generator", label: "SEO Filename Generator" },
        { to: "/image-seo-renamer", label: "Image SEO Renamer" },
        { to: "/how-it-works", label: "How it works" },
      ]}
    />
  );
}
