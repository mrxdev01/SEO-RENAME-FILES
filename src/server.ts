import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// FNV-1a 32-bit hash — cheap, good enough for ETag generation.
function fnv1a(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

async function withETag(request: Request, response: Response): Promise<Response> {
  if (response.status !== 200 || !response.body) return response;
  if (response.headers.has("etag")) {
    // Still honor If-None-Match for an existing etag.
    const inm = request.headers.get("if-none-match");
    if (inm && inm === response.headers.get("etag")) {
      return new Response(null, { status: 304, headers: response.headers });
    }
    return response;
  }
  const body = await response.clone().arrayBuffer();
  const etag = `W/"${fnv1a(
    new TextDecoder().decode(new Uint8Array(body).subarray(0, 4096)) + body.byteLength,
  )}"`;
  const headers = new Headers(response.headers);
  headers.set("etag", etag);
  const inm = request.headers.get("if-none-match");
  if (inm === etag) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Cache policy for the edge runtime (Cloudflare Workers auto-applies Brotli/gzip
// based on Accept-Encoding; we only need to send the right Cache-Control header).
async function applyCacheHeaders(request: Request, response: Response): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const contentType = response.headers.get("content-type") ?? "";
  const isHtml = contentType.includes("text/html");

  // Version manifest must always be fresh — drives client-side update detection.
  if (path === "/version.json") {
    const headers = new Headers(response.headers);
    headers.set("cache-control", "no-store, must-revalidate");
    headers.set("pragma", "no-cache");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  // Service worker file must never be cached so updates roll out instantly.
  if (path === "/sw.js" || path === "/service-worker.js") {
    const headers = new Headers(response.headers);
    headers.set("cache-control", "no-cache, no-store, must-revalidate");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  // Never rewrite explicit cache headers from server routes (sitemap.xml etc.),
  // except HTML which we always force-revalidate.
  if (response.headers.has("cache-control") && !isHtml) return response;

  const headers = new Headers(response.headers);

  // Hashed Vite assets — safe to cache for a year.
  if (/^\/(_build|assets|_server)\//.test(path) || /\.[a-f0-9]{8,}\.[a-z0-9]+$/i.test(path)) {
    headers.set("cache-control", "public, max-age=31536000, immutable");
  } else if (/\.(?:png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|otf)$/i.test(path)) {
    headers.set("cache-control", "public, max-age=604800, stale-while-revalidate=86400");
  } else if (path === "/robots.txt") {
    headers.set("cache-control", "public, max-age=86400");
  } else if (isHtml) {
    // HTML: force browser revalidation on every navigation. ETag below makes
    // 304s cheap, so users see edits immediately but bandwidth stays low.
    headers.set("cache-control", "no-cache, must-revalidate");
    headers.set("vary", "Accept-Encoding");
  }
  const next = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
  if (isHtml) return withETag(request, next);
  return next;
}


export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return await applyCacheHeaders(request, normalized);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }
  },
};
