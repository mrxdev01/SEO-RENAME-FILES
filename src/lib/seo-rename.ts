/**
 * Google-safe SEO filename generator.
 *
 * Pipeline (all client-side, deterministic per batch):
 *  1. parseKeywords()        — normalize, dedupe user input (no invented words).
 *  2. classifyKeyword()      — tag each phrase with intent buckets
 *                              (material | product | audience | style | size | use-case | commercial).
 *  3. scoreKeyword()         — rank phrases by SEO strength
 *                              (long-tail, product noun, material/audience, low commercial-spam).
 *  4. buildFilenameParts()   — pick a strong PRIMARY phrase and blend ONE
 *                              SECONDARY phrase whose words add new meaning
 *                              (no duplicate words, no keyword stuffing).
 *  5. slugify()              — ASCII-fold → lowercase → hyphenated → cap 70.
 *  6. ensureUnique()         — semantic dedupe (sorted-token signature) +
 *                              clean 01/02/03 numeric suffix when needed.
 *  7. scoreFilename()        — 0–100 Google-safe score, no ranking promises.
 *  8. buildMeta()            — alt text / title / caption from user keywords only.
 *
 * Strict rule: NEVER inject vocabulary the user didn't provide.
 */

// ---------------- Dictionaries (intent detection only — not injected into output) ----------------

const AUDIENCE = new Set([
  "men", "women", "man", "woman", "kids", "kid", "boys", "boy", "girls", "girl",
  "unisex", "baby", "babies", "teens", "teen", "ladies", "gents", "adults", "children",
]);

const MATERIAL = new Set([
  "cotton", "silk", "linen", "wool", "polyester", "denim", "leather", "nylon",
  "cashmere", "velvet", "satin", "chiffon", "rayon", "viscose", "jute", "canvas",
  "organic", "pure", "bamboo", "khadi", "lycra", "spandex", "fleece",
]);

const STYLE = new Set([
  "half", "full", "short", "long", "sleeve", "sleeves", "slim", "regular", "fit",
  "oversized", "printed", "plain", "striped", "checked", "embroidered", "casual",
  "formal", "round", "neck", "v-neck", "collared", "hooded", "zipped", "ribbed",
  "fitted", "loose", "flared", "tapered", "skinny", "baggy",
]);

const SIZE = new Set([
  "xs", "s", "m", "l", "xl", "xxl", "xxxl",
  "small", "medium", "large", "plus", "size", "tall",
]);

const USECASE_HINTS = new Set([
  "office", "party", "wedding", "gym", "running", "sleeping", "summer", "winter",
  "travel", "everyday", "festive", "school", "college", "work", "outdoor", "beach",
  "training", "marathon",
]);

const COMMERCIAL = new Set([
  "buy", "cheap", "best", "sale", "online", "price", "branded", "premium",
  "discount", "offer", "deal", "lowest", "cheapest", "free", "shipping", "shop",
]);

const PRODUCTS = new Set([
  "shirt", "shirts", "tshirt", "tshirts", "t-shirt", "jeans", "pants", "trousers",
  "dress", "dresses", "kurta", "kurti", "saree", "sari", "jacket", "coat", "sweater",
  "hoodie", "shoes", "sneakers", "boots", "sandals", "bag", "bags", "backpack",
  "watch", "hat", "cap", "scarf", "belt", "wallet", "ring", "earrings", "necklace",
  "lehenga", "blazer", "suit", "skirt", "shorts", "top", "tops", "blouse",
]);

const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "of", "in", "on", "at", "to", "with", "by",
]);

// "for" is a connector we WANT to keep (reads naturally: "shirt for men").
const CONNECTORS = new Set(["for"]);

/**
 * Qualifier words that feel grammatically incomplete when they sit at the
 * tail of a filename (e.g. "...printed-shirt-for-men-full" — "full" what?).
 * These adjectives normally pair with a following noun like "sleeve", "fit",
 * "neck", "size", "cotton", "cut". When they end up as the LAST token we
 * drop them so the filename stays natural and Google-readable.
 *
 * Also dropped when they end up as the FIRST token without their noun pair.
 */
const DANGLING_QUALIFIERS = new Set([
  "full", "half", "short", "long", "slim", "regular", "oversized", "fitted",
  "loose", "flared", "tapered", "skinny", "baggy", "plus", "tall",
  "round", "v", "v-neck", "hooded", "zipped", "ribbed", "collared",
  "pure", "organic", "printed", "plain", "striped", "checked", "embroidered",
  "casual", "formal",
]);

// ---------------- Types ----------------

export type Intent =
  | "product"
  | "material"
  | "audience"
  | "style"
  | "size"
  | "usecase"
  | "commercial"
  | "modifier";

export interface ClassifiedKeyword {
  phrase: string;           // normalized "pure cotton shirt for men"
  tokens: string[];         // ["pure","cotton","shirt","for","men"]
  intents: Set<Intent>;     // {material, product, audience}
  score: number;            // SEO strength score
}

export interface RenameResult {
  originalName: string;
  newName: string;
  primary: string;
  secondary?: string;
  intents: Intent[];
  score: number;             // 0..100
  altText: string;
  title: string;
  caption: string;
}

// ---------------- 1. Parse ----------------

export function parseKeywords(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const line of raw.split(/[\n,;]+/)) {
    const k = line.trim().toLowerCase().replace(/\s+/g, " ");
    if (!k) continue;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(k);
  }
  return out;
}

// ---------------- 2. Classify ----------------

export function classifyKeyword(phrase: string): ClassifiedKeyword {
  const tokens = phrase.split(/\s+/).filter(Boolean);
  const intents = new Set<Intent>();
  for (const t of tokens) {
    if (PRODUCTS.has(t)) intents.add("product");
    if (MATERIAL.has(t)) intents.add("material");
    if (AUDIENCE.has(t)) intents.add("audience");
    if (STYLE.has(t)) intents.add("style");
    if (SIZE.has(t)) intents.add("size");
    if (USECASE_HINTS.has(t)) intents.add("usecase");
    if (COMMERCIAL.has(t)) intents.add("commercial");
  }
  if (intents.size === 0) intents.add("modifier");
  return { phrase, tokens, intents, score: scoreKeyword(tokens, intents) };
}

// ---------------- 3. Score keyword ----------------

function scoreKeyword(tokens: string[], intents: Set<Intent>): number {
  let s = 0;
  const wc = tokens.filter((t) => !STOPWORDS.has(t)).length;
  // Long-tail sweet spot 3..5 words.
  if (wc >= 3 && wc <= 5) s += 6;
  else if (wc === 6) s += 4;
  else if (wc === 2) s += 2;
  else if (wc >= 7) s += 1;
  if (intents.has("product")) s += 5;
  if (intents.has("material")) s += 3;
  if (intents.has("audience")) s += 3;
  if (intents.has("style")) s += 2;
  if (intents.has("usecase")) s += 2;
  if (intents.has("commercial")) s -= 4;     // Google-safe: avoid spammy commerce terms
  // Specificity bonus: more distinct intents = clearer meaning.
  s += intents.size;
  return s;
}

export function classifyAll(keywords: string[]): ClassifiedKeyword[] {
  return keywords.map(classifyKeyword).sort((a, b) => b.score - a.score);
}

// ---------------- 4. Build filename parts ----------------

/** Sorted-unique-token signature for semantic dedupe. */
function signature(tokens: string[]): string {
  const meaningful = tokens.filter((t) => !STOPWORDS.has(t) && !CONNECTORS.has(t));
  return [...new Set(meaningful)].sort().join("|");
}

/** Pick a secondary phrase that adds NEW words to the primary. Returns null if none useful. */
function pickSecondary(
  primary: ClassifiedKeyword,
  pool: ClassifiedKeyword[],
): ClassifiedKeyword | null {
  const have = new Set(primary.tokens);
  let best: ClassifiedKeyword | null = null;
  let bestGain = 0;
  for (const cand of pool) {
    if (cand.phrase === primary.phrase) continue;
    const newWords = cand.tokens.filter((t) => !have.has(t) && !STOPWORDS.has(t));
    if (newWords.length === 0) continue;
    // Prefer secondaries that introduce style / usecase / material when primary lacks them.
    const adds = new Set<Intent>();
    for (const i of cand.intents) if (!primary.intents.has(i)) adds.add(i);
    const gain = newWords.length + adds.size * 2 + cand.score * 0.1;
    if (gain > bestGain) {
      bestGain = gain;
      best = cand;
    }
  }
  return best;
}

/**
 * Sanitize connector words ("for", etc.) so filenames never end up grammatically
 * broken like "printed-men-shirt-for". A connector survives ONLY when it is
 * sandwiched between two meaningful (non-stopword, non-connector) tokens, and
 * for the specific connector "for" the right-hand neighbor must be an audience
 * or use-case word (e.g. "shirt-for-men", "shoes-for-running").
 */
function sanitizeConnectors(tokens: string[]): string[] {
  const isWord = (t: string | undefined) =>
    !!t && !CONNECTORS.has(t) && !STOPWORDS.has(t);
  const out: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (CONNECTORS.has(t)) {
      const prev = out[out.length - 1];
      const next = tokens[i + 1];
      if (!isWord(prev) || !isWord(next)) continue;
      if (t === "for" && !(AUDIENCE.has(next) || USECASE_HINTS.has(next))) continue;
    }
    out.push(t);
  }
  // Belt-and-braces: never let a connector/stopword sit at the edges.
  while (out.length && (CONNECTORS.has(out[out.length - 1]) || STOPWORDS.has(out[out.length - 1]))) out.pop();
  while (out.length && (CONNECTORS.has(out[0]) || STOPWORDS.has(out[0]))) out.shift();
  return out;
}

/**
 * Token-aware slug-length trim: keep adding tokens until the resulting
 * hyphenated slug would exceed `maxLen`. Prevents slugify() from cutting
 * a word in half and leaving a half-word at the tail.
 */
function fitTokensToSlug(tokens: string[], maxLen = 70): string[] {
  const out: string[] = [];
  let len = 0;
  for (const t of tokens) {
    const add = (out.length === 0 ? 0 : 1) + t.length;
    if (len + add > maxLen) break;
    out.push(t);
    len += add;
  }
  return out.length ? out : tokens.slice(0, 1);
}

/**
 * Drop trailing qualifier words (e.g. "full", "half", "pure", "printed") that
 * normally need a following noun ("sleeve", "cotton", "shirt"). When they
 * land at the tail of the filename — usually because a longer phrase was
 * truncated — they read as meaningless fragments and hurt SEO.
 * Same treatment for the head of the filename.
 */
function trimDanglingQualifiers(tokens: string[]): string[] {
  const out = [...tokens];
  // Need at least one meaningful anchor (product/audience/material/usecase) to keep meaning.
  const hasAnchor = (arr: string[]) =>
    arr.some((t) => PRODUCTS.has(t) || AUDIENCE.has(t) || MATERIAL.has(t) || USECASE_HINTS.has(t));
  while (out.length > 1 && DANGLING_QUALIFIERS.has(out[out.length - 1]) && hasAnchor(out.slice(0, -1))) {
    out.pop();
    // Also strip a trailing connector/stopword exposed by the pop.
    while (out.length && (CONNECTORS.has(out[out.length - 1]) || STOPWORDS.has(out[out.length - 1]))) out.pop();
  }
  while (out.length > 1 && DANGLING_QUALIFIERS.has(out[0]) && hasAnchor(out.slice(1))) {
    out.shift();
  }
  return out;
}

/** Merge primary + secondary tokens with stuffing protection (no duplicate words). */
function mergeTokens(primary: string[], secondary: string[] | null): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of primary) {
    if (STOPWORDS.has(t)) continue;
    // Keep connectors in place tentatively — sanitizeConnectors() will decide.
    if (CONNECTORS.has(t)) { out.push(t); continue; }
    if (seen.has(t)) continue;
    seen.add(t);
    out.push(t);
  }
  if (secondary) {
    // Only contribute genuinely new, content-bearing words. Connectors from
    // the secondary phrase lose their grammatical context once merged, so drop them.
    for (const t of secondary) {
      if (STOPWORDS.has(t) || CONNECTORS.has(t)) continue;
      if (seen.has(t)) continue;
      seen.add(t);
      out.push(t);
    }
  }
  // 1. fix connector grammar 2. fit to slug length 3. strip dangling qualifiers
  const sanitized = sanitizeConnectors(out);
  const fitted = fitTokensToSlug(sanitized, 70);
  return trimDanglingQualifiers(sanitizeConnectors(fitted));
}

// ---------------- 5. Slugify ----------------

export function slugify(input: string, maxLen = 70): string {
  const ascii = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  let slug = ascii.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (slug.length > maxLen) {
    slug = slug.slice(0, maxLen).replace(/-[^-]*$/, "").replace(/-+$/, "");
    if (!slug) slug = ascii.replace(/[^a-z0-9]+/g, "-").slice(0, maxLen).replace(/-+$/, "");
  }
  return slug || "image";
}

function getExt(name: string): string {
  const m = name.match(/\.([a-z0-9]+)$/i);
  return m ? `.${m[1].toLowerCase()}` : "";
}

// ---------------- 6. SEO score (0..100) ----------------

export function scoreFilename(opts: {
  base: string;        // slug without extension/suffix
  tokens: string[];
  intents: Set<Intent>;
  unique: boolean;
}): number {
  const { base, tokens, intents, unique } = opts;
  let s = 0;
  // Length sweet spot
  const len = base.length;
  if (len >= 25 && len <= 60) s += 20;
  else if (len >= 15 && len <= 70) s += 14;
  else if (len < 15) s += 6;
  else s += 4;
  // Intents
  if (intents.has("product")) s += 15;
  if (intents.has("audience")) s += 10;
  if (intents.has("material") || intents.has("style") || intents.has("usecase")) s += 10;
  // No commercial spam
  if (!intents.has("commercial")) s += 10;
  // Uniqueness
  if (unique) s += 10;
  // Long-tail (>=3 meaningful tokens)
  const meaningful = tokens.filter((t) => !STOPWORDS.has(t) && !CONNECTORS.has(t));
  if (meaningful.length >= 3) s += 10;
  else if (meaningful.length === 2) s += 5;
  // No repeated word
  if (new Set(tokens).size === tokens.length) s += 10;
  // All hyphenated lowercase (URL-safe)
  if (/^[a-z0-9-]+$/.test(base)) s += 5;
  return Math.max(0, Math.min(100, s));
}

// ---------------- 7. Meta (alt / title / caption) — user keywords only ----------------

function titleCase(s: string): string {
  return s.replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

function buildMeta(primary: string, secondary: string | null): {
  altText: string;
  title: string;
  caption: string;
} {
  const p = primary.trim();
  const s = secondary?.trim() ?? "";
  const altText = titleCase(p) + (s ? ` — ${titleCase(s)}` : "");
  const title = titleCase(p);
  const caption = s
    ? `${titleCase(p)}. Also known as ${s}.`
    : `${titleCase(p)}.`;
  return { altText, title, caption };
}

// ---------------- 8. Public batch API ----------------

interface BatchState {
  /** signature -> next numeric suffix to use */
  sigCount: Map<string, number>;
  /** set of full filenames already issued */
  used: Set<string>;
}

function newBatchState(): BatchState {
  return { sigCount: new Map(), used: new Set() };
}

function generateOne(
  originalName: string,
  classified: ClassifiedKeyword[],
  rotation: number,
  state: BatchState,
): RenameResult {
  // Pick primary by rotating through top-scored keywords so multiple files
  // don't all use #1. This is the "rotate keyword combinations" rule.
  const primary = classified[rotation % classified.length];
  const secondary = pickSecondary(primary, classified);

  const merged = mergeTokens(primary.tokens, secondary?.tokens ?? null);
  const base = slugify(merged.join(" "));
  const ext = getExt(originalName);

  const sig = signature(merged);
  // Numeric suffix: 01, 02, 03 — clean and SEO-natural.
  const next = (state.sigCount.get(sig) ?? 0) + 1;
  state.sigCount.set(sig, next);
  const suffix = String(next).padStart(2, "0");

  let name = `${base}-${suffix}${ext}`;
  // Extremely defensive: ensure absolute uniqueness even across signature collisions.
  let bump = next;
  while (state.used.has(name)) {
    bump += 1;
    name = `${base}-${String(bump).padStart(2, "0")}${ext}`;
  }
  state.used.add(name);

  const allIntents = new Set<Intent>(primary.intents);
  if (secondary) for (const i of secondary.intents) allIntents.add(i);

  const score = scoreFilename({
    base,
    tokens: merged,
    intents: allIntents,
    unique: true,
  });

  const meta = buildMeta(primary.phrase, secondary?.phrase ?? null);

  return {
    originalName,
    newName: name,
    primary: primary.phrase,
    secondary: secondary?.phrase,
    intents: [...allIntents],
    score,
    ...meta,
  };
}

export function generateBatch(
  files: { name: string }[],
  keywords: string[],
  rotationOffset = 0,
): RenameResult[] {
  if (!keywords.length) {
    return files.map((f) => ({
      originalName: f.name,
      newName: f.name,
      primary: "",
      intents: [],
      score: 0,
      altText: "",
      title: "",
      caption: "",
    }));
  }
  const classified = classifyAll(keywords);
  const state = newBatchState();
  return files.map((f, i) =>
    generateOne(f.name, classified, i + rotationOffset, state),
  );
}

/** Regenerate a single file inside an existing batch (preserves uniqueness of others). */
export function regenerateOne(
  originalName: string,
  keywords: string[],
  others: RenameResult[],
  attempt = 0,
  previousName?: string,
): RenameResult {
  const classified = classifyAll(keywords);
  if (!classified.length) {
    return {
      originalName, newName: originalName, primary: "", intents: [],
      score: 0, altText: "", title: "", caption: "",
    };
  }

  const buildState = (): BatchState => {
    const s = newBatchState();
    for (const o of others) {
      s.used.add(o.newName);
      const base = o.newName.replace(/-\d+\.[^.]+$/, "");
      s.sigCount.set(base, (s.sigCount.get(base) ?? 0) + 1);
    }
    if (previousName) s.used.add(previousName);
    return s;
  };

  // Try several rotations so the new name is genuinely different from the previous one.
  const maxTries = Math.max(6, classified.length * 2);
  let last: RenameResult | null = null;
  for (let i = 0; i < maxTries; i++) {
    const rotation =
      attempt + i + Math.floor(Math.random() * Math.max(1, classified.length));
    const result = generateOne(originalName, classified, rotation, buildState());
    last = result;
    if (!previousName || result.newName !== previousName) return result;
  }
  return last!;
}

// ---------------- 9. CSV export ----------------

function csvCell(v: string): string {
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
  return v;
}

export function buildCsv(rows: RenameResult[]): string {
  const header = [
    "old_filename", "new_filename", "seo_score",
    "alt_text", "title", "caption", "intents",
  ];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push([
      csvCell(r.originalName),
      csvCell(r.newName),
      String(r.score),
      csvCell(r.altText),
      csvCell(r.title),
      csvCell(r.caption),
      csvCell(r.intents.join("|")),
    ].join(","));
  }
  return lines.join("\n");
}
