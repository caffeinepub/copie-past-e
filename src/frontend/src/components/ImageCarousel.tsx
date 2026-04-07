import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useState } from "react";
import type { Image } from "../backend.d.ts";

interface ImageCarouselProps {
  images: Image[];
}

export function ImageCarousel({ images }: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  function prev() {
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }

  function next() {
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }

  function downloadImage(img: Image, idx: number) {
    const url = img.blob.getDirectURL();
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = img.altText || `image-${idx + 1}`;
    anchor.target = "_blank";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  if (images.length === 0) return null;

  const active = images[activeIndex];

  return (
    <div className="flex flex-col gap-3" data-ocid="image-carousel">
      {/* Main image */}
      <div className="relative group rounded-lg overflow-hidden neon-border-blue bg-card aspect-video flex items-center justify-center">
        <img
          src={active.blob.getDirectURL()}
          alt={active.altText}
          className="w-full h-full object-contain"
        />

        {/* Prev/Next */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 border border-border hover:neon-border-blue hover:glow-blue-sm transition-smooth opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
              data-ocid="carousel-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 border border-border hover:neon-border-blue hover:glow-blue-sm transition-smooth opacity-0 group-hover:opacity-100"
              aria-label="Next image"
              data-ocid="carousel-next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Download current image */}
        <Button
          size="icon"
          variant="outline"
          className="absolute top-2 right-2 w-8 h-8 opacity-0 group-hover:opacity-100 transition-smooth neon-border-blue bg-background/80"
          onClick={() => downloadImage(active, activeIndex)}
          aria-label="Download image"
          data-ocid="download-single-image-btn"
        >
          <Download className="w-4 h-4" />
        </Button>

        {/* Counter */}
        <span className="absolute bottom-2 right-2 font-mono text-xs text-muted-foreground bg-background/70 px-2 py-0.5 rounded">
          {activeIndex + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin"
          data-ocid="thumbnail-strip"
        >
          {images.map((img, idx) => (
            <button
              type="button"
              key={img.id.toString()}
              onClick={() => setActiveIndex(idx)}
              className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-smooth ${
                idx === activeIndex
                  ? "border-primary glow-blue-sm"
                  : "border-border opacity-60 hover:opacity-90 hover:border-primary/50"
              }`}
              aria-label={`View image ${idx + 1}`}
              data-ocid={`thumbnail-${idx}`}
            >
              <img
                src={img.blob.getDirectURL()}
                alt={img.altText}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
