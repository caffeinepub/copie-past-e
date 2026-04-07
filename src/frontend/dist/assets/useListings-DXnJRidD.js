import { c as createLucideIcon, j as jsxRuntimeExports, h as cn, r as reactExports, v as ue } from "./index-BNqPkR6w.js";
import { u as useActor, a as useQuery, c as createActor } from "./backend-B8ybJA7B.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function useClipboard() {
  const [copiedId, setCopiedId] = reactExports.useState(null);
  const copy = reactExports.useCallback((text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      if (id) setCopiedId(id);
      ue.success("Copied to clipboard!", {
        duration: 2e3,
        style: {
          background: "oklch(0.16 0 0)",
          border: "1px solid oklch(0.65 0.22 262 / 0.6)",
          color: "oklch(0.95 0 0)"
        }
      });
      setTimeout(() => setCopiedId(null), 2e3);
    }).catch(() => {
      ue.error("Failed to copy");
    });
  }, []);
  return { copy, copiedId };
}
function useListings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["listings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listListings();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useListingImages(listingId, enabled = true) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["listing-images", listingId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listImages(listingId);
    },
    enabled: !!actor && !isFetching && enabled,
    staleTime: 6e4
  });
}
export {
  Check as C,
  ExternalLink as E,
  Skeleton as S,
  useListingImages as a,
  useListings as b,
  useClipboard as u
};
