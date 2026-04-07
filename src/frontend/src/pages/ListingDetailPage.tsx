import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Check, ExternalLink, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import type { Listing } from "../backend.d.ts";
import { CopyButtons } from "../components/CopyButtons";
import { ImageGallery } from "../components/ImageGallery";
import { useDeleteListing } from "../hooks/useDeleteListing";
import { useListingImages } from "../hooks/useListings";
import { useUpdateListing } from "../hooks/useUpdateListing";

export function ListingDetailPage() {
  const { id } = useParams({ from: "/listing/$id" });
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);

  const listingId = BigInt(id);

  const {
    data: listing,
    isLoading,
    error,
  } = useQuery<Listing | null>({
    queryKey: ["listing", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getListing(listingId);
    },
    enabled: !!actor && !isFetching,
  });

  const { data: images = [], isLoading: imagesLoading } = useListingImages(
    listingId,
    !!actor && !isFetching,
  );

  const updateListing = useUpdateListing();
  const deleteListing = useDeleteListing();

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPrice, setEditPrice] = useState("");

  function startEditing() {
    if (!listing) return;
    setEditTitle(listing.title);
    setEditDescription(listing.description);
    setEditPrice(listing.price ?? "");
    setIsEditing(true);
  }

  async function saveEdits() {
    if (!listing) return;
    try {
      await updateListing.mutateAsync({
        id: listingId,
        title: editTitle,
        description: editDescription,
        price: editPrice || undefined,
      });
      setIsEditing(false);
      toast.success("✓ Listing updated", { duration: 2000 });
    } catch {
      toast.error("Failed to update listing");
    }
  }

  async function handleDelete() {
    try {
      await deleteListing.mutateAsync(listingId);
      navigate({ to: "/dashboard" });
    } catch {
      toast.error("Failed to delete listing");
    }
  }

  function formatDate(ts: bigint) {
    return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  if (isLoading) return <DetailSkeleton />;
  if (error || !listing) {
    return <NotFoundState onBack={() => navigate({ to: "/dashboard" })} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-card border-b border-border backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground transition-smooth"
            onClick={() => navigate({ to: "/dashboard" })}
            data-ocid="back-to-dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider">
              Dashboard
            </span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="neon-border-blue hover:glow-blue-sm transition-smooth font-mono text-xs uppercase tracking-wider gap-1.5"
              onClick={isEditing ? saveEdits : startEditing}
              disabled={updateListing.isPending}
              data-ocid="edit-toggle-btn"
            >
              {isEditing ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Done
                </>
              ) : (
                <>
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </>
              )}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-destructive/50 text-destructive hover:bg-destructive/10 hover:border-destructive hover:text-destructive transition-smooth font-mono text-xs uppercase tracking-wider gap-1.5"
                  data-ocid="delete-listing-btn"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-card border-border">
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-display text-lg">
                    Delete this listing?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-muted-foreground">
                    This action cannot be undone. The listing and all its images
                    will be permanently removed.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel
                    className="font-mono text-xs uppercase tracking-wider"
                    data-ocid="delete-cancel-btn"
                  >
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    disabled={deleteListing.isPending}
                    className="bg-destructive hover:bg-destructive/80 font-mono text-xs uppercase tracking-wider"
                    data-ocid="delete-confirm-btn"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Gallery */}
        <div>
          <ImageGallery images={images} isLoading={imagesLoading} />
        </div>

        {/* Right: Info */}
        <div className="flex flex-col gap-6">
          {/* Title */}
          {isEditing ? (
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="font-display text-xl bg-input border-primary/50 focus:neon-border-blue transition-smooth h-auto py-2"
              placeholder="Listing title"
              data-ocid="edit-title-input"
            />
          ) : (
            <h1
              className="font-display text-2xl sm:text-3xl leading-tight text-glow-blue"
              data-ocid="listing-title"
            >
              {listing.title}
            </h1>
          )}

          {/* Price */}
          {isEditing ? (
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1.5">
                Price
              </p>
              <Input
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="bg-input border-primary/50 focus:neon-border-blue transition-smooth font-mono"
                placeholder="e.g. $49.99"
                data-ocid="edit-price-input"
              />
            </div>
          ) : (
            listing.price && (
              <div data-ocid="listing-price">
                <span className="font-display text-3xl font-bold text-accent text-glow-yellow">
                  {listing.price}
                </span>
              </div>
            )
          )}

          {/* Description */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Description
            </p>
            {isEditing ? (
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={7}
                className="bg-input border-primary/50 focus:neon-border-blue transition-smooth resize-y font-body text-sm leading-relaxed"
                placeholder="Listing description…"
                data-ocid="edit-description-input"
              />
            ) : (
              <p
                className="whitespace-pre-wrap font-body text-sm leading-relaxed text-foreground/90"
                data-ocid="listing-description"
              >
                {listing.description}
              </p>
            )}
          </div>

          {/* Source URL */}
          {listing.sourceUrl && (
            <div data-ocid="listing-source-url">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-1">
                Source
              </p>
              <a
                href={listing.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 text-sm transition-smooth underline-offset-2 hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate max-w-xs min-w-0">
                  {listing.sourceUrl}
                </span>
              </a>
            </div>
          )}

          {/* Date */}
          <p
            className="font-mono text-xs text-muted-foreground"
            data-ocid="listing-date"
          >
            Created {formatDate(listing.createdAt)}
          </p>

          <div className="border-t border-border" />

          {/* Copy buttons */}
          <CopyButtons
            title={listing.title}
            description={listing.description}
            images={images}
          />
        </div>
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-14 bg-card border-b border-border" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Skeleton className="w-full aspect-video rounded-lg" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-10 w-1/3" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    </div>
  );
}

function NotFoundState({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
      <p className="font-display text-xl text-muted-foreground">
        Listing not found
      </p>
      <Button variant="outline" className="neon-border-blue" onClick={onBack}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>
    </div>
  );
}
