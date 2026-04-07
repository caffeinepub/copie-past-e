import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Image, Listing } from "../backend";

export function useListings() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Listing[]>({
    queryKey: ["listings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listListings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useListingImages(listingId: bigint, enabled = true) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Image[]>({
    queryKey: ["listing-images", listingId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listImages(listingId);
    },
    enabled: !!actor && !isFetching && enabled,
    staleTime: 60_000,
  });
}
