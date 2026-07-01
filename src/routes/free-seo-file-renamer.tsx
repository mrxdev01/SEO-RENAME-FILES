import { createFileRoute } from "@tanstack/react-router";
import { KeywordLanding, buildToolJsonLd } from "@/components/KeywordLanding";
import ogCover from "@/assets/og-cover.jpg.asset.json";

const TITLE = "Free SEO File Renamer — Bulk Rename Files with Keywords | Rename SEO Files";
const DESC = "100% free SEO file renamer. Bulk rename images and files using your own keywords — no signup, no upload, no watermark, no limits. Runs in your browser.";
const URL = "https://renameseofiles.in/free-seo-file-renamer";
const OG = `https://renameseofiles.in${ogCover.url}`;

const faqs = [
  { q: "Is this SEO file renamer really 100% free?", a: "Yes. No signup, no payment, no watermark, no daily limit. The tool is funded as a free utility, not a freemium product." },
  { q: "What's the catch?", a: "There isn't one. Files are processed in your browser so there's no server cost per user, which is why the tool can stay free." },
  { q: "Do I need to create an account?", a: "No account, no email, no login. Open the page and start renaming." },
  { q: "Can I use it for client work?", a: "Yes. Agencies, freelancers, and ecommerce teams use it daily. The CSV export is designed for handoff." },
  { q: "Will the tool ever start charging?", a: "The core renamer will stay free. Any future paid features would be optional add-ons that don't restrict the current functionality." },
];

export const Route = createFileRoute("/free-seo-file-renamer")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "free seo file renamer, free bulk file renamer, free image renamer, no signup file renamer, free seo tool" },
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
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildToolJsonLd({ name: "Free SEO File Renamer", url: URL, description: DESC, breadcrumbName: "Free SEO File Renamer", faqs })) }],
  }),
  component: Page,
});

function Page() {
  return (
    <KeywordLanding
      h1="Free SEO File Renamer — No Signup, No Upload"
      primaryKeyword="free SEO file renamer"
      intro="The fastest free way to bulk rename images and files with your own SEO keywords. No account, no upload, no limits — just open and rename."
      benefits={[
        { title: "Truly free, no upsell", body: "Unlimited use, no watermark, no daily cap, no premium tier hiding the useful features." },
        { title: "Zero signup friction", body: "No email, no Google login, no cookie wall. Open the homepage and start renaming." },
        { title: "Private — your files stay local", body: "Everything runs in your browser. Nothing is uploaded or logged." },
        { title: "Pro-grade output", body: "Anti-stuffing filenames, alt-text CSV, ZIP packaging — features paid tools charge for." },
      ]}
      steps={[
        { title: "Open the tool", body: "No install, no extension, no signup." },
        { title: "Add files + keywords", body: "Drop files, paste keywords — that's it." },
        { title: "Download free", body: "ZIP your renamed batch and grab the alt-text CSV. Forever." },
      ]}
      examples={[
        { bad: "IMG_2031.jpg", good: "blue-running-shoes-men.jpg" },
        { bad: "final final v2.pdf", good: "annual-seo-strategy-2025.pdf" },
        { bad: "screencast 2024-09-04.mp4", good: "product-onboarding-walkthrough.mp4" },
      ]}
      faqs={faqs}
      relatedLinks={[
        { to: "/bulk-file-renamer", label: "Bulk File Renamer Online" },
        { to: "/image-seo-renamer", label: "Image SEO Renamer" },
        { to: "/seo-filename-generator", label: "SEO Filename Generator" },
        { to: "/rename-images-for-seo", label: "Rename Images for SEO" },
      ]}
    />
  );
}
