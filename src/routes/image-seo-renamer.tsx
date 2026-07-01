import { createFileRoute } from "@tanstack/react-router";
import { KeywordLanding, buildToolJsonLd } from "@/components/KeywordLanding";
import ogCover from "@/assets/og-cover.jpg.asset.json";

const TITLE = "Image SEO Renamer — Bulk Rename Images for Google | Rename SEO Files";
const DESC = "Free image SEO renamer to bulk rename JPG, PNG, WebP and any image file with your own keywords. Generate clean, Google-friendly image filenames in seconds.";
const URL = "https://renameseofiles.in/image-seo-renamer";
const OG = `https://renameseofiles.in${ogCover.url}`;

const faqs = [
  { q: "What does an image SEO renamer do?", a: "It converts unreadable image filenames like IMG_2031.jpg into clean, keyword-based names like blue-running-shoes-men.jpg that search engines and shoppers can understand." },
  { q: "Which image formats are supported?", a: "All common image formats — JPG, JPEG, PNG, WebP, GIF, SVG, BMP, TIFF, AVIF and HEIC. Renaming works on the filename, so any image format is supported." },
  { q: "Can I rename hundreds of images at once?", a: "Yes. Drop hundreds of images, paste your keywords once, and download the renamed set as a single ZIP." },
  { q: "Does renaming images really help SEO?", a: "Descriptive filenames are one signal Google uses to understand images, especially in Google Images and shopping queries. They are not a ranking guarantee, but they help discoverability." },
  { q: "Are my images uploaded to your server?", a: "No. The image SEO renamer runs entirely in your browser. Images never leave your device." },
];

export const Route = createFileRoute("/image-seo-renamer")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "image seo renamer, rename images for seo, bulk image renamer, seo image filename generator, google friendly image filenames" },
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
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildToolJsonLd({ name: "Image SEO Renamer", url: URL, description: DESC, breadcrumbName: "Image SEO Renamer", faqs })) }],
  }),
  component: Page,
});

function Page() {
  return (
    <KeywordLanding
      h1="Image SEO Renamer — Bulk Rename Images for Google"
      primaryKeyword="image SEO renamer"
      intro="Turn messy camera filenames into clean, keyword-rich image names that Google Images and shoppers can actually read. Free, unlimited, and 100% in your browser."
      benefits={[
        { title: "Built for image search", body: "Filenames are an on-page signal Google uses to understand images — especially in shopping and visual search." },
        { title: "Bulk-ready", body: "Drop hundreds of JPG, PNG, WebP or AVIF files at once and rename them all in seconds." },
        { title: "Your keywords only", body: "Filenames are built strictly from your keywords. No invented terms, no affiliate filler." },
        { title: "Alt-text CSV included", body: "Export a CSV with new filename + suggested alt text, title and caption ready for your CMS." },
      ]}
      steps={[
        { title: "Drop your images", body: "JPG, PNG, WebP, AVIF, HEIC, SVG — anything you have." },
        { title: "Paste your SEO keywords", body: "One per line. Use product names, models, colors, audiences." },
        { title: "Download ZIP + CSV", body: "Get clean, unique image filenames plus an alt-text CSV in one click." },
      ]}
      examples={[
        { bad: "IMG_2031.jpg", good: "blue-running-shoes-men.jpg" },
        { bad: "DSC00045.png", good: "red-leather-handbag-women.png" },
        { bad: "Screenshot 2024-08-12.png", good: "wireless-bluetooth-headphones.png" },
      ]}
      faqs={faqs}
      relatedLinks={[
        { to: "/seo-filename-generator", label: "SEO Filename Generator" },
        { to: "/rename-images-for-seo", label: "Rename Images for SEO — Guide" },
        { to: "/bulk-file-renamer", label: "Bulk File Renamer Online" },
        { to: "/seo-guide", label: "Full SEO Filename Guide" },
      ]}
    />
  );
}
