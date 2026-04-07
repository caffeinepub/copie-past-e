import { Layout } from "@/components/Layout";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useListings } from "@/hooks/useListings";
import { useNavigate } from "@tanstack/react-router";
import { Archive, Plus } from "lucide-react";
import { motion } from "motion/react";
import type { Listing } from "../backend";

function SkeletonCard() {
  return (
    <div className="flex flex-col rounded-lg bg-card border border-border overflow-hidden">
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="p-4 flex flex-col gap-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <div className="pt-2 flex gap-2">
          <Skeleton className="h-8 flex-1" />
          <Skeleton className="h-8 w-8" />
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center py-24 px-8 text-center"
      data-ocid="empty-state"
    >
      <div className="mb-6 relative">
        <div className="w-20 h-20 rounded-full bg-primary/10 neon-border-blue flex items-center justify-center glow-blue">
          <Archive className="h-9 w-9 text-primary text-glow-blue" />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent glow-yellow-sm flex items-center justify-center">
          <span className="text-xs font-bold text-accent-foreground">0</span>
        </div>
      </div>
      <h2 className="font-display text-xl font-bold text-foreground mb-2 text-glow-blue">
        Your archive is empty
      </h2>
      <p className="text-sm text-muted-foreground max-w-xs mb-8 leading-relaxed">
        Start capturing listings to build your reuse archive. Import once, copy
        forever.
      </p>
      <Button
        onClick={() => navigate({ to: "/import" })}
        className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 glow-yellow font-display font-bold tracking-wide"
        data-ocid="create-first-listing-btn"
      >
        <Plus className="h-4 w-4" />
        Create your first listing
      </Button>
    </motion.div>
  );
}

function ListingsGrid({ listings }: { listings: Listing[] }) {
  const sorted = [...listings].sort((a, b) =>
    Number(b.createdAt - a.createdAt),
  );

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      data-ocid="listings-grid"
    >
      {sorted.map((listing, index) => (
        <ListingCard
          key={listing.id.toString()}
          listing={listing}
          index={index}
        />
      ))}
    </div>
  );
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: listings, isLoading } = useListings();

  return (
    <Layout>
      <div
        className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8"
        data-ocid="dashboard-page"
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground text-glow-blue">
              Archive
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {isLoading
                ? "Loading listings…"
                : listings && listings.length > 0
                  ? `${listings.length} listing${listings.length !== 1 ? "s" : ""} stored`
                  : "No listings yet"}
            </p>
          </div>
          <Button
            onClick={() => navigate({ to: "/import" })}
            className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 glow-yellow-sm font-display font-bold tracking-wide transition-smooth"
            data-ocid="new-listing-btn"
          >
            <Plus className="h-4 w-4" />
            New Listing
          </Button>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }, (_, i) => `skel-${i}`).map((id) => (
              <SkeletonCard key={id} />
            ))}
          </div>
        ) : listings && listings.length > 0 ? (
          <ListingsGrid listings={listings} />
        ) : (
          <EmptyState />
        )}
      </div>
    </Layout>
  );
}
