import { useEffect, useState } from "react";
import { Download, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { RenameResult } from "@/lib/seo-rename";

export interface RenamedFile extends RenameResult {
  id: string;
  file: File;
}

interface Props {
  items: RenamedFile[];
  onRegenerate: (id: string) => void;
  onRemove: (id: string) => void;
  onDownload: (id: string) => void;
}

function extOf(name: string): string {
  const m = name.match(/\.([a-z0-9]+)$/i);
  return m ? m[1].toLowerCase() : "file";
}

function Thumb({ file }: { file: File }) {
  const isImage = file.type.startsWith("image/");
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!isImage || typeof window === "undefined") return;
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file, isImage]);
  if (!isImage) {
    return (
      <div
        className="grid size-12 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-mono font-semibold uppercase text-muted-foreground ring-1 ring-border"
        title={file.type || "file"}
      >
        {extOf(file.name).slice(0, 4)}
      </div>
    );
  }
  if (!url) {
    return <div className="size-12 shrink-0 rounded-md bg-muted ring-1 ring-border" />;
  }
  return (
    <img
      src={url}
      alt=""
      className="size-12 shrink-0 rounded-md object-cover ring-1 ring-border"
      loading="lazy"
    />
  );
}

function ScorePill({ score }: { score: number }) {
  const tone =
    score >= 80 ? "bg-accent/15 text-accent ring-accent/30"
    : score >= 60 ? "bg-amber-500/15 text-amber-400 ring-amber-500/30"
    : "bg-rose-500/15 text-rose-400 ring-rose-500/30";
  return (
    <span
      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-mono font-medium ring-1 ${tone}`}
      title="Google-safe SEO score (heuristic, not a ranking promise)"
    >
      {score}
    </span>
  );
}

export function FileList({ items, onRegenerate, onRemove, onDownload }: Props) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? items : items.slice(0, 50);
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="grid grid-cols-[auto_1fr_1.4fr_auto_auto] items-center gap-3 border-b bg-muted/40 px-4 py-2.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <span className="w-12">Preview</span>
        <span>Original</span>
        <span>SEO filename</span>
        <span className="w-12 text-center">Score</span>
        <span className="w-20 text-right">Actions</span>
      </div>
      <ul className="divide-y">
        {visible.map((it) => (
          <li
            key={it.id}
            className="grid grid-cols-[auto_1fr_1.4fr_auto_auto] items-center gap-3 px-4 py-2.5"
          >
            <Thumb file={it.file} />
            <span className="truncate text-sm text-muted-foreground" title={it.file.name}>
              {it.file.name}
            </span>
            <div className="min-w-0">
              <div className="truncate font-mono text-sm text-accent" title={it.newName}>
                {it.newName}
              </div>
              {it.intents.length > 0 && (
                <div className="mt-0.5 flex flex-wrap gap-1">
                  {it.intents.slice(0, 4).map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="px-1 py-0 text-[10px] font-normal capitalize"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            <div className="w-12 text-center">
              <ScorePill score={it.score} />
            </div>
            <div className="flex justify-end gap-1">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDownload(it.id)}
                title="Download file"
              >
                <Download className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onRegenerate(it.id)}
                title="Regenerate name"
              >
                <RefreshCw className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onRemove(it.id)}
                title="Remove"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {items.length > 50 && (
        <div className="border-t bg-muted/30 px-4 py-2 text-center">
          <Button variant="ghost" size="sm" onClick={() => setShowAll((s) => !s)}>
            {showAll ? "Show first 50" : `Show all ${items.length}`}
          </Button>
        </div>
      )}
    </div>
  );
}
