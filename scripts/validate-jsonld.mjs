#!/usr/bin/env node
/**
 * Validate JSON-LD structured data on every built HTML page.
 *
 * - Walks .output/public/**\/*.html
 * - Extracts every <script type="application/ld+json">
 * - Verifies JSON parses, has @context + @type, and known root types.
 *
 * Exits non-zero on any failure so CI catches SEO regressions early.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".output/public";
const VALID_TYPES = new Set([
  "WebApplication", "WebSite", "Organization", "Article",
  "FAQPage", "HowTo", "BreadcrumbList", "Product",
]);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

let errors = 0;
let scriptsChecked = 0;
const files = walk(ROOT);

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    scriptsChecked++;
    const raw = m[1].trim();
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      console.error(`✗ ${file}: invalid JSON in JSON-LD — ${e.message}`);
      errors++;
      continue;
    }
    const nodes = parsed["@graph"] ?? [parsed];
    for (const node of nodes) {
      if (!node["@context"] && !parsed["@context"]) {
        console.error(`✗ ${file}: missing @context`);
        errors++;
      }
      if (!node["@type"]) {
        console.error(`✗ ${file}: missing @type on node`);
        errors++;
        continue;
      }
      if (!VALID_TYPES.has(node["@type"])) {
        console.warn(`! ${file}: unknown @type "${node["@type"]}" (allowed but not in whitelist)`);
      }
    }
  }
}

console.log(`Checked ${scriptsChecked} JSON-LD blocks across ${files.length} HTML files.`);
if (errors > 0) {
  console.error(`\n${errors} structured-data error(s) found.`);
  process.exit(1);
}
console.log("✓ All JSON-LD blocks valid.");
