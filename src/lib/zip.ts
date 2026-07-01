// JSZip is heavy (~95KB gzip). Load it on demand the first time the user
// clicks "Download ZIP" so it never blocks initial paint / LCP.
export interface ZipEntry {
  name: string;
  file: File | Blob;
}

export async function buildZip(
  entries: ZipEntry[],
  onProgress?: (pct: number) => void,
): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  for (const e of entries) zip.file(e.name, e.file);
  return zip.generateAsync({ type: "blob", compression: "STORE" }, (meta) => {
    onProgress?.(meta.percent);
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
