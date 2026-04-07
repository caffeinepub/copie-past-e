import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Check, Clock, Copy, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Listing } from "../backend";
import { useClipboard } from "../hooks/useClipboard";
import { useListingImages } from "../hooks/useListings";

function formatRelativeTime(timestamp: bigint): string {
  const ms = Number(timestamp / BigInt(1_000_000));
  const diffMs = Date.now() - ms;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffDay > 30) return new Date(ms).toLocaleDateString();
  if (diffDay > 0) return `${diffDay} day${diffDay !== 1 ? "s" : ""} ago`;
  if (diffHr > 0) return `${diffHr} hour${diffHr !== 1 ? "s" : ""} ago`;
  if (diffMin > 0) return `${diffMin} minute${diffMin !== 1 ? "s" : ""} ago`;
  return "just now";
}

function buildFullPost(listing: Listing): string {
  const parts: string[] = [listing.title];
  if (listing.description) parts.push(listing.description);
  if (listing.price) parts.push(`Price: ${listing.price}`);
  if (listing.sourceUrl) parts.push(listing.sourceUrl);
  return parts.join("\n");
}

interface ListingCardProps {
  listing: Listing;
  index: number;
}

export function ListingCard({ listing, index }: ListingCardProps) {
  const navigate = useNavigate();
  const { copy, copiedId } = useClipboard();
  const [imageError, setImageError] = useState(false);
  const { data: images, isLoading: imagesLoading } = useListingImages(
    listing.id,
  );

  const thumbnail =
    images && images.length > 0 && !imageError
      ? images[0].blob.getDirectURL()
      : null;

  const isCopied = copiedId === listing.id.toString();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      className="group relative flex flex-col rounded-lg bg-card neon-border-blue overflow-hidden transition-smooth hover:glow-blue-sm"
      data-ocid="listing-card"
    >
      {/* Thumbnail */}
      <div className="relative h-40 bg-muted overflow-hidden">
        {imagesLoading ? (
          <Skeleton className="h-full w-full" />
        ) : thumbnail ? (
          <img
            src={thumbnail}
            alt={listing.title}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-smooth group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center retro-grid opacity-40">
            <span className="text-4xl">📋</span>
          </div>
        )}
        {/* Price badge */}
        {listing.price && (
          <div className="absolute top-2 right-2 rounded px-2 py-0.5 text-xs font-display font-bold text-accent-foreground bg-accent/90 glow-yellow-sm">
            {listing.price}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <h3 className="font-display text-sm font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {listing.title}
        </h3>

        {listing.description && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {listing.description}
          </p>
        )}

        <div className="mt-auto pt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3 w-3 shrink-0" />
          <span>{formatRelativeTime(listing.createdAt)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 px-4 pb-4">
        <Button
          size="sm"
          variant="outline"
          className="flex-1 h-8 text-xs gap-1.5 border-primary/40 text-primary hover:bg-primary/10 hover:glow-blue-sm transition-smooth"
          onClick={() => copy(buildFullPost(listing), listing.id.toString())}
          data-ocid="copy-listing-btn"
        >
          {isCopied ? (
            <Check className="h-3.5 w-3.5 text-accent" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          {isCopied ? "Copied!" : "Copy Post"}
        </Button>

        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 border border-border/60 hover:border-accent/40 hover:text-accent transition-smooth"
          onClick={() =>
            navigate({
              to: "/listing/$id",
              params: { id: listing.id.toString() },
            })
          }
          aria-label="Open listing"
          data-ocid="open-listing-btn"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </Button>
      </div>
    </motion.article>
  );
}
