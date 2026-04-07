import { Button } from "@/components/ui/button";
import { AlignLeft, Copy, FileText, Images } from "lucide-react";
import type { Image } from "../backend.d.ts";
import { useClipboard } from "../hooks/useClipboard";

interface CopyButtonsProps {
  title: string;
  description: string;
  images: Image[];
}

export function CopyButtons({ title, description, images }: CopyButtonsProps) {
  const { copy, copiedId } = useClipboard();

  function handleDownloadAll() {
    images.forEach((img, idx) => {
      const url = img.blob.getDirectURL();
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = img.altText || `image-${idx + 1}`;
      anchor.target = "_blank";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    });
  }

  return (
    <div className="flex flex-wrap gap-3" data-ocid="copy-buttons-section">
      <Button
        variant="outline"
        size="sm"
        className="neon-border-blue hover:glow-blue-sm transition-smooth font-mono text-xs uppercase tracking-wider"
        onClick={() => copy(title, "title")}
        data-ocid="copy-title-btn"
      >
        <Copy className="w-3.5 h-3.5 mr-1.5" />
        {copiedId === "title" ? "✓ Copied!" : "Copy Title"}
      </Button>

      <Button
        variant="outline"
        size="sm"
        className="neon-border-blue hover:glow-blue-sm transition-smooth font-mono text-xs uppercase tracking-wider"
        onClick={() => copy(description, "description")}
        data-ocid="copy-description-btn"
      >
        <AlignLeft className="w-3.5 h-3.5 mr-1.5" />
        {copiedId === "description" ? "✓ Copied!" : "Copy Description"}
      </Button>

      <Button
        variant="outline"
        size="sm"
        className="neon-border-yellow hover:glow-yellow-sm transition-smooth font-mono text-xs uppercase tracking-wider text-accent"
        onClick={() => copy(`${title}\n${description}`, "fullpost")}
        data-ocid="copy-full-post-btn"
      >
        <FileText className="w-3.5 h-3.5 mr-1.5" />
        {copiedId === "fullpost" ? "✓ Copied!" : "Copy Full Post"}
      </Button>

      {images.length > 0 && (
        <Button
          variant="outline"
          size="sm"
          className="neon-border-blue hover:glow-blue-sm transition-smooth font-mono text-xs uppercase tracking-wider"
          onClick={handleDownloadAll}
          data-ocid="download-all-images-btn"
        >
          <Images className="w-3.5 h-3.5 mr-1.5" />
          Download All ({images.length})
        </Button>
      )}
    </div>
  );
}
