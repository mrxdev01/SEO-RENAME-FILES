import { createFileRoute } from "@tanstack/react-router";
import { KeywordLanding, buildToolJsonLd } from "@/components/KeywordLanding";
import ogCover from "@/assets/og-cover.jpg.asset.json";

const TITLE = "SEO Filename Generator — Free Google-Friendly Filenames | Rename SEO Files";
const DESC = "Free SEO filename generator. Turn any file or image into a clean, lowercase, hyphenated, keyword-based filename Google can understand. Bulk and instant.";
const URL = "https://renameseofiles.in/seo-filename-generator";
const OG = `https://renameseofiles.in${ogCover.url}`;

const faqs = [
  { q: "What is an SEO filename generator?", a: "A tool that converts any filename into a clean, lowercase, hyphenated, keyword-based slug that follows Google's recommended URL and filename best practices." },
  { q: "What format does it use?", a: "Lowercase letters, numbers, and hyphens between words. No spaces, no underscores, no special characters, and the primary keyword is placed first." },
  { q: "Can I generate filenames in bulk?", a: "Yes. Drop a whole batch of files and the generator produces a unique SEO filename for each one based on the keywords you provide." },
  { q: "Will Google rank my pages higher because of this?", a: "Filenames are one helpful signal, especially for images and downloadable files. Ranking depends on many factors — this tool gives you the cleanest possible filename, not a ranking guarantee." },
  { q: "Is it really free?", a: "Yes. Unlimited use, no signup, no watermark, no upload. Runs entirely in your browser." },
];

export const Route = createFileRoute("/seo-filename-generator")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "seo filename generator, google friendly filename generator, file slug generator, seo url generator, lowercase hyphen filename" },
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
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildToolJsonLd({ name: "SEO Filename Generator", url: URL, description: DESC, breadcrumbName: "SEO Filename Generator", faqs })) }],
  }),
  component: Page,
});

function Page() {
  return (
    <KeywordLanding
      h1="SEO Filename Generator — Free Google-Friendly Filenames"
      primaryKeyword="SEO filename generator"
      intro="Generate clean, lowercase, hyphenated filenames that follow Google's best practices for images, downloads, and any web file. Free, unlimited, instant."
      benefits={[
        { title: "Google best-practice format", body: "Lowercase, hyphenated, no special characters, primary keyword first — exactly what Google recommends." },
        { title: "Anti-stuffing built-in", body: "Word-frequency guard prevents the same keyword being repeated across filenames in a batch." },
        { title: "Works for any file type", body: "Generate slugs for images, PDFs, videos, ZIPs, docs — anything with a filename." },
        { title: "Unique every time", body: "Each filename in a batch is guaranteed unique with smart numeric suffixes when needed." },
      ]}
      steps={[
        { title: "Upload your files", body: "Any format. Any size. Any number." },
        { title: "Type your keywords", body: "Your keywords are the only source — no invented words." },
        { title: "Copy or download", body: "Preview each new filename, then download the ZIP or CSV." },
      ]}
      examples={[
        { bad: "Final Report (v2 copy).pdf", good: "annual-marketing-report-2025.pdf" },
        { bad: "vacation pics 003.JPG", good: "santorini-blue-domes-sunset.jpg" },
        { bad: "Untitled spreadsheet.xlsx", good: "ecommerce-keyword-research.xlsx" },
      ]}
      faqs={faqs}
      relatedLinks={[
        { to: "/image-seo-renamer", label: "Image SEO Renamer" },
        { to: "/rename-images-for-seo", label: "Rename Images for SEO" },
        { to: "/bulk-file-renamer", label: "Bulk File Renamer Online" },
        { to: "/free-seo-file-renamer", label: "Free SEO File Renamer" },
      ]}
    />
  );
}
