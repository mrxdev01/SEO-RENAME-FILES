import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { initFreshness } from "../lib/freshness";
import { GA4 } from "../lib/analytics";


import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "google-site-verification", content: "J92HQal9vkeQsPf-DcVALEQR9lx8-iyuu_3dCC9wDHI" },
      { name: "msvalidate.01", content: "8C29D19B32844D9F2F76EC771B014B96" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0a7d4a" },
      { property: "og:site_name", content: "SEO Renamer" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Bulk SEO File Renamer for Images & Files" },
      { property: "og:title", content: "Bulk SEO File Renamer for Images & Files" },
      { name: "twitter:title", content: "Bulk SEO File Renamer for Images & Files" },
      { name: "description", content: "Bulk image renamer for SEO. Upload images and keywords to generate unique, SEO-optimized filenames." },
      { property: "og:description", content: "Bulk image renamer for SEO. Upload images and keywords to generate unique, SEO-optimized filenames." },
      { name: "twitter:description", content: "Bulk image renamer for SEO. Upload images and keywords to generate unique, SEO-optimized filenames." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/QXYQrMDxszRLMxbmXllnxZsAry93/social-images/social-1782116988224-brand-icon.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/QXYQrMDxszRLMxbmXllnxZsAry93/social-images/social-1782116988224-brand-icon.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // Same-origin favicons (Google's favicon crawler prefers same-origin, well-sized icons)
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/icon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icon-192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/icon-512.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/icon-180.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      // Hint Google that the CDN brand icon represents the same logo
      { rel: "alternate", hrefLang: "en-in", href: "https://renameseofiles.in/" },
      { rel: "alternate", hrefLang: "en", href: "https://renameseofiles.in/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://renameseofiles.in/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              "@id": "https://renameseofiles.in/#webapp",
              name: "Rename SEO Files",
              url: "https://renameseofiles.in/",
              description:
                "Free online bulk image and file renamer. Automatically rename images and files with your custom SEO keywords — 100% in-browser.",
              applicationCategory: "UtilitiesApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript. Modern browser.",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              featureList: [
                "Bulk image renamer",
                "Custom keyword file renamer",
                "Automatic SEO filename generator",
                "Alt-text CSV export",
                "100% in-browser, no upload",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://renameseofiles.in/#website",
              url: "https://renameseofiles.in/",
              name: "Rename SEO Files",
              publisher: { "@id": "https://renameseofiles.in/#org" },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://renameseofiles.in/?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "Organization",
              "@id": "https://renameseofiles.in/#org",
              name: "Rename SEO Files",
              url: "https://renameseofiles.in/",
              logo: {
                "@type": "ImageObject",
                url: "https://renameseofiles.in/icon-512.png",
                width: 512,
                height: 512,
              },
              sameAs: ["https://renameseofiles.in/"],
            },
            {
              "@type": "HowTo",
              name: "How to bulk rename images for SEO",
              description:
                "Rename multiple images at once with SEO-friendly keyword-based filenames, 100% in your browser.",
              step: [
                { "@type": "HowToStep", position: 1, name: "Upload files", text: "Drag and drop your images or files into the renamer." },
                { "@type": "HowToStep", position: 2, name: "Add keywords", text: "Enter the SEO keywords you want in the new filenames." },
                { "@type": "HowToStep", position: 3, name: "Generate", text: "The app creates clean, lowercase, hyphenated, unique filenames." },
                { "@type": "HowToStep", position: 4, name: "Download", text: "Download all renamed files as a ZIP, plus an optional alt-text CSV." },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Is Rename SEO Files really free?",
                  acceptedAnswer: { "@type": "Answer", text: "Yes. The bulk renamer is 100% free, with no signup, no watermark, and no upload limits on the free tier." },
                },
                {
                  "@type": "Question",
                  name: "Are my files uploaded to a server?",
                  acceptedAnswer: { "@type": "Answer", text: "No. Renaming happens entirely in your browser using JavaScript. Your files never leave your device." },
                },
                {
                  "@type": "Question",
                  name: "What file types are supported?",
                  acceptedAnswer: { "@type": "Answer", text: "All common image formats (JPG, JPEG, PNG, WebP, GIF, SVG) and any other file type — extensions and binary contents are preserved." },
                },
                {
                  "@type": "Question",
                  name: "Why are SEO-friendly filenames important?",
                  acceptedAnswer: { "@type": "Answer", text: "Search engines use filenames as a signal for image search ranking. Descriptive, keyword-based, hyphenated, lowercase filenames help your images get found." },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    initFreshness();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GA4 />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
