module.exports = {
  ci: {
    collect: {
      // Static pages built by `bun run build` land in .output/public (TanStack Start + Nitro).
      staticDistDir: ".output/public",
      url: [
        "http://localhost/index.html",
        "http://localhost/how-it-works/index.html",
        "http://localhost/seo-guide/index.html",
        "http://localhost/faq/index.html",
        "http://localhost/privacy/index.html",
      ],
      numberOfRuns: 1,
      settings: {
        preset: "desktop",
        chromeFlags: "--no-sandbox",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["warn", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "meta-description": "error",
        "document-title": "error",
        "html-has-lang": "error",
        "structured-data": "off",
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
