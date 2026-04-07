import type { backendInterface } from "../backend.d";
import { ExternalBlob, UserRole } from "../backend";
import type { Image, Listing } from "../backend";

const mockPrincipal = {
  toText: () => "2vxsx-fae",
  isAnonymous: () => false,
} as any;

const mockListings: Listing[] = [
  {
    id: BigInt(1),
    title: "DeLorean DMC-12 — Time Machine Edition",
    userId: mockPrincipal,
    createdAt: BigInt(Date.now() * 1_000_000),
    description:
      "Stainless steel body, flux capacitor installed, Mr. Fusion conversion complete. 1.21 gigawatts ready. 88mph achievable. Perfect condition for temporal displacement.",
    sourceUrl: "https://marketplace.example.com/listings/1",
    price: "$4,200",
  },
  {
    id: BigInt(2),
    title: "Arcade Cabinet — 1983 Galaga Original",
    userId: mockPrincipal,
    createdAt: BigInt((Date.now() - 86400000) * 1_000_000),
    description:
      "Original Galaga cabinet from 1983. Full working order, original PCB board, authentic joystick and buttons. Neon tube lighting intact.",
    sourceUrl: "https://marketplace.example.com/listings/2",
    price: "$850",
  },
  {
    id: BigInt(3),
    title: "Retro PC Setup — IBM 5150 Complete",
    userId: mockPrincipal,
    createdAt: BigInt((Date.now() - 172800000) * 1_000_000),
    description:
      "Complete IBM 5150 Personal Computer setup with original monitor, keyboard, and dual 5.25\" floppy drives. DOS 1.0 included.",
    price: "$1,100",
  },
];

export const mockBackend: backendInterface = {
  addImage: async (args) => ({
    id: BigInt(1),
    order: args.order,
    blob: ExternalBlob.fromURL("https://placehold.co/400x300"),
    listingId: args.listingId,
    altText: args.altText,
  }),
  assignCallerUserRole: async () => undefined,
  createListing: async (args) => ({
    id: BigInt(Date.now()),
    title: args.title,
    userId: mockPrincipal,
    createdAt: BigInt(Date.now() * 1_000_000),
    description: args.description,
    sourceUrl: args.sourceUrl,
    price: args.price,
  }),
  deleteListing: async () => undefined,
  getCallerUserRole: async () => UserRole.user,
  getListing: async (id) => mockListings.find((l) => l.id === id) ?? null,
  isCallerAdmin: async () => false,
  listImages: async () => [],
  listListings: async () => mockListings,
  removeImage: async () => undefined,
  updateListing: async (args) => ({
    id: args.id,
    title: args.title,
    userId: mockPrincipal,
    createdAt: BigInt(Date.now() * 1_000_000),
    description: args.description,
    price: args.price,
  }),
};
