export type ListingId = string;
export type UserId = string;
export type ImageId = string;
export type Timestamp = bigint;

export interface Listing {
  id: ListingId;
  userId: UserId;
  title: string;
  description: string;
  price?: string;
  sourceUrl?: string;
  createdAt: Timestamp;
}

export interface CreateListingArgs {
  title: string;
  description: string;
  price?: string;
  sourceUrl?: string;
}

export interface UpdateListingArgs {
  id: ListingId;
  title?: string;
  description?: string;
  price?: string;
  sourceUrl?: string;
}

export interface Image {
  id: ImageId;
  listingId: ListingId;
  altText: string;
  order: number;
  directURL: string;
}

export interface AddImageArgs {
  listingId: ListingId;
  altText: string;
  order: number;
}

export type AuthStatus = "initializing" | "authenticated" | "unauthenticated";
