import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Listing, UpdateListingArgs } from "../backend.d.ts";

export function useUpdateListing() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<Listing, Error, UpdateListingArgs>({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateListing(args);
    },
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ["listings"] });
      queryClient.invalidateQueries({
        queryKey: ["listing", updated.id.toString()],
      });
    },
  });
}
