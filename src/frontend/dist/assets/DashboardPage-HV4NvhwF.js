import { c as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, m as motion, C as Clock, B as Button, a as Copy, L as Layout } from "./index-BNqPkR6w.js";
import { u as useClipboard, a as useListingImages, S as Skeleton, C as Check, E as ExternalLink, b as useListings } from "./useListings-DXnJRidD.js";
import "./backend-B8ybJA7B.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }]
];
const Archive = createLucideIcon("archive", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function formatRelativeTime(timestamp) {
  const ms = Number(timestamp / BigInt(1e6));
  const diffMs = Date.now() - ms;
  const diffSec = Math.floor(diffMs / 1e3);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay > 30) return new Date(ms).toLocaleDateString();
  if (diffDay > 0) return `${diffDay} day${diffDay !== 1 ? "s" : ""} ago`;
  if (diffHr > 0) return `${diffHr} hour${diffHr !== 1 ? "s" : ""} ago`;
  if (diffMin > 0) return `${diffMin} minute${diffMin !== 1 ? "s" : ""} ago`;
  return "just now";
}
function buildFullPost(listing) {
  const parts = [listing.title];
  if (listing.description) parts.push(listing.description);
  if (listing.price) parts.push(`Price: ${listing.price}`);
  if (listing.sourceUrl) parts.push(listing.sourceUrl);
  return parts.join("\n");
}
function ListingCard({ listing, index }) {
  const navigate = useNavigate();
  const { copy, copiedId } = useClipboard();
  const [imageError, setImageError] = reactExports.useState(false);
  const { data: images, isLoading: imagesLoading } = useListingImages(
    listing.id
  );
  const thumbnail = images && images.length > 0 && !imageError ? images[0].blob.getDirectURL() : null;
  const isCopied = copiedId === listing.id.toString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, delay: index * 0.06, ease: "easeOut" },
      className: "group relative flex flex-col rounded-lg bg-card neon-border-blue overflow-hidden transition-smooth hover:glow-blue-sm",
      "data-ocid": "listing-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-40 bg-muted overflow-hidden", children: [
          imagesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-full w-full" }) : thumbnail ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: thumbnail,
              alt: listing.title,
              onError: () => setImageError(true),
              className: "h-full w-full object-cover transition-smooth group-hover:scale-105"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full w-full flex items-center justify-center retro-grid opacity-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "📋" }) }),
          listing.price && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2 rounded px-2 py-0.5 text-xs font-display font-bold text-accent-foreground bg-accent/90 glow-yellow-sm", children: listing.price })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 p-4 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors duration-200", children: listing.title }),
          listing.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: listing.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-2 flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatRelativeTime(listing.createdAt) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 px-4 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "flex-1 h-8 text-xs gap-1.5 border-primary/40 text-primary hover:bg-primary/10 hover:glow-blue-sm transition-smooth",
              onClick: () => copy(buildFullPost(listing), listing.id.toString()),
              "data-ocid": "copy-listing-btn",
              children: [
                isCopied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-accent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5" }),
                isCopied ? "Copied!" : "Copy Post"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "h-8 w-8 p-0 border border-border/60 hover:border-accent/40 hover:text-accent transition-smooth",
              onClick: () => navigate({
                to: "/listing/$id",
                params: { id: listing.id.toString() }
              }),
              "aria-label": "Open listing",
              "data-ocid": "open-listing-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col rounded-lg bg-card border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 flex-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8" })
      ] })
    ] })
  ] });
}
function EmptyState() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5, ease: "easeOut" },
      className: "flex flex-col items-center justify-center py-24 px-8 text-center",
      "data-ocid": "empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 neon-border-blue flex items-center justify-center glow-blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "h-9 w-9 text-primary text-glow-blue" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent glow-yellow-sm flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-accent-foreground", children: "0" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground mb-2 text-glow-blue", children: "Your archive is empty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-8 leading-relaxed", children: "Start capturing listings to build your reuse archive. Import once, copy forever." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => navigate({ to: "/import" }),
            className: "gap-2 bg-accent text-accent-foreground hover:bg-accent/90 glow-yellow font-display font-bold tracking-wide",
            "data-ocid": "create-first-listing-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Create your first listing"
            ]
          }
        )
      ]
    }
  );
}
function ListingsGrid({ listings }) {
  const sorted = [...listings].sort(
    (a, b) => Number(b.createdAt - a.createdAt)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
      "data-ocid": "listings-grid",
      children: sorted.map((listing, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ListingCard,
        {
          listing,
          index
        },
        listing.id.toString()
      ))
    }
  );
}
function DashboardPage() {
  const navigate = useNavigate();
  const { data: listings, isLoading } = useListings();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-xl mx-auto px-4 sm:px-6 py-8",
      "data-ocid": "dashboard-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground text-glow-blue", children: "Archive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: isLoading ? "Loading listings…" : listings && listings.length > 0 ? `${listings.length} listing${listings.length !== 1 ? "s" : ""} stored` : "No listings yet" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => navigate({ to: "/import" }),
              className: "gap-2 bg-accent text-accent-foreground hover:bg-accent/90 glow-yellow-sm font-display font-bold tracking-wide transition-smooth",
              "data-ocid": "new-listing-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                "New Listing"
              ]
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: Array.from({ length: 8 }, (_, i) => `skel-${i}`).map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, id)) }) : listings && listings.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(ListingsGrid, { listings }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {})
      ]
    }
  ) });
}
export {
  DashboardPage
};
