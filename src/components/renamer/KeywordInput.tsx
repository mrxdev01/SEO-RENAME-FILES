import { useRef } from "react";
import { FileText, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

interface Props {
  value: string;
  onChange: (v: string) => void;
  count: number;
}

export function KeywordInput({ value, onChange, count }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.name.toLowerCase().endsWith(".txt") && file.type !== "text/plain") {
      toast.error("Please upload a .txt file");
      return;
    }
    const text = await file.text();
    if (!text.trim()) {
      toast.error("Keyword file is empty");
      return;
    }
    onChange(text);
    toast.success(`Loaded keywords from ${file.name}`);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold">Keywords</h3>
          <Badge variant="secondary" className="font-mono text-xs">
            {count}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
          >
            <FileText className="mr-1.5 size-4" /> Upload .txt
          </Button>
          {value && (
            <Button variant="ghost" size="sm" onClick={() => onChange("")}>
              <X className="size-4" />
            </Button>
          )}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".txt,text/plain"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleFile(f);
          e.target.value = "";
        }}
      />
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={"running shoes\nlightweight sneakers\nbest trail running shoes for men\nmarathon training\n…"}
        className="min-h-[180px] font-mono text-sm"
      />
      <p className="text-xs text-muted-foreground">
        One keyword per line (or comma-separated). Long-tail (3+ words) and short-tail are mixed automatically.
      </p>
    </div>
  );
}
