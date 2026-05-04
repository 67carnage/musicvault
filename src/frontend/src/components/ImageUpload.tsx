import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { useRef } from "react";

interface ImageUploadProps {
  label: string;
  currentUrl?: string;
  onFile: (file: File) => void;
  isPending?: boolean;
  ocid?: string;
  aspectRatio?: "square" | "wide";
}

export function ImageUpload({
  label,
  currentUrl,
  onFile,
  isPending,
  ocid,
  aspectRatio = "square",
}: ImageUploadProps) {
  const ref = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFile(file);
    e.target.value = "";
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        aria-label={label}
        className={`relative rounded-lg overflow-hidden bg-muted/40 border border-border/50 cursor-pointer hover:border-accent/60 transition-smooth group w-full ${
          aspectRatio === "wide" ? "aspect-video" : "aspect-square"
        }`}
        onClick={() => ref.current?.click()}
      >
        {currentUrl ? (
          <img
            src={currentUrl}
            alt={label}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground group-hover:text-accent transition-smooth">
            <Upload className="h-8 w-8" />
            <span className="text-xs font-body">{label}</span>
          </div>
        )}
        {currentUrl && (
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
            <Upload className="h-6 w-6 text-card-foreground" />
          </div>
        )}
      </button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isPending}
        onClick={() => ref.current?.click()}
        data-ocid={ocid ?? "image.upload_button"}
        className="border-border/50 text-muted-foreground hover:text-accent hover:border-accent/60"
      >
        <Upload className="h-3 w-3 mr-1" />
        {isPending ? "Uploading..." : label}
      </Button>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
