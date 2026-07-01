import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export interface BlogContent {
  body: ReactNode;
  faqs?: { q: string; a: string }[];
}

const ToolCTA = ({ label = "Try the free renamer →" }: { label?: string }) => (
  <p>
    <Link
      to="/"
      className="!text-accent underline-offset-4 hover:underline"
    >
      {label}
    </Link>
  </p>
);

export const BLOG_CONTENT: Record<string, BlogContent> = {
  "how-to-name-images-for-seo": {
    body: (
      <>
        <p>
          Image filenames are one of the cheapest SEO wins on the web — and one of the most ignored.
          Most sites ship <code>IMG_4421.jpg</code> straight from a camera roll and wonder why their
          images never surface in Google Images. This guide is the full 2026 playbook: every rule,
          every gotcha, and a copy-paste naming template.
        </p>

        <h2 id="why-filenames-matter">Why image filenames still matter in 2026</h2>
        <p>
          Google has openly confirmed that <strong>filenames are a signal</strong> they use to
          understand image content — alongside alt text, surrounding text, and structured data.
          When the filename, alt text, and on-page heading all describe the same thing, Google’s
          confidence in what the image shows goes up. That is what drives image-pack and Google
          Images rankings.
        </p>

        <h2 id="the-rules">The 8 rules of an SEO-friendly filename</h2>
        <ol>
          <li><strong>Lowercase only.</strong> URLs are case-sensitive on Linux servers. Lowercase prevents broken links.</li>
          <li><strong>Hyphens between words.</strong> Google treats hyphens as word separators; underscores glue words together.</li>
          <li><strong>Primary keyword first.</strong> Position 1 carries more semantic weight than position 5.</li>
          <li><strong>Describe what is in the image.</strong> A photo of a red leather handbag is <code>red-leather-handbag-women.jpg</code>, not <code>product-001.jpg</code>.</li>
          <li><strong>3–6 meaningful words.</strong> Long enough to be specific, short enough to read at a glance.</li>
          <li><strong>No keyword stuffing.</strong> <code>shoes-shoes-best-shoes-buy-shoes.jpg</code> is spam. One concept per filename.</li>
          <li><strong>No special characters.</strong> No spaces, no parentheses, no <code>%</code>, no <code>#</code>, no emoji.</li>
          <li><strong>Keep extensions correct.</strong> A <code>.png</code> renamed <code>.jpg</code> will not magically become a JPEG — your CDN will choke.</li>
        </ol>

        <h2 id="template">The naming template</h2>
        <p>Use this in order. Skip parts you do not have.</p>
        <pre><code>[primary-keyword]-[modifier]-[material/color]-[audience]-[use-case].ext</code></pre>
        <p>Examples:</p>
        <ul>
          <li><code>wireless-bluetooth-headphones-noise-cancelling-black.jpg</code></li>
          <li><code>cotton-summer-dress-floral-women-knee-length.jpg</code></li>
          <li><code>standing-desk-walnut-electric-home-office.jpg</code></li>
        </ul>

        <h2 id="pairing">Pairing filename with alt text</h2>
        <p>
          Filename = slug. Alt text = full sentence. They should overlap, not duplicate. The
          filename tells crawlers what the file is; the alt text tells screen readers (and
          crawlers) what the image shows in context.
        </p>
        <table>
          <thead><tr><th>Filename</th><th>Alt text</th></tr></thead>
          <tbody>
            <tr>
              <td><code>red-leather-handbag-women.jpg</code></td>
              <td>Woman holding a red leather handbag with gold hardware on a city street.</td>
            </tr>
          </tbody>
        </table>

        <h2 id="bulk">Doing this at scale</h2>
        <p>
          Renaming 5 images by hand is fine. Renaming 500 product images by hand is a week of
          billable hours. Drop a folder into the free renamer, paste your keyword list, and walk
          away with a ZIP plus an alt-text CSV ready for your CMS.
        </p>
        <ToolCTA label="Bulk rename your images now →" />
      </>
    ),
    faqs: [
      { q: "Do filenames still matter for SEO in 2026?", a: "Yes. Google has repeatedly confirmed filenames are a signal for image understanding. They are not a ranking guarantee, but they consistently help image-pack and Google Images visibility." },
      { q: "How long should an image filename be?", a: "Aim for 3 to 6 meaningful words, usually under 60 characters. Long enough to describe the image, short enough to read at a glance." },
      { q: "Should the filename match the alt text exactly?", a: "No. They should overlap but serve different jobs — filename is a slug, alt text is a full sentence. Matching them word for word looks spammy." },
    ],
  },

  "wordpress-bulk-rename-media-library": {
    body: (
      <>
        <p>
          WordPress is the world’s most popular CMS, and its media library is the world’s most
          common SEO disaster: thousands of <code>IMG_2031.jpg</code>, <code>Screenshot.png</code>,
          and <code>image (3).webp</code> files. Renaming them inside WordPress is technically
          dangerous — change a filename and you break every post that embeds the old URL.
        </p>

        <h2>The safe workflow</h2>
        <ol>
          <li><strong>Export the media library</strong> — use a plugin like Export Media Library or grab the <code>/wp-content/uploads/</code> folder via SFTP.</li>
          <li><strong>Bulk rename locally</strong> with a tool like our free <Link to="/bulk-file-renamer">bulk file renamer</Link>. Paste your keyword list, download a ZIP plus a filename-mapping CSV.</li>
          <li><strong>Re-upload to a fresh folder</strong> in <code>/wp-content/uploads/</code>.</li>
          <li><strong>Run a search-and-replace</strong> on the database (Better Search Replace plugin) — replace each old filename with its new one using the mapping CSV.</li>
          <li><strong>Set 301 redirects</strong> from old image URLs to new ones (Redirection plugin).</li>
          <li><strong>Resubmit your image sitemap</strong> in Google Search Console.</li>
        </ol>

        <h2>What never to do</h2>
        <ul>
          <li>Do not rename files directly via FTP without updating the database. Every post embedding the old URL will show a broken image.</li>
          <li>Do not use the “Media File Renamer” plugin on a live site without a full backup — it cannot always reverse a rename.</li>
          <li>Do not rename featured images one at a time in the admin panel. It takes hours per hundred and skips the mapping step.</li>
        </ul>

        <h2>Pro tip: do it before launch</h2>
        <p>
          If you are migrating to a new site, rename every image BEFORE the import. No URLs to
          redirect, no database to patch, no risk. Just clean filenames from day one.
        </p>
        <ToolCTA label="Rename your media library now →" />
      </>
    ),
    faqs: [
      { q: "Will renaming WordPress images hurt my SEO?", a: "Only if you skip the redirect step. With 301 redirects from old to new URLs, search engines pass authority to the new filename and rankings transfer cleanly." },
      { q: "Can I rename images inside the WordPress admin?", a: "Not in bulk natively. Plugins exist but most do not generate keyword-rich slugs. Renaming locally with a tool like ours and re-uploading is faster and safer at scale." },
    ],
  },

  "shopify-product-image-seo-checklist": {
    body: (
      <>
        <p>
          Shopify product images get crawled aggressively by Google Shopping and Google Images.
          That is free traffic — if your filenames, alt text, and dimensions are right. Here is
          the exact checklist used by stores ranking in image packs.
        </p>

        <h2>The 9-point checklist</h2>
        <ol>
          <li><strong>Filename</strong>: <code>product-name-color-variant.jpg</code>. Never <code>IMG_8841.jpg</code>.</li>
          <li><strong>Alt text</strong>: one sentence describing what the image shows, including the product name and one attribute (color, material, use).</li>
          <li><strong>File format</strong>: WebP for photos (smaller than JPEG), PNG only for logos and graphics with transparency.</li>
          <li><strong>Dimensions</strong>: 2048 × 2048 max for hero images, 800 × 800 for thumbnails. Larger wastes Shopify CDN bandwidth.</li>
          <li><strong>Compression</strong>: under 200 KB per image after compression. Use TinyPNG or Squoosh before upload.</li>
          <li><strong>One image per variant</strong> — color variants must show that color in the lead image.</li>
          <li><strong>Lazy load</strong> below-the-fold images (Shopify themes do this by default; verify in your theme).</li>
          <li><strong>Structured data</strong>: Shopify auto-generates Product JSON-LD with the image URL — make sure your theme passes the right image to it.</li>
          <li><strong>Sitemap</strong>: Shopify auto-includes images. Submit <code>/sitemap.xml</code> in Search Console.</li>
        </ol>

        <h2>The mistake most stores make</h2>
        <p>
          Uploading product images straight from a photographer with names like <code>Final_v3_EDIT.jpg</code>.
          Shopify keeps that filename forever — it ends up in your CDN URL, your sitemap, and
          your structured data. Rename before upload using <Link to="/image-seo-renamer">the image SEO renamer</Link>.
        </p>
        <ToolCTA label="Bulk rename product images →" />
      </>
    ),
    faqs: [
      { q: "Does Shopify let me change image filenames after upload?", a: "No. Shopify locks the filename at upload time. You must delete and re-upload with the new name — which breaks any hardcoded URL. Always rename before upload." },
      { q: "What is the best image format for Shopify products?", a: "WebP for photographs (30 to 50% smaller than JPEG with the same quality). PNG only when you need transparency, like logos." },
    ],
  },

  "filename-vs-alt-text-vs-title": {
    body: (
      <>
        <p>
          Three image SEO signals. Three different jobs. People confuse them constantly. Here is
          what each one actually does, ranked by impact.
        </p>

        <h2>1. Alt text — biggest impact</h2>
        <p>
          Google’s John Mueller has said alt text is the strongest descriptive signal for an image.
          It is also the primary accessibility signal for screen readers. Write a full sentence
          describing what is shown, naturally including the keyword if it fits.
        </p>

        <h2>2. Filename — second biggest, easiest to fix</h2>
        <p>
          A keyword-rich filename reinforces alt text. It is the easiest signal to get right at
          scale — change it once, ship it, done. Stuck on filenames? Use our{" "}
          <Link to="/seo-filename-generator">SEO filename generator</Link>.
        </p>

        <h2>3. Title attribute — almost nothing</h2>
        <p>
          The <code>title</code> attribute shows a tooltip on hover. Google has explicitly said it
          carries little to no SEO weight, and most accessibility tools ignore it. Use it only when
          a hover hint genuinely helps users.
        </p>

        <h2>How they amplify each other</h2>
        <table>
          <thead><tr><th>Signal</th><th>Example</th></tr></thead>
          <tbody>
            <tr><td>Filename</td><td><code>blue-running-shoes-men.jpg</code></td></tr>
            <tr><td>Alt text</td><td>"Blue mesh running shoes for men with white midsole."</td></tr>
            <tr><td>Surrounding text</td><td>"Our blue running shoes for men weigh just 240g…"</td></tr>
          </tbody>
        </table>
        <p>
          When all three describe the same thing in slightly different words, Google’s confidence
          in the image’s topic is high. That is what wins image-pack rankings.
        </p>
        <ToolCTA />
      </>
    ),
    faqs: [
      { q: "Should I copy my alt text into the title attribute?", a: "No. Title carries almost no SEO weight and screen readers usually ignore it. Use title only when a hover hint genuinely helps users." },
      { q: "What is more important — filename or alt text?", a: "Alt text. But filename is the easier one to fix at scale and a strong supporting signal. Do both." },
    ],
  },

  "seo-friendly-filename-examples": {
    body: (
      <>
        <p>
          Real filename examples beat abstract rules. Below are 50+ SEO-friendly filename patterns
          across the industries we see most. Swap the keywords for your own and ship.
        </p>

        <h2>E-commerce</h2>
        <ul>
          <li><code>blue-running-shoes-men.jpg</code></li>
          <li><code>red-leather-handbag-women.jpg</code></li>
          <li><code>wireless-bluetooth-headphones-black.jpg</code></li>
          <li><code>cotton-summer-dress-floral.jpg</code></li>
          <li><code>standing-desk-walnut-electric.jpg</code></li>
          <li><code>vegan-leather-laptop-bag-15-inch.jpg</code></li>
        </ul>

        <h2>SaaS / software screenshots</h2>
        <ul>
          <li><code>project-dashboard-overview.png</code></li>
          <li><code>kanban-board-drag-drop.png</code></li>
          <li><code>billing-settings-stripe.png</code></li>
          <li><code>integration-slack-notifications.png</code></li>
        </ul>

        <h2>Real estate</h2>
        <ul>
          <li><code>3-bedroom-apartment-bandra-mumbai-living-room.jpg</code></li>
          <li><code>villa-goa-private-pool-exterior.jpg</code></li>
          <li><code>office-space-bangalore-koramangala-coworking.jpg</code></li>
        </ul>

        <h2>Food &amp; restaurants</h2>
        <ul>
          <li><code>margherita-pizza-wood-fired-oven.jpg</code></li>
          <li><code>matcha-latte-iced-glass.jpg</code></li>
          <li><code>vegetarian-thali-south-indian.jpg</code></li>
        </ul>

        <h2>Travel</h2>
        <ul>
          <li><code>santorini-blue-domes-sunset.jpg</code></li>
          <li><code>kerala-backwaters-houseboat.jpg</code></li>
          <li><code>tokyo-shibuya-crossing-night.jpg</code></li>
        </ul>

        <h2>Blog / editorial</h2>
        <ul>
          <li><code>seo-keyword-research-flowchart-2026.png</code></li>
          <li><code>react-vs-vue-bundle-size-comparison.png</code></li>
          <li><code>annual-marketing-budget-pie-chart.png</code></li>
        </ul>

        <h2>The pattern</h2>
        <p>Every example follows the same shape: <strong>noun → modifier → context</strong>. Lowercase, hyphenated, 3–6 words, the right extension.</p>
        <ToolCTA label="Generate filenames for your batch →" />
      </>
    ),
  },

  "hyphens-vs-underscores-seo": {
    body: (
      <>
        <p>
          Google has been crystal clear on this for over a decade. Matt Cutts confirmed it in 2011,
          John Mueller re-confirmed it in 2022, and the official Google SEO docs still recommend
          hyphens today. Here is what is actually happening under the hood.
        </p>

        <h2>How Google parses each one</h2>
        <ul>
          <li><strong>Hyphen</strong>: word separator. <code>blue-shoes.jpg</code> reads as "blue" and "shoes".</li>
          <li><strong>Underscore</strong>: word joiner. <code>blue_shoes.jpg</code> reads as the single token "blue_shoes" — which matches nothing.</li>
          <li><strong>Space</strong>: gets URL-encoded to <code>%20</code>. Ugly, fragile, sometimes broken on copy/paste.</li>
          <li><strong>CamelCase</strong>: ambiguous. Google sometimes splits it, sometimes does not.</li>
        </ul>

        <h2>What this means for filenames</h2>
        <p>
          A file called <code>blue_running_shoes_men.jpg</code> is one giant token to Google.
          <code>blue-running-shoes-men.jpg</code> is four ranked keywords. Same descriptive
          content, completely different SEO outcome.
        </p>

        <h2>Fixing legacy underscore URLs</h2>
        <ol>
          <li>List every offending URL (use Screaming Frog or your CMS export).</li>
          <li>Rename with our <Link to="/bulk-file-renamer">bulk file renamer</Link> — converts underscores to hyphens in one click.</li>
          <li>Set 301 redirects from old to new URLs.</li>
          <li>Update internal links to point directly to the new URLs.</li>
        </ol>
        <ToolCTA label="Fix your underscores in bulk →" />
      </>
    ),
    faqs: [
      { q: "Does Google really treat hyphens and underscores differently?", a: "Yes. Google has confirmed this for over a decade. Hyphens are word separators; underscores join words into a single token. Always use hyphens." },
      { q: "Should I 301 redirect old underscore URLs?", a: "Yes, if they have any traffic or backlinks. A 301 passes the existing authority to the new hyphenated URL." },
    ],
  },

  "bulk-rename-1000-files-tutorial": {
    body: (
      <>
        <p>
          Renaming 1000 files used to mean a weekend with the macOS Finder. Here is the modern
          workflow — under 60 seconds, no install, no upload, no signup.
        </p>

        <h2>Step 1: Gather your files</h2>
        <p>
          Drag every file you want to rename into one folder. Mixed types are fine (JPG, PNG, PDF,
          MP4 — all get renamed by filename, contents are untouched).
        </p>

        <h2>Step 2: Prepare your keyword list</h2>
        <p>
          One keyword or phrase per line in a <code>.txt</code> file or just paste them directly.
          Use the keywords you actually target on the pages where these files live. Skip filler
          words like "best" or "buy" — the tool never invents words.
        </p>

        <h2>Step 3: Drop and rename</h2>
        <p>
          Open <Link to="/bulk-file-renamer">the bulk file renamer</Link>, drag your folder in,
          paste your keywords, click Generate. The tool produces a unique SEO-friendly filename
          for every file in your batch.
        </p>

        <h2>Step 4: Download ZIP + CSV</h2>
        <p>
          The ZIP contains every file with its new name. The CSV maps old name → new name → suggested
          alt text — paste it straight into your CMS or hand it to a client.
        </p>

        <h2>Why this is faster than the alternatives</h2>
        <table>
          <thead><tr><th>Method</th><th>1000 files</th></tr></thead>
          <tbody>
            <tr><td>macOS Finder bulk rename</td><td>~30 min, no keywords applied</td></tr>
            <tr><td>Adobe Bridge batch rename</td><td>~15 min, needs install</td></tr>
            <tr><td>Custom Python script</td><td>~2 hours to write, then 30 sec</td></tr>
            <tr><td>Our free web tool</td><td>~45 sec, no install</td></tr>
          </tbody>
        </table>
        <ToolCTA label="Try it now — 1000 files in 45 seconds →" />
      </>
    ),
  },
};
