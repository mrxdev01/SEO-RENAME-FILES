export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  readingMinutes: number;
  tag: string;
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "how-to-name-images-for-seo",
    title: "How to Name Images for SEO (2026 Guide)",
    description:
      "The complete 2026 guide to SEO image filenames: format, length, keywords, anti-stuffing, alt text pairing, and a copy-paste naming template.",
    datePublished: "2026-06-22",
    readingMinutes: 9,
    tag: "Guide",
  },
  {
    slug: "wordpress-bulk-rename-media-library",
    title: "WordPress: Bulk Rename Media Library Files for SEO",
    description:
      "Step-by-step guide to bulk renaming WordPress media library images for SEO — without breaking links or losing alt text.",
    datePublished: "2026-06-22",
    readingMinutes: 7,
    tag: "WordPress",
  },
  {
    slug: "shopify-product-image-seo-checklist",
    title: "Shopify Product Image SEO: Filename + Alt Text Checklist",
    description:
      "A practical Shopify checklist for product image SEO — filename rules, alt text, file format, dimensions, and the one mistake most stores make.",
    datePublished: "2026-06-22",
    readingMinutes: 6,
    tag: "Shopify",
  },
  {
    slug: "filename-vs-alt-text-vs-title",
    title: "Filename vs Alt Text vs Title: What Actually Moves Image Rankings",
    description:
      "Three image SEO signals, three different jobs. Here is what each one does, where Google weights them, and how to write them so they amplify each other.",
    datePublished: "2026-06-22",
    readingMinutes: 5,
    tag: "Guide",
  },
  {
    slug: "seo-friendly-filename-examples",
    title: "50+ SEO-Friendly Filename Examples by Industry",
    description:
      "Real SEO filename examples across e-commerce, SaaS, real estate, food, travel, and more — copy them, swap the keywords, ship.",
    datePublished: "2026-06-22",
    readingMinutes: 8,
    tag: "Examples",
  },
  {
    slug: "hyphens-vs-underscores-seo",
    title: "Why Hyphens Beat Underscores in URLs and Filenames",
    description:
      "Google treats hyphens as word separators and underscores as glue. Here is the official source, what it means for filenames, and how to fix legacy URLs.",
    datePublished: "2026-06-22",
    readingMinutes: 4,
    tag: "Technical",
  },
  {
    slug: "bulk-rename-1000-files-tutorial",
    title: "How to Bulk Rename 1000+ Files for SEO in One Click",
    description:
      "Hands-on tutorial: take a folder of 1000+ messy filenames, paste your keywords, and ship a ZIP of clean SEO-ready files in under a minute.",
    datePublished: "2026-06-22",
    readingMinutes: 5,
    tag: "Tutorial",
  },
];
