import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface Listing {
    id: ListingId;
    title: string;
    userId: UserId;
    createdAt: Timestamp;
    description: string;
    sourceUrl?: string;
    price?: string;
}
export interface AddImageArgs {
    order: bigint;
    blob: ExternalBlob;
    listingId: ListingId;
    altText: string;
}
export type ImageId = bigint;
export interface UpdateListingArgs {
    id: ListingId;
    title: string;
    description: string;
    price?: string;
}
export interface CreateListingArgs {
    title: string;
    description: string;
    sourceUrl?: string;
    price?: string;
}
export type UserId = Principal;
export type ListingId = bigint;
export interface Image {
    id: ImageId;
    order: bigint;
    blob: ExternalBlob;
    listingId: ListingId;
    altText: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addImage(args: AddImageArgs): Promise<Image>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createListing(args: CreateListingArgs): Promise<Listing>;
    deleteListing(id: ListingId): Promise<void>;
    getCallerUserRole(): Promise<UserRole>;
    getListing(id: ListingId): Promise<Listing | null>;
    isCallerAdmin(): Promise<boolean>;
    listImages(listingId: ListingId): Promise<Array<Image>>;
    listListings(): Promise<Array<Listing>>;
    removeImage(imageId: ImageId): Promise<void>;
    updateListing(args: UpdateListingArgs): Promise<Listing>;
}
