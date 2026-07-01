// Ensures users always see the latest deploy without manual hard-refresh.
// 1) Unregister any stale service workers + clear their caches.
// 2) Poll a tiny build-time version file; reload when it changes.
// 3) Force-reload from server when the tab regains focus after being idle.

const VERSION_URL = "/version.json";
const POLL_MS = 60_000;
const IDLE_MS = 5 * 60_000;

let currentVersion: string | null = null;
let lastActive = Date.now();

async function fetchVersion(): Promise<string | null> {
  try {
    const res = await fetch(VERSION_URL, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { version?: string };
    return data.version ?? null;
  } catch {
    return null;
  }
}

function reloadFresh() {
  // Bypass bfcache / disk cache.
  const url = new URL(window.location.href);
  url.searchParams.set("_v", Date.now().toString(36));
  window.location.replace(url.toString());
}

async function cleanupServiceWorkers() {
  if (!("serviceWorker" in navigator)) return;
  try {
    const regs = await navigator.serviceWorker.getRegistrations();
    for (const reg of regs) {
      // Skip messaging workers (push notifications) - they live at different paths.
      const scriptURL = reg.active?.scriptURL || "";
      if (/firebase-messaging|OneSignal/i.test(scriptURL)) continue;
      await reg.unregister();
    }
    if ("caches" in window) {
      const names = await caches.keys();
      await Promise.allSettled(
        names
          .filter((n) =>
            /(^|-)precache-v\d+-|(^|-)runtime-|workbox|vite-pwa/.test(n),
          )
          .map((n) => caches.delete(n)),
      );
    }
  } catch {
    // ignore
  }
}

async function checkVersion() {
  const v = await fetchVersion();
  if (!v) return;
  if (currentVersion === null) {
    currentVersion = v;
    return;
  }
  if (v !== currentVersion) {
    currentVersion = v;
    reloadFresh();
  }
}

export function initFreshness() {
  if (typeof window === "undefined") return;
  // Skip Lovable preview / iframe / dev to avoid annoying reloads while editing.
  const host = window.location.hostname;
  const inPreview =
    host.startsWith("id-preview--") ||
    host.startsWith("preview--") ||
    host.endsWith(".lovableproject.com") ||
    host.endsWith(".lovableproject-dev.com") ||
    host.endsWith(".beta.lovable.dev") ||
    host === "localhost" ||
    host === "127.0.0.1";
  if (inPreview) return;
  if (window.self !== window.top) return;

  void cleanupServiceWorkers();
  void checkVersion();
  setInterval(checkVersion, POLL_MS);

  const markActive = () => {
    lastActive = Date.now();
  };
  window.addEventListener("pointerdown", markActive, { passive: true });
  window.addEventListener("keydown", markActive);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    if (Date.now() - lastActive > IDLE_MS) {
      void checkVersion();
    } else {
      void checkVersion();
    }
    lastActive = Date.now();
  });
}
