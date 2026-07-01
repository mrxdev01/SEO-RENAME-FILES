import { createFileRoute } from "@tanstack/react-router";
import { KeywordLanding, buildToolJsonLd } from "@/components/KeywordLanding";
import ogCover from "@/assets/og-cover.jpg.asset.json";

const TITLE = "Rename Images for SEO — Bulk Keyword Image Renamer | Rename SEO Files";
const DESC = "Learn how to rename images for SEO and do it in one click. Bulk rename product, blog and portfolio images with your own keywords — free and in-browser.";
const URL = "https://renameseofiles.in/rename-images-for-seo";
const OG = `https://renameseofiles.in${ogCover.url}`;

const faqs = [
  { q: "Why should I rename images for SEO?", a: "Search engines and screen readers use the filename as a clue about what an image shows. Clean, descriptive filenames help your images appear in Google Images and improve accessibility." },
  { q: "What is the best way to rename images for SEO?", a: "Use lowercase letters, hyphens between words, no special characters, place the primary keyword first, and keep the filename under ~60 characters." },
  { q: "Can I rename images in bulk?", a: "Yes. This tool renames hundreds of images at once based on your keyword list and exports them as a ZIP plus an alt-text CSV." },
  { q: "Should the filename match the alt text?", a: "They should be related but not identical. Filename = short, slug-style description. Alt text = a natural sentence describing the image. The CSV export gives you both." },
  { q: "Does Google still use image filenames in 2026?", a: "Yes. Google's own image SEO guidelines still recommend descriptive filenames. They are one of several on-page signals — useful, not magic." },
];

export const Route = createFileRoute("/rename-images-for-seo")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "rename images for seo, how to rename images for seo, seo image renaming, image filename best practices, bulk rename product images" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { property: "og:image", content: OG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildToolJsonLd({ name: "Rename Images for SEO", url: URL, description: DESC, breadcrumbName: "Rename Images for SEO", faqs })) }],
  }),
  component: Page,
});

function Page() {
  return (
    <KeywordLanding
      h1="Rename Images for SEO — Bulk Keyword Image Renamer"
      primaryKeyword="rename images for SEO"
      intro="Stop shipping IMG_2031.jpg to Google. Rename images for SEO in bulk using your own keywords — clean, descriptive, Google-safe filenames in seconds."
      benefits={[
        { title: "Better image search visibility", body: "Descriptive filenames help Google understand and rank images in image and shopping search." },
        { title: "Accessibility win", body: "Clean filenames pair perfectly with alt text — better for screen readers and SEO." },
        { title: "Save hours of manual work", body: "What takes hours to do by hand happens in seconds with bulk renaming." },
        { title: "Client-ready output", body: "Hand off renamed images + CSV mapping to clients or to your CMS upload pipeline." },
      ]}
      steps={[
        { title: "Drag your image folder in", body: "JPG, PNG, WebP, AVIF — anything. Hundreds at a time." },
        { title: "Add your target keywords", body: "Use the same keywords you target on the page where the images live." },
        { title: "Replace and re-upload", body: "Download the ZIP, replace your existing images, update your CMS — done." },
      ]}
      examples={[
        { bad: "IMG_8841.JPG", good: "wooden-office-desk-modern-walnut.jpg" },
        { bad: "photo (3).png", good: "kids-birthday-party-decoration-pink.png" },
        { bad: "_MG_0042.jpeg", good: "organic-green-tea-loose-leaf.jpg" },
      ]}
      faqs={faqs}
      relatedLinks={[
        { to: "/image-seo-renamer", label: "Image SEO Renamer Tool" },
        { to: "/seo-filename-generator", label: "SEO Filename Generator" },
        { to: "/bulk-file-renamer", label: "Bulk File Renamer Online" },
        { to: "/seo-guide", label: "SEO Filename Guide" },
      ]}
    />
  );
}
