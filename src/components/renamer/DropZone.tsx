import { useCallback, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Props {
  onFiles: (files: File[]) => void;
}

// Hard safety cap to keep the browser tab responsive and prevent abuse
// (a 500 MB file in-memory will crash mobile devices).
const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB per file
const MAX_FILES = 2000;

export function DropZone({ onFiles }: Props) {
  const [hover, setHover] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handle = useCallback(
    (list: FileList | null) => {
      if (!list) return;
      const all = Array.from(list);
      const accepted = all.filter((f) => f.size > 0 && f.size <= MAX_FILE_SIZE);
      const tooBig = all.length - accepted.length;
      if (tooBig > 0) toast.error(`${tooBig} file(s) skipped (over 100 MB or empty)`);
      const trimmed = accepted.slice(0, MAX_FILES);
      if (accepted.length > MAX_FILES) {
        toast.warning(`Only first ${MAX_FILES} files added`);
      }
      if (trimmed.length) onFiles(trimmed);
    },
    [onFiles],
  );

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload files to rename"
      onDragOver={(e) => {
        e.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={(e) => {
        e.preventDefault();
        setHover(false);
        handle(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={cn(
        "group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center transition-all",
        hover
          ? "border-accent bg-accent/10 scale-[1.01]"
          : "border-border hover:border-accent/60 hover:bg-accent/5",
      )}
    >
      <div className="rounded-full bg-accent/10 p-4 text-accent transition-transform group-hover:scale-110">
        <Upload className="size-7" aria-hidden />
      </div>
      <div>
        <p className="text-base font-medium">Drop any files here</p>
        <p className="text-sm text-muted-foreground">
          or click to browse · images, PDF, DOCX, MP4, ZIP — any file type
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          handle(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}
